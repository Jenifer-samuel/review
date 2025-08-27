// Lightweight in-browser JS runner with Monaco via CDN fallback to textarea
let monacoEditor = null;

function setupEditor(lesson){
  const editorEl = document.getElementById('editor');
  const outputEl = document.getElementById('output');
  const runBtn = document.getElementById('runCode');
  const resetBtn = document.getElementById('resetCode');

  if(!editorEl) return;

  function writeOutput(text){
    outputEl.textContent = String(text);
  }

  // Try to load Monaco from CDN
  (function initMonaco(){
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/monaco-editor@0.52.0/min/vs/loader.min.js';
    script.onload = () => {
      // eslint-disable-next-line no-undef
      require.config({ paths: { 'vs': 'https://cdn.jsdelivr.net/npm/monaco-editor@0.52.0/min/vs' } });
      // eslint-disable-next-line no-undef
      require(['vs/editor/editor.main'], function(){
        monacoEditor = monaco.editor.create(editorEl, {
          value: lesson.starterCode || '',
          language: 'javascript',
          automaticLayout: true,
          theme: 'vs-dark',
          fontSize: 14,
          minimap: { enabled:false }
        });
      });
    };
    script.onerror = setupTextarea;
    document.head.appendChild(script);
  })();

  function setupTextarea(){
    const ta = document.createElement('textarea');
    ta.value = lesson.starterCode || '';
    ta.style.width = '100%';
    ta.style.height = '100%';
    ta.style.background = '#0a0f1f';
    ta.style.color = '#e6eaf2';
    ta.style.border = '0';
    ta.style.padding = '10px';
    editorEl.appendChild(ta);
    monacoEditor = {
      getValue: ()=>ta.value,
      setValue: (v)=>{ ta.value = v }
    };
  }

  function safeEvalJs(userCode){
    const logs = [];
    const sandboxConsole = { log: (...args)=> logs.push(args.join(' ')) };
    try{
      const fn = new Function('console', userCode + '\n;return typeof add!=='+'undefined'?add:undefined;');
      const exported = fn(sandboxConsole);
      const tests = lesson.tests || [];
      let passed = 0;
      tests.forEach(t => {
        const result = exported?.apply?.(null, t.input);
        if(JSON.stringify(result) === JSON.stringify(t.output)) passed++;
      })
      const summary = `${passed}/${tests.length} tests passed`;
      const output = [summary, ...logs].join('\n');
      // mark progress if all tests pass
      if(tests.length>0 && passed === tests.length){
        const progress = getProgress();
        progress[lesson.id] = progress[lesson.id] || {};
        progress[lesson.id].code = true;
        setProgress(progress);
      }
      return output;
    }catch(err){
      return 'Error: ' + err.message;
    }
  }

  if(runBtn){
    runBtn.addEventListener('click', ()=>{
      const code = monacoEditor?.getValue?.() || '';
      writeOutput(safeEvalJs(code));
    })
  }
  if(resetBtn){
    resetBtn.addEventListener('click', ()=>{
      if(lesson.starterCode && monacoEditor?.setValue){ monacoEditor.setValue(lesson.starterCode) }
      writeOutput('');
    })
  }
}
