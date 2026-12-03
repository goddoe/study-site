import{o as m,t as i}from"./viz.C2SP93Uz.js";const y=["def greet(name):",'    print("Hello, \\"" + name + "\\"!\\n")','    path = "C:\\\\Users\\\\glm"',`    return {"msg": 'ok', "tab": "\\t"}`].join(`
`);document.querySelectorAll('[data-viz="g45-tool"]').forEach(e=>{if(e.dataset.bound)return;e.dataset.bound="1";const l=e.querySelector("textarea"),a=e.querySelector('select[name="lvl"]');l.value=y;const r=t=>(t.match(/\\/g)||[]).length;function o(){const t=l.value,g={path:"greet.py",content:t};let n;a.value==="1"?n=JSON.stringify({name:"write_file",arguments:g}):n=JSON.stringify({name:"write_file",arguments:JSON.stringify(g)});const s=`<tool_call>write_file
<arg_key>path</arg_key>
<arg_value>greet.py</arg_value>
<arg_key>content</arg_key>
<arg_value>${t}</arg_value>
</tool_call>`;e.querySelector('[data-k="json"]').textContent=n,e.querySelector('[data-k="xml"]').textContent=s;const u=r(n)-r(t),d=r(s)-r(t);e.querySelector('[data-k="ej"]').textContent=String(u),e.querySelector('[data-k="ex"]').textContent=String(d),e.querySelector('[data-k="len"]').textContent=`${n.length} / ${s.length}`}l.addEventListener("input",o),a.addEventListener("change",o);const c=()=>{a.options[0].text=i("객체 그대로","object as-is"),a.options[1].text=i("문자열로 한 번 더 감싼 arguments","arguments double-encoded as a string")};m(c),c(),o()});
