import express from "express";
import cors from "cors";
import morgan from "morgan";
import bodyParser from "body-parser";
import fs from "fs";
import os from "os";
import path from "path";
import { exec as execCb } from "child_process";
import util from "util";
import languages from "./languages.js";

const exec = util.promisify(execCb);

const app = express();
const PORT = process.env.PORT ? Number(process.env.PORT) : 3000;

app.use(cors());
app.use(morgan("dev"));
app.use(bodyParser.json({ limit: "512kb" }));

// Serve frontend
app.use(express.static(path.join(process.cwd(), "frontend")));

app.get("/api/languages", (_req, res) => {
  const supported = Object.entries(languages).map(([key, cfg]) => ({
    key,
    name: cfg.name,
    file: cfg.filename,
    versionHint: cfg.versionHint || "",
  }));
  res.json({ languages: supported });
});

app.post("/api/execute", async (req, res) => {
  const { language: languageKey, code, stdin = "", args = [], timeoutMs } = req.body || {};

  if (!languageKey || typeof languageKey !== "string") {
    return res.status(400).json({ error: "language is required" });
  }
  const lang = languages[languageKey];
  if (!lang) {
    return res.status(400).json({ error: `Unsupported language: ${languageKey}` });
  }
  if (typeof code !== "string" || code.length === 0) {
    return res.status(400).json({ error: "code must be a non-empty string" });
  }

  const effectiveTimeoutMs = Math.min(
    Math.max(100, Number(timeoutMs) || lang.defaultTimeoutMs || 8000),
    30000
  );

  let tmpDir;
  try {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "runner-"));
    const sourcePath = path.join(tmpDir, lang.filename);
    fs.writeFileSync(sourcePath, code, { encoding: "utf8" });
    const inputPath = path.join(tmpDir, "input.txt");
    fs.writeFileSync(inputPath, String(stdin ?? ""), { encoding: "utf8" });

    const joinedArgs = Array.isArray(args) ? args.map(String).join(" ") : "";
    const compileCmd = lang.compile ? lang.compile : null;
    const runCmdBase = lang.run.replace(/\{args\}/g, joinedArgs);

    // Chain compile then run inside container
    const innerCmd = compileCmd ? `${compileCmd} && ${runCmdBase}` : runCmdBase;
    const escapedInnerCmd = innerCmd.replaceAll('"', '\\"');

    const dockerCmd = [
      "docker run --rm",
      "--network none",
      "--cpus=1.0",
      "--memory=512m",
      "--pids-limit=256",
      "--ulimit nofile=128:128",
      "--security-opt no-new-privileges",
      `-v ${tmpDir}:/workspace:rw`,
      "-w /workspace",
      lang.extraDockerFlags || "",
      lang.image,
      `sh -lc "${escapedInnerCmd} < input.txt"`,
    ].filter(Boolean).join(" ");

    const startedAt = Date.now();
    let stdout = "";
    let stderr = "";
    let exitCode = 0;
    let timedOut = false;
    try {
      const { stdout: out, stderr: err } = await exec(dockerCmd, {
        timeout: effectiveTimeoutMs,
        killSignal: "SIGKILL",
        maxBuffer: 5 * 1024 * 1024,
      });
      stdout = out;
      stderr = err;
    } catch (error) {
      // error is ExecException
      stdout = error.stdout ?? "";
      stderr = error.stderr ?? String(error.message || "Execution failed");
      // Node sets error.code to exit code for non-zero, or to "ETIMEDOUT" for timeout
      if (error.killed || String(error.code).toUpperCase() === "ETIMEDOUT") {
        timedOut = true;
      }
      exitCode = Number.isInteger(error.code) ? Number(error.code) : (timedOut ? 124 : 1);
    }
    const durationMs = Date.now() - startedAt;

    res.json({
      stdout,
      stderr,
      exitCode,
      durationMs,
      timedOut,
      language: languageKey,
    });
  } catch (e) {
    res.status(500).json({ error: String(e?.message || e || "unknown error") });
  } finally {
    if (tmpDir) {
      try { fs.rmSync(tmpDir, { recursive: true, force: true }); } catch { /* noop */ }
    }
  }
});

app.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`Server listening on http://localhost:${PORT}`);
});

