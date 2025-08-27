Multi-language online compiler (Docker sandbox)

Prereqs

- Docker installed and running
- Node.js 18+ and npm

Run locally

```bash
cd platform
npm install
npm start
# open http://localhost:3000
```

How it works

- Backend exposes POST /api/execute that:
  - writes source and stdin to a temp directory
  - runs Docker with network disabled, CPU/memory/pids limits
  - executes language-specific compile/run commands inside the container
  - captures stdout, stderr, exit code
- Frontend is a minimal UI served statically by the backend.

Supported languages out of the box (extendable via `server/languages.js`):

- C (gcc:13)
- C++ (g++:13)
- Java (Temurin 21 JDK)
- Python 3.11 (alpine)
- JavaScript / Node 20 (alpine)
- Go 1.22 (alpine)
- Ruby 3.3 (alpine)
- PHP 8.3 (alpine)

Security notes

- Containers run with no network and limited CPU/memory/pids. This is a basic sandbox, not bulletproof.
- Consider adding: read-only root FS with tmpfs for /tmp, seccomp/apparmor profiles, user namespaces, further ulimits, per-request user IDs, and file system quotas.
- Always run this behind an API gateway with rate limiting.

Add a new language

1. Edit `server/languages.js`
2. Add a new entry with:
   - `image`: Docker image
   - `filename`: default source filename
   - optional `compile`
   - `run`: command (use `{args}` placeholder for CLI args)
3. Restart the server

