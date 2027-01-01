const u={aestate:"Aestate",nomedia:"NoMedia","web-copilot":"Web Copilot","hello-hero":"Hello, Hero","console-mini":"Console Mini","url-editor-portable":"URL Editor Portable","json-tree":"JSON Tree","cashier-desk":"Cashier Desk"};function $(e,s){return(s.date||"").localeCompare(e.date||"")}const f=e=>e.trimStart().startsWith("- ");function v(e,s){const o=e&&e.notes?e.notes:"",i=e&&e.extras&&s?e.extras[s]:void 0;if(!i)return o;if(!o)return i;if(!f(i))return`${o}

${i}`;const t=o.split(`
`);let l=-1;for(let n=0;n<t.length;n++)t[n].startsWith("- ")&&(l=n);return l<0?`${o}
${i}`:[...t.slice(0,l),i,...t.slice(l)].join(`
`)}function h(e,s=[]){const o=e.map(t=>({...t,kind:"app",key:`app:${t.version}`})),i=s.map(t=>({...t,kind:"server",key:`server:${t.date}:${t.version||""}`}));return i.length?[...o,...i].sort($):o}const d={serverUpdate:"Server update",initialRelease:"Initial release."};function x(e,s=d){return e.kind==="server"?`${s.serverUpdate}${e.version?` · ${e.version}`:""}`:e.version}function k(e){var s;return e.kind==="server"||!((s=e.platforms)!=null&&s.length)?e.date:`${e.date} · ${e.platforms.join(", ")}`}function m(e,s,o=d){return e&&e.kind==="server"&&(e.extras||s)?s?v(e,s):e.notes||"":e.notes||(e.kind==="app"&&e.version==="1.0"?o.initialRelease:"")}function b(e){const s=e&&e.notes?e.notes:"",o=e&&e.extras?e.extras:{},i=Array.isArray(e&&e.apps)?e.apps:Object.keys(o),t=[],l=[];for(const a of i){const r=o[a];if(!r)continue;const c=u[a]||a;if(f(r))t.push(`${c}
${r}`);else{const p=r.indexOf(`
`);l.push(p>=0?`${c} · ${r.slice(0,p)}${r.slice(p)}`:`${c} · ${r}`)}}let n=s;if(t.length){const a=t.join(`

`);if(!n)n=a;else{const r=n.split(`
`);let c=-1;for(let p=0;p<r.length;p++)r[p].startsWith("- ")&&(c=p);n=c<0?`${n}

${a}`:[...r.slice(0,c),"",a,"",...r.slice(c)].join(`
`)}}if(l.length){const a=l.join(`

`);n=n?`${n}

${a}`:a}return n}export{u as A,k as a,m as b,h as c,b as d,x as e};
