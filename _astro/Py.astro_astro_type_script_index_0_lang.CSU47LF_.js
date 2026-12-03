const d=(e,t)=>document.documentElement.dataset.lang==="ko"?e:t,q="0.27.2",g=`https://cdn.jsdelivr.net/pyodide/v${q}/full/`;function E(e){return new Promise((t,n)=>{const a=document.createElement("script");a.src=e,a.onload=()=>t(),a.onerror=()=>n(new Error(`failed to load ${e}`)),document.head.appendChild(a)})}const L=`
import sys, io, base64
def _study_flush_figs():
    try:
        import matplotlib.pyplot as plt
    except Exception:
        return []
    out = []
    for n in plt.get_fignums():
        f = plt.figure(n)
        buf = io.BytesIO()
        f.savefig(buf, format="png", dpi=110, bbox_inches="tight")
        out.append(base64.b64encode(buf.getvalue()).decode())
    plt.close("all")
    return out
`;function v(e){return window.__pyodidePromise||(window.__pyodidePromise=(async()=>{e?.(d("Python 런타임을 불러오는 중… (처음 한 번, 약 10MB)","Loading the Python runtime… (first time only, ~10 MB)")),window.loadPyodide||await E(`${g}pyodide.js`);const t=await window.loadPyodide({indexURL:g});return e?.(d("numpy 불러오는 중…","Loading numpy…")),await t.loadPackagesFromImports("import numpy"),await t.runPythonAsync(L),t})(),window.__pyodidePromise.catch(()=>{window.__pyodidePromise=void 0})),window.__pyodidePromise}let h=Promise.resolve();function c(e){return e.replace(/[&<>]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;"})[t])}async function y(e){const t=e.querySelector(".py-out"),n=e.querySelector('[data-act="run"]'),a=S(e);n&&(n.disabled=!0),t.innerHTML=`<span class="dim">${d("실행 대기…","Queued…")}</span>`;const i=h.then(async()=>{let o;try{o=await v(r=>t.innerHTML=`<span class="dim">${c(r)}</span>`)}catch(r){t.innerHTML=`<span class="err">${d("Python 런타임을 불러오지 못했습니다 (네트워크 확인)","Could not load the Python runtime (check the network)")}: ${c(String(r))}</span>`;return}let s="";const m=r=>{s+=r+`
`};o.setStdout({batched:m}),o.setStderr({batched:m}),t.innerHTML=`<span class="dim">${d("실행 중…","Running…")}</span>`;const P=performance.now();try{await o.loadPackagesFromImports(a),/matplotlib/.test(a)&&await o.runPythonAsync(`import matplotlib
matplotlib.use("AGG")`);const r=await o.runPythonAsync(a),u=await o.runPythonAsync("_study_flush_figs()"),p=u&&typeof u.toJs=="function"?u.toJs():[];r!=null&&String(r)!=="undefined"&&(s+=String(r)+`
`);const l=Math.round(performance.now()-P);t.innerHTML=c(s.replace(/\n$/,""))+p.map(_=>`<img alt="matplotlib figure" src="data:image/png;base64,${_}">`).join("")+`${s||p.length?`
`:""}<span class="dim">— ${l} ms</span>`}catch(r){const p=String(r.message??r).split(`
`).filter(l=>!/_pyodide|pyodide\/|eval_code|run_async|CodeRunner/.test(l)).join(`
`);t.innerHTML=c(s)+`<span class="err">${c(p.trim())}</span>`}});h=i.catch(()=>{}),await i,n&&(n.disabled=!1)}function f(e){if(e.dataset.orig===void 0){const t=e.querySelector(".py-code pre");e.dataset.orig=(t?.textContent??"").replace(/\n$/,"")}return e.dataset.orig}function S(e){const t=e.querySelector("textarea.py-edit");return t?t.value:f(e)}function w(e){if(e.querySelector("textarea.py-edit"))return;const t=e.querySelector(".py-code pre"),n=document.createElement("textarea");n.className="py-edit",n.spellcheck=!1,n.value=f(e);const a=n.value.split(`
`).length;n.style.height=`${Math.min(40,Math.max(8,a+2))*1.17}rem`,n.addEventListener("keydown",i=>{if(i.key==="Tab"){i.preventDefault();const{selectionStart:o,selectionEnd:s}=n;n.setRangeText("    ",o,s,"end")}else i.key==="Enter"&&(i.metaKey||i.ctrlKey||i.shiftKey)&&(i.preventDefault(),y(e))}),t&&(t.style.display="none"),e.querySelector(".py-code").appendChild(n),e.querySelector('[data-act="reset"]').hidden=!1,e.querySelector('[data-act="edit"]').hidden=!0,n.focus()}function $(e){e.querySelector("textarea.py-edit")?.remove();const t=e.querySelector(".py-code pre");t&&(t.style.display=""),e.querySelector('[data-act="reset"]').hidden=!0,e.querySelector('[data-act="edit"]').hidden=!1,e.querySelector(".py-out").innerHTML=""}function x(){document.querySelectorAll("[data-py]").forEach(e=>{if(!e.dataset.bound&&(e.dataset.bound="1",f(e),e.addEventListener("click",t=>{const n=t.target.closest("[data-act]")?.dataset.act;n&&(n==="run"?y(e):n==="edit"?w(e):n==="reset"?$(e):n==="copy"&&navigator.clipboard?.writeText(S(e)).then(()=>{const a=e.querySelector('[data-act="copy"]'),i=a.innerHTML;a.textContent=d("복사됨","Copied"),setTimeout(()=>a.innerHTML=i,1200)}))}),e.querySelector(".py-code")?.addEventListener("dblclick",()=>{e.dataset.run==="1"&&w(e)}),e.dataset.autorun==="1")){const t=new IntersectionObserver(n=>{n.some(a=>a.isIntersecting)&&(t.disconnect(),y(e))});t.observe(e)}})}x();
