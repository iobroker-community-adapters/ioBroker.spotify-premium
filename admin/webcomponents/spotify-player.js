import{createRoot as e,createContext as t,createElement as n,memo as r,useCallback as i,useContext as a,useEffect as o,useLayoutEffect as s,useMemo as c,useRef as l,useState as u,useSyncExternalStore as d,Fragment as f,jsx as p,jsxs as m}from"../../../lib/esm/react-19.js";var h=`iob-dialog-close`;function g(e){return!!e.form}var _=[`header`,`staticText`,`divider`];function v(e,t){return e==null?``:typeof e==`object`?e[t]||e.en||Object.values(e).find(e=>!!e)||``:String(e)}function y(e){let t={};for(let[n,r]of Object.entries(e.items||{}))r&&!_.includes(r.type)&&(t[n]=r.type);return t}function b(e){return typeof e==`string`?e:typeof e==`number`||typeof e==`boolean`?e.toString():JSON.stringify(e)}function x(e,t){if(t!=null)switch(e){case`number`:case`slider`:{if(typeof t==`number`)return Number.isFinite(t)?t:void 0;let e=b(t).trim().replace(`,`,`.`);if(!e)return;let n=Number(e);return Number.isFinite(n)?n:void 0}case`checkbox`:return t===!0||t===`true`||t===1||t===`1`;default:return b(t)}}function S(e,t){let n={};for(let[r,i]of Object.entries(e)){let e=x(i,t[r]);e!==void 0&&(n[r]=e)}return n}var C=`"Roboto", "Helvetica", "Arial", sans-serif`,ee=Object.freeze({type:`light`,primary:`#3399CC`,primaryContrast:`#FFFFFF`,secondary:`#164477`,secondaryContrast:`#FFFFFF`,background:`#FFFFFF`,paper:`#FFFFFF`,text:`rgba(0, 0, 0, 0.87)`,textSecondary:`rgba(0, 0, 0, 0.6)`,divider:`rgba(0, 0, 0, 0.12)`,error:`#D32F2F`,warning:`#ED6C02`,info:`#0288D1`,success:`#2E7D32`,fontFamily:C,fontSize:14,borderRadius:4}),w=Object.freeze({type:`dark`,primary:`#4DABF5`,primaryContrast:`rgba(0, 0, 0, 0.87)`,secondary:`#436A93`,secondaryContrast:`#FFFFFF`,background:`#121212`,paper:`#121212`,text:`#FFFFFF`,textSecondary:`rgba(255, 255, 255, 0.7)`,divider:`rgba(255, 255, 255, 0.12)`,error:`#F44336`,warning:`#FFA726`,info:`#29B6F6`,success:`#66BB6A`,fontFamily:C,fontSize:14,borderRadius:4}),T=[`primary`,`primaryContrast`,`secondary`,`secondaryContrast`,`background`,`paper`,`text`,`textSecondary`,`divider`,`error`,`warning`,`info`,`success`,`fontFamily`],te=[`fontSize`,`borderRadius`];function E(e){return{...e===`dark`?w:ee}}function D(e){if(!e||typeof e!=`object`)return E(typeof e==`string`?e:`light`);let t=e,n=E(typeof t.type==`string`?t.type:`light`);for(let e of T){let r=t[e];typeof r==`string`&&r.trim()&&(n[e]=r.trim())}for(let e of te){let r=t[e],i=typeof r==`string`?parseFloat(r):r;typeof i==`number`&&Number.isFinite(i)&&i>=0&&(n[e]=i)}return n}function ne(e,t){return e.type===t.type&&T.every(n=>e[n]===t[n])&&te.every(n=>e[n]===t[n])}function O(e){return`--iob-${e.replace(/[A-Z]/g,e=>`-${e.toLowerCase()}`)}`}function re(e){let t={};for(let n of T)t[O(n)]=e[n];for(let n of te)t[O(n)]=`${e[n]}px`;return t[`color-scheme`]=e.type,t}var k={ok:{en:`OK`,"zh-cn":`确定`},cancel:{en:`Cancel`,de:`Abbrechen`,ru:`Отмена`,pt:`Cancelar`,nl:`Annuleren`,fr:`Annuler`,it:`Annulla`,es:`Cancelar`,pl:`Anuluj`,uk:`Скасувати`,"zh-cn":`取消`},close:{en:`Close`,de:`Schließen`,ru:`Закрыть`,pt:`Fechar`,nl:`Sluiten`,fr:`Fermer`,it:`Chiudi`,es:`Cerrar`,pl:`Zamknij`,uk:`Закрити`,"zh-cn":`关闭`}},ie=`
dialog {
    box-sizing: border-box;
    width: 480px;
    max-width: calc(100vw - 32px);
    max-height: calc(100vh - 32px);
    padding: 0;
    border: 0;
    border-radius: calc(var(--iob-border-radius) * 2);
    background: var(--iob-paper);
    color: var(--iob-text);
    font-family: var(--iob-font-family);
    font-size: var(--iob-font-size);
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4);
}
/* as the dialogs of MUI: a dark paper gets lighter the higher it lies */
dialog.dark { background-image: linear-gradient(rgba(255, 255, 255, 0.16), rgba(255, 255, 255, 0.16)); }
dialog::backdrop { background: rgba(0, 0, 0, 0.5); }
dialog:focus { outline: none; }
form { display: flex; flex-direction: column; height: 100%; max-height: inherit; margin: 0; }
header { display: flex; align-items: center; gap: 8px; padding: 12px 8px 12px 16px; font-size: 1.15em; font-weight: 500; }
header span { flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.body { flex: 1; min-height: 0; padding: 0 16px 16px; overflow: auto; display: flex; flex-direction: column; gap: 12px; }
footer { display: flex; justify-content: flex-end; gap: 8px; padding: 0 16px 16px; }
button { font: inherit; padding: 6px 16px; border-radius: var(--iob-border-radius); border: 1px solid var(--iob-primary); background: transparent; color: var(--iob-primary); cursor: pointer; }
button.primary { background: var(--iob-primary); color: var(--iob-primary-contrast); }
button.close { border: 0; padding: 2px 8px; font-size: 1.4em; line-height: 1; color: var(--iob-text-secondary); }
label { display: flex; flex-direction: column; gap: 4px; }
label.check { flex-direction: row; align-items: center; gap: 8px; }
input, select, textarea { font: inherit; accent-color: var(--iob-primary); }
.help { color: var(--iob-text-secondary); font-size: 0.85em; }
h3 { margin: 4px 0 0; font-size: 1em; }
p { margin: 0; }
hr { width: 100%; border: 0; border-top: 1px solid var(--iob-divider); margin: 0; }
[hidden] { display: none !important; }
`;function ae(e){if(!e)return null;try{let t=Function(`data`,`return (${e});`);return e=>{try{return!!t(e)}catch{return!1}}}catch{return null}}function A(e){return typeof e==`string`?e:typeof e==`number`||typeof e==`boolean`?String(e):``}function oe(e){let{input:t,setting:n}=e;if(t)return t instanceof HTMLInputElement&&t.type===`checkbox`?t.checked:t instanceof HTMLSelectElement?n.options?.[t.selectedIndex]?.value:t.value}function se(e,t,n,r,i){let a={name:t,setting:n,box:e.createElement(`div`),hidden:ae(n.hidden),disabled:ae(n.disabled)},o=v(n.label,i);switch(n.type){case`header`:return a.box=e.createElement(`h3`),a.box.textContent=v(n.text,i)||o,a;case`staticText`:return a.box=e.createElement(`p`),a.box.textContent=v(n.text,i)||o,a;case`divider`:return a.box=e.createElement(`hr`),a}let s=e.createElement(`label`);a.box=s;let c=e.createElement(`span`);if(c.textContent=o||t,n.type===`checkbox`){let t=e.createElement(`input`);t.type=`checkbox`,t.checked=r===!0||r===`true`,s.className=`check`,s.append(t,c),a.input=t}else if(n.type===`select`){let t=e.createElement(`select`);for(let r of n.options||[]){let n=e.createElement(`option`);n.textContent=v(r.label,i),t.append(n)}let o=(n.options||[]).findIndex(e=>String(e.value)===A(r));t.selectedIndex=o===-1?0:o,s.append(c,t),a.input=t}else if(n.type===`text`&&(n.minRows||1)>1){let t=e.createElement(`textarea`);t.rows=n.minRows||2,t.value=A(r),s.append(c,t),a.input=t}else{let t=e.createElement(`input`),i=A(r);switch(n.type){case`number`:case`slider`:t.type=n.type===`slider`?`range`:`number`,n.min!==void 0&&(t.min=String(n.min)),n.max!==void 0&&(t.max=String(n.max)),t.step=n.step===void 0?`any`:String(n.step);break;case`password`:t.type=`password`;break;case`color`:t.type=!i||/^#[0-9a-f]{6}$/i.test(i)?`color`:`text`;break;default:t.type=`text`}if(t.value=i,t.type===`range`){let n=e.createElement(`output`);n.textContent=t.value,t.addEventListener(`input`,()=>n.textContent=t.value),c.append(`: `,n)}s.append(c,t),a.input=t}if(n.help){let t=e.createElement(`span`);t.className=`help`,t.textContent=v(n.help,i),s.append(t)}return a}function ce(e,t={}){let n=t.lang||`en`,r=document,i=e=>k[e][n]||k[e].en||e,a=r.createElement(`div`);a.setAttribute(`data-iob-dialog`,``);let o=a.attachShadow({mode:`open`}),s=r.createElement(`style`);s.textContent=ie;let c=r.createElement(`dialog`),l=D(t.theme);c.className=l.type===`dark`?`dark`:``;for(let[e,t]of Object.entries(re(l)))c.style.setProperty(e,t);e.width&&(c.style.width=`${e.width}px`),e.height&&(c.style.height=`${e.height}px`);let u=r.createElement(`form`),d=r.createElement(`header`),f=r.createElement(`span`);f.textContent=v(e.title,n);let p=r.createElement(`button`);p.type=`button`,p.className=`close`,p.title=i(`close`),p.setAttribute(`aria-label`,i(`close`)),p.textContent=`×`,d.append(f,p);let m=r.createElement(`div`);return m.className=`body`,u.append(d,m),c.append(u),o.append(s,c),new Promise(t=>{let s=!1,l=e=>{s||(s=!0,c.open&&c.close(),a.remove(),t(e))};if(p.addEventListener(`click`,()=>l(null)),c.addEventListener(`close`,()=>l(null)),u.addEventListener(`submit`,e=>e.preventDefault()),g(e)){let t={},a=[];for(let[t,i]of Object.entries(e.form.items||{})){let o=e.data?.[t]??i.default,s=se(r,t,i,o,n);a.push(s),m.append(s.box)}let o=()=>{for(let e of a)e.input&&(t[e.name]=oe(e));return t},s=()=>{let e=o();for(let t of a)t.box.hidden=t.hidden?t.hidden(e):!1,t.input&&(t.input.disabled=t.disabled?t.disabled(e):!1)};u.addEventListener(`input`,s),u.addEventListener(`change`,s),s();let c=a.find(e=>e.input&&!e.box.hidden&&!e.input.disabled);c?.input&&(c.input.autofocus=!0);let d=r.createElement(`footer`),f=r.createElement(`button`);f.type=`button`,f.textContent=v(e.cancel,n)||i(`cancel`),f.addEventListener(`click`,()=>l(null));let p=r.createElement(`button`);p.type=`submit`,p.className=`primary`,p.textContent=v(e.ok,n)||i(`ok`),d.append(f,p),u.append(d),u.addEventListener(`submit`,()=>l(S(y(e.form),o())))}else m.append(e.element),c.addEventListener(h,e=>l(e.detail??null));r.body.append(a),c.showModal(),o.activeElement&&o.activeElement!==p||(c.tabIndex=-1,c.focus())})}function le(e){return[...new Set(e.filter(e=>typeof e==`string`&&!!e))]}var j=[`socket`,`dialogs`,`theme`,`editMode`,`autoHeight`,`settings`,`value`],M=class extends HTMLElement{states={};objects={};#e=null;#t={};#n=D(`light`);#r=!1;#i=!1;#a=null;#o=void 0;#s=null;#c=!1;#l=(e,t)=>{this.#s?.states.includes(e)&&(this.states[e]=t||null,this.#y())};#u=(e,t)=>{this.#s?.objects.includes(e)&&(this.objects[e]=t||null,this.#p())};get socket(){return this.#e}set socket(e){this.#e=e||null,this.#p()}get settings(){return this.#t}set settings(e){this.#t=e||{},this.#p()}get theme(){return this.#n}set theme(e){let t=D(e);ne(t,this.#n)||(this.#n=t,this.#d(),this.#y())}get editMode(){return this.#r}set editMode(e){let t=!!e;t!==this.#r&&(this.#r=t,this.#y())}get autoHeight(){return this.#i}set autoHeight(e){let t=!!e;t!==this.#i&&(this.#i=t,this.#f(),this.#y())}get dialogs(){return this.#a}set dialogs(e){this.#a=e||null}get value(){return this.#o}set value(e){e!==this.#o&&(this.#o=e,this.#y())}connectedCallback(){for(let e of j)if(Object.prototype.hasOwnProperty.call(this,e)){let t=this[e];delete this[e],this[e]=t}this.#d(),this.#f(),this.#p()}disconnectedCallback(){this.#v()}getStateIds(e){return[]}getObjectIds(e){return[]}get systemLang(){return this.#e?.systemLang||`en`}text(e){return v(e,this.systemLang)}setState(e,t){return this.#e&&!this.#r?this.#e.setState(e,t):Promise.resolve()}changeValue(e){return this.#r||this.emit(`iob-change`,e)?!1:(this.value=e,!0)}emit(e,t){return this.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0,cancelable:!0}))}async openDialog(e){if(this.#r)return null;let t=this.#a?await this.#a.open(e):await ce(e,{lang:this.systemLang,theme:this.#n});return g(e)?t&&typeof t==`object`?S(y(e.form),t):null:t??null}#d(){for(let[e,t]of Object.entries(re(this.#n)))this.style.setProperty(e,t)}#f(){this.toggleAttribute(`auto-height`,this.#i)}#p(){if(!this.isConnected)return;let e=this.#e,t=e?le(this.getStateIds(this.#t)):[],n=e?le(this.getObjectIds(this.#t)):[];this.#s&&this.#s.socket!==e&&this.#v();let r=this.#s?.states||[],i=this.#s?.objects||[],a=r.filter(e=>!t.includes(e)),o=i.filter(e=>!n.includes(e)),s=t.filter(e=>!r.includes(e)),c=n.filter(e=>!i.includes(e));e&&a.length&&e.unsubscribeState(a,this.#l),e&&o.length&&this.#_(e,o);for(let e of a)delete this.states[e];for(let e of[...a,...o])!t.includes(e)&&!n.includes(e)&&delete this.objects[e];this.#s=e&&(t.length||n.length)?{socket:e,states:t,objects:n}:null,e&&s.length&&this.#h(e,s),e&&c.length&&this.#g(e,c),this.#y()}#m(e,t,n){return this.#s?.socket===e&&this.#s[t].includes(n)}#h(e,t){e.subscribeState(t,this.#l).catch(e=>console.warn(`<${this.localName}>: cannot subscribe ${t.join(`, `)}: ${e}`));for(let n of t)e.getState(n).then(t=>{this.#m(e,`states`,n)&&this.states[n]===void 0&&(this.states[n]=t||null,this.#y())}).catch(()=>{}),e.getObject(n).then(t=>{this.#m(e,`states`,n)&&!this.#m(e,`objects`,n)&&(this.objects[n]=t||null,this.#y())}).catch(()=>{})}#g(e,t){e.subscribeObject(t,this.#u).catch(e=>console.warn(`<${this.localName}>: cannot subscribe the objects ${t.join(`, `)}: ${e}`));for(let n of t)e.getObject(n).then(t=>{this.#m(e,`objects`,n)&&(this.objects[n]=t||null,this.#p())}).catch(()=>{})}#_(e,t){e.unsubscribeObject(t,this.#u).catch(()=>{})}#v(){if(this.#s){let{socket:e,states:t,objects:n}=this.#s;t.length&&e.unsubscribeState(t,this.#l),n.length&&this.#_(e,n),this.#s=null}this.states={},this.objects={}}#y(){this.#c||(this.#c=!0,queueMicrotask(()=>{this.#c=!1,this.isConnected&&this.render()}))}},N=25e3,P=[`track`,`album`,`episode`,`show`,`audiobook`,`artist`],ue=40,F=class extends Error{reason;constructor(e,t=``){super(e),this.reason=t}};function de(e){return P.includes(e.split(`:`).at(-2)||``)}var et=class{instance;queueRound=0;pages=/* @__PURE__ */ new Map;#e;#t=/* @__PURE__ */ new Map;#n=/* @__PURE__ */ new Set;#r=[];#i=/* @__PURE__ */ new Set;#a=0;#o=null;constructor(e,t){this.#e=e,this.instance=t}get pendingPlay(){return this.#o}setPendingPlay(e){this.#o=e}keepPage(e,t){this.pages.delete(e),this.pages.set(e,{ts:Date.now(),data:t}),this.pages.size>100&&this.pages.delete(this.pages.keys().next().value)}get socket(){return this.#e}async call(e,t){let n,r=new Promise((e,t)=>{n=setTimeout(()=>t(new F(`Timeout`,`TIMEOUT`)),N)});try{let n=await Promise.race([this.#e.sendTo(this.instance,e,t??{}),r]);if(!n||n.error)throw new F(n?.error||`No answer`,n?.reason);return n}finally{clearTimeout(n)}}subscribe=e=>(this.#i.add(e),()=>this.#i.delete(e));getVersion=()=>this.#a;#s(){this.#a++,this.#i.forEach(e=>e())}queueChanged(){this.queueRound++,this.#s()}isSaved(e){return!!this.#t.get(e)}askSaved(e){let t=e.filter(e=>de(e)&&!this.#n.has(e));t.length&&(t.forEach(e=>this.#n.add(e)),this.#r.length||setTimeout(()=>{let e=this.#r;this.#r=[];for(let t=0;t<e.length;t+=ue)this.#c(e.slice(t,t+ue))},50),this.#r.push(...t))}async#c(e){try{let{saved:t}=await this.call(`isSaved`,{uris:e});Object.entries(t).forEach(([e,t])=>this.#t.set(e,t)),this.#s()}catch(t){t.reason!==`INSUFFICIENT_SCOPE`&&e.forEach(e=>this.#n.delete(e))}}async setSaved(e,t){let n=this.isSaved(e);this.#n.add(e),this.#t.set(e,t),this.#s();try{await this.call(`setSaved`,{uris:[e],saved:t});for(let e of this.pages.keys())e.startsWith(`library:`)&&this.pages.delete(e)}catch(t){throw this.#t.set(e,n),this.#s(),t}}},tt=[`info.connection`,`player.isPlaying`,`player.trackId`,`player.trackName`,`player.artistName`,`player.artistImageUrl`,`player.album`,`player.albumImageUrl`,`player.type`,`player.contextDescription`,`player.playlist.id`,`player.playlist.name`,`player.progressMs`,`player.durationMs`,`player.shuffleBool`,`player.repeatMode`,`player.volume`,`player.device.id`,`player.device.name`,`player.device.type`],nt=[`auto`,`bar`,`card`,`tile`,`phone`,`app`];function rt(e){let t=String(e??``).match(/(\d+)$/);return`spotify-premium.${t?t[1]:0}`}function I(e){let t=Math.max(0,Math.floor((e||0)/1e3)),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=String(t%60).padStart(2,`0`);return n?`${n}:${String(r).padStart(2,`0`)}:${i}`:`${r}:${i}`}var it=t(null);function L(){let e=a(it);if(!e)throw Error(`No app`);return e}function at(e){let{api:t}=L();d(t.subscribe,t.getVersion);let n=e.slice(0,80).join(`,`);return o(()=>{n&&t.askSaved(n.split(`,`))},[t,n]),i(e=>t.isSaved(e),[t])}function ot(e){let[t,n]=u({pages:[e],index:0}),r=i(e=>{n(t=>{if(function(e,t){return e.type===t.type&&(e.type!==`content`||t.type!==`content`||e.uri===t.uri)}(t.pages[t.index],e))return t;let n=[...t.pages.slice(0,t.index+1),e].slice(-50);return{pages:n,index:n.length-1}})},[]),a=i(e=>{n(t=>({...t,index:Math.min(t.pages.length-1,Math.max(0,t.index+e))}))},[]),o=i(()=>a(-1),[a]),s=i(()=>a(1),[a]);return{page:t.pages[t.index],canBack:t.index>0,canForward:t.index<t.pages.length-1,push:r,back:o,forward:s}}var st={play:`M7.5 4.6v14.8c0 .8.87 1.28 1.54.84l11.3-7.4c.6-.4.6-1.29 0-1.68L9.04 3.76C8.37 3.32 7.5 3.8 7.5 4.6z`,pause:`M6.5 4H10a.8.8 0 0 1 .8.8v14.4a.8.8 0 0 1-.8.8H6.5a.8.8 0 0 1-.8-.8V4.8a.8.8 0 0 1 .8-.8zM14 4h3.5a.8.8 0 0 1 .8.8v14.4a.8.8 0 0 1-.8.8H14a.8.8 0 0 1-.8-.8V4.8A.8.8 0 0 1 14 4z`,next:`M5 5.2v13.6c0 .7.8 1.1 1.4.7L16 13.2v5.1c0 .4.3.7.7.7h1.1c.4 0 .7-.3.7-.7V5.7c0-.4-.3-.7-.7-.7h-1.1c-.4 0-.7.3-.7.7v5.1L6.4 4.5C5.8 4.1 5 4.5 5 5.2z`,previous:`M19 5.2v13.6c0 .7-.8 1.1-1.4.7L8 13.2v5.1c0 .4-.3.7-.7.7H6.2c-.4 0-.7-.3-.7-.7V5.7c0-.4.3-.7.7-.7h1.1c.4 0 .7.3.7.7v5.1l9.6-6.3c.6-.4 1.4 0 1.4.7z`,shuffle:`M10.59 9.17L5.41 4 4 5.41l5.17 5.17 1.42-1.41zM14.5 4l2.04 2.04L4 18.59 5.41 20 17.96 7.46 20 9.5V4h-5.5zm.33 9.41l-1.41 1.41 3.13 3.13L14.5 20H20v-5.5l-2.04 2.04-3.13-3.13z`,repeat:`M7 7h10v3l4-4-4-4v3H5v6h2V7zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4z`,repeatOne:`M7 7h10v3l4-4-4-4v3H5v6h2V7zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4zm-4-2V9h-1l-2 1v1h1.5v4H13z`,volume:`M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z`,volumeLow:`M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z`,volumeOff:`M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z`,add:`M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 18.2a8.2 8.2 0 1 1 0-16.4 8.2 8.2 0 0 1 0 16.4zM12.9 7h-1.8v4.1H7v1.8h4.1V17h1.8v-4.1H17v-1.8h-4.1V7z`,added:`M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-1.6 14.8l-4.5-4.5 1.4-1.4 3.1 3.1 6.3-6.3 1.4 1.4-7.7 7.7z`,heart:`M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z`,queue:`M3 15h18v2H3zm0 4h18v2H3zM5 4h14a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm0 2v4h14V6H5z`,devices:`M4 6h18V4H4c-1.1 0-2 .9-2 2v11H0v3h14v-3H4V6zm19 2h-6c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h6c.55 0 1-.45 1-1V9c0-.55-.45-1-1-1zm-1 9h-4v-7h4v7z`,computer:`M20 18c1.1 0 1.99-.9 1.99-2L22 6c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2H0v2h24v-2h-4zM4 6h16v10H4V6z`,phone:`M17 1.01L7 1c-1.1 0-2 .9-2 2v18c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V3c0-1.1-.9-1.99-2-1.99zM17 19H7V5h10v14z`,speaker:`M17 2H7c-1.1 0-2 .9-2 2v16c0 1.1.9 1.99 2 1.99L17 22c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-5 2c1.1 0 2 .9 2 2s-.9 2-2 2c-1.11 0-2-.9-2-2s.89-2 2-2zm0 16c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z`,tv:`M21 3H3c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h5v2h8v-2h5c1.1 0 1.99-.9 1.99-2L23 5c0-1.1-.9-2-2-2zm0 14H3V5h18v12z`,car:`M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z`,home:`M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z`,search:`M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z`,library:`M4 3h2v18H4zm5 0h2v18H9zm4.7.8l1.9-.6 5.6 17.2-1.9.6z`,more:`M6 10c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm12 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm-6 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z`,down:`M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z`,back:`M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z`,forward:`M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z`,close:`M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z`,refresh:`M17.65 6.35C16.2 4.9 14.21 4 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08c-.82 2.33-3.04 4-5.65 4-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z`,music:`M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z`,artist:`M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z`,link:`M19 19H5V5h7V3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2v-7h-2v7zM14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3h-7z`};function R({name:e}){return/* @__PURE__ */ p(`svg`,{className:`icon`,viewBox:`0 0 24 24`,fill:`currentColor`,"aria-hidden":`true`,children:/* @__PURE__ */ p(`path`,{d:st[e]})})}function z(e){switch(e.toLowerCase()){case`computer`:return`computer`;case`smartphone`:case`tablet`:return`phone`;case`tv`:case`castvideo`:case`stb`:case`gameconsole`:return`tv`;case`automobile`:return`car`;default:return`speaker`}}function B(e){let{icon:t,label:n,onClick:r,active:i,dot:a,disabled:o,className:s=``}=e;return/* @__PURE__ */ p(`button`,{type:`button`,className:`icon-button${i?` active`:``}${i&&a?` dot`:``} ${s}`,title:n,"aria-label":n,"aria-pressed":i,disabled:o,onClick:r,children:/* @__PURE__ */ p(R,{name:t})})}function V({playing:e,onClick:t,accent:n,label:r}){let{word:i}=L(),a=r||i(e?`pause`:`play`);return/* @__PURE__ */ p(`button`,{type:`button`,className:`play-button${n?` accent`:``}`,title:a,"aria-label":a,onClick:e=>{e.stopPropagation(),t()},children:/* @__PURE__ */ p(R,{name:e?`pause`:`play`})})}var ct=[`repeatOff`,`repeatAll`,`repeatOne`];function H(){let{player:e,shown:t,word:n,command:r,togglePlay:i}=L(),{shuffle:a,repeat:o,playing:s,uri:c}=e.values,l=o===1||o===2?o:0;return/* @__PURE__ */ m(`div`,{className:`transport`,children:[t.modes?/* @__PURE__ */ p(B,{icon:`shuffle`,className:`mode`,label:n(`shuffle`),active:a,dot:!0,onClick:()=>{e.expect(`shuffle`,!a),r(`player.shuffleBool`,!a)}}):null,/* @__PURE__ */ p(B,{icon:`previous`,className:`skip`,label:n(`previous`),disabled:!c,onClick:()=>r(`player.skipMinus`,!0)}),/* @__PURE__ */ p(V,{playing:s,onClick:i}),/* @__PURE__ */ p(B,{icon:`next`,className:`skip`,label:n(`next`),disabled:!c,onClick:()=>r(`player.skipPlus`,!0)}),t.modes?/* @__PURE__ */ p(B,{icon:l===2?`repeatOne`:`repeat`,className:`mode`,label:n(ct[l]),active:l>0,dot:!0,onClick:()=>{let t=(l+1)%3;e.expect(`repeat`,t),r(`player.repeatMode`,t)}}):null]})}function lt({value:e,max:t,label:n,disabled:r,onDrag:i,onCommit:a}){let[s,c]=u(null),d=l(null),f=l({onDrag:i,onCommit:a});o(()=>{f.current={onDrag:i,onCommit:a}}),o(()=>{let e=d.current;if(!e)return;let t=()=>{f.current.onCommit(Number(e.value)),f.current.onDrag?.(null),c(null)};return e.addEventListener(`change`,t),()=>e.removeEventListener(`change`,t)},[]);let m=Math.min(t,Math.max(0,s??e));return/* @__PURE__ */ p(`input`,{ref:d,type:`range`,min:0,max:t||1,step:1,value:m,disabled:r,"aria-label":n,style:{"--fill":`${t>0?m/t*100:0}%`},onClick:e=>e.stopPropagation(),onChange:e=>{let t=Number(e.currentTarget.value);c(t),i?.(t)}})}function ut(){let{player:e,editMode:t}=L(),{clock:n,values:r}=e,[i,a]=u(0),o=r.playing&&!t;return s(()=>{let e=()=>a(n.get());e();let t=n.subscribe(e),r=o?setInterval(e,500):void 0;return()=>{t(),clearInterval(r)}},[n,o]),i}function U(){let{player:e,word:t}=L(),{durationMs:n,uri:r}=e.values,i=ut(),[a,o]=u(null),s=a===null?i:a*1e3;return/* @__PURE__ */ m(`div`,{className:`progress`,children:[/* @__PURE__ */ p(`span`,{className:`time`,children:r?I(s):`-:--`}),/* @__PURE__ */ p(lt,{value:i/1e3,max:Math.floor(n/1e3),label:t(`position`),disabled:!r||!n,onDrag:o,onCommit:t=>e.seek(t*1e3)}),/* @__PURE__ */ p(`span`,{className:`time`,children:r?I(n):`-:--`})]})}function dt(){let{player:e}=L(),{durationMs:t}=e.values,n=ut();return/* @__PURE__ */ p(`div`,{className:`progress-line`,children:/* @__PURE__ */ p(`div`,{style:{width:`${t?n/t*100:0}%`}})})}function en(){let{player:e,shown:t,word:n,command:r}=L(),{volume:i,playing:a}=e.values,o=l(30);if(!t.volume)return null;let s=t=>{t===0&&i>0&&(o.current=i),e.expect(`volume`,t),r(`player.volume`,t)};return/* @__PURE__ */ m(`div`,{className:`volume`,children:[/* @__PURE__ */ p(B,{icon:i<=0?`volumeOff`:i<50?`volumeLow`:`volume`,label:n(i<=0?`unmute`:`mute`),disabled:!a,onClick:()=>s(i>0?0:o.current)}),/* @__PURE__ */ p(lt,{value:i,max:100,label:n(`volume`),disabled:!a,onCommit:s})]})}function W({uri:e,className:t=``}){let{word:n,toggleSaved:r,shown:i}=L(),a=i.like&&!!e&&de(e),o=at(a?[e]:[]);if(!a)return null;let s=o(e),c=e.includes(`:track:`);return/* @__PURE__ */ p(B,{icon:s?`added`:`add`,className:`like ${t}`,active:s,label:n(s?c?`unlike`:`unsave`:c?`like`:`save`),onClick:t=>{t.stopPropagation(),r(e)}})}function tn({named:e}){let{player:t,shown:n,word:r,open:i}=L();if(!n.device)return null;let{deviceName:a,deviceType:o}=t.values;return/* @__PURE__ */ m(`button`,{type:`button`,className:`icon-button device-button${a?` active`:``}`,title:a||r(`devices`),"aria-label":r(`devices`),onClick:()=>i({type:`devices`}),children:[/* @__PURE__ */ p(R,{name:a?z(o):`devices`}),e&&a?/* @__PURE__ */ p(`span`,{children:a}):null]})}function G({image:e,round:t,icon:n=`music`,onClick:r}){let[i,a]=u(``);return/* @__PURE__ */ p(`div`,{className:`cover${t?` round`:``}${r?` link`:``}`,onClick:r,children:e&&i!==e?/* @__PURE__ */ p(`img`,{src:e,alt:``,loading:`lazy`,draggable:!1,referrerPolicy:`no-referrer`,onError:()=>a(e)}):/* @__PURE__ */ p(R,{name:n})})}function nn(){return/* @__PURE__ */ p(`div`,{className:`cover liked`,children:/* @__PURE__ */ p(R,{name:`heart`})})}function rn({children:e,className:t=``,title:n,onClick:r}){let i=l(null),[a,o]=u(0);return s(()=>{let e=i.current,t=e?.firstElementChild;if(!e||!t)return;let n=()=>o(Math.max(0,t.offsetWidth-e.clientWidth));n();let r=new ResizeObserver(n);return r.observe(e),r.observe(t),()=>r.disconnect()},[e]),/* @__PURE__ */ p(`div`,{ref:i,className:`marquee${a>2?` moving`:``} ${t}`,title:n,style:{"--shift":`${-a}px`,"--time":`${6+a/20}s`},children:/* @__PURE__ */ p(`span`,{className:r?`link`:void 0,onClick:r,children:e})})}function an({playing:e}){return/* @__PURE__ */ m(`span`,{className:`equalizer${e?` playing`:``}`,"aria-hidden":`true`,children:[/* @__PURE__ */ p(`i`,{}),/* @__PURE__ */ p(`i`,{}),/* @__PURE__ */ p(`i`,{}),/* @__PURE__ */ p(`i`,{})]})}function on(){let{player:e,word:t,shown:n,openCurrent:r}=L(),{uri:i,title:a,artist:o,ready:s}=e.values,c=n.browse&&i;return/* @__PURE__ */ m(`div`,{className:`track-info`,children:[/* @__PURE__ */ p(rn,{className:`track-title`,title:a,onClick:c?()=>r(`album`):void 0,children:a||(s?t(`nothingPlaying`):` `)}),/* @__PURE__ */ p(rn,{className:`track-artist`,title:o,onClick:c&&o?()=>r(`artist`):void 0,children:o||` `})]})}var K=24,q=/* @__PURE__ */ new Map;function sn(e,t,n){e/=255,t/=255,n/=255;let r=Math.max(e,t,n),i=Math.min(e,t,n),a=(r+i)/2,o=r-i;if(!o)return[0,0,a];let s=o/(1-Math.abs(2*a-1));return[(r===e?((t-n)/o+6)%6:r===t?(n-e)/o+2:(e-t)/o+4)*60,s,a]}function cn(e){let t=Array.from({length:13},()=>({weight:0,h:0,s:0,l:0}));for(let n=0;n+3<e.length;n+=4){if(e[n+3]<128)continue;let[r,i,a]=sn(e[n],e[n+1],e[n+2]),o=i>.2&&a>.12&&a<.92,s=t[o?Math.floor(r/30)%12:12],c=o?.3+i:.12;s.weight+=c,s.h+=r*c,s.s+=i*c,s.l+=a*c}let n=t.reduce((e,t)=>t.weight>e.weight?t:e);return n.weight?`hsl(${Math.round(n.h/n.weight)} ${Math.round(Math.min(.7,n.s/n.weight)*100)}% ${Math.round(Math.min(.34,Math.max(.2,n.l/n.weight))*100)}%)`:`hsl(0 0% 24%)`}function ln(e){let t=q.get(e);return t||(t=new Promise(t=>{let n=new Image;n.crossOrigin=`anonymous`,n.referrerPolicy=`no-referrer`,n.onload=()=>{try{let e=document.createElement(`canvas`);e.width=K,e.height=K;let r=e.getContext(`2d`,{willReadFrequently:!0});r.drawImage(n,0,0,K,K),t(cn(r.getImageData(0,0,K,K).data))}catch{t(null)}},n.onerror=()=>t(null),n.src=e}),q.set(e,t),q.size>200&&q.delete(q.keys().next().value)),t}var un=6e4;function J(e,t,n){let[r,a]=u(0),[s,c]=u(null),d=l(n);o(()=>{d.current=n}),o(()=>{if(!t)return;let n=!0,i=e.pages.get(t),a=i&&Date.now()-i.ts<un;return(a?Promise.resolve(i.data):d.current()).then(i=>{a||e.keepPage(t,i),n&&c({key:t,round:r,data:i,error:null})},e=>n&&c({key:t,round:r,data:i?.data,error:e})),()=>{n=!1}},[e,t,r]);let f=i(()=>{let n=t?e.pages.get(t):void 0;n&&(n.ts=0),a(e=>e+1)},[e,t]);return s&&s.key===t&&s.round===r?{data:s.data,error:s.error,loading:!1,reload:f}:{data:(t?e.pages.get(t):void 0)?.data,error:null,loading:!!t,reload:f}}function dn(e){let[t,n]=u(null);return s(()=>{let t=e.current;if(!t)return;let r=()=>{let e=t.offsetWidth,r=t.offsetHeight;n(t=>t?.width===e&&t.height===r?t:{width:e,height:r})};r();let i=new ResizeObserver(r);return i.observe(t),()=>i.disconnect()},[e]),t}function er(e){let[t,n]=u(null);return o(()=>{if(!e)return;let t=!0;return ln(e).then(e=>t&&n(e)),()=>{t=!1}},[e]),e?t:null}function tr(e,t){let[n,r]=u(e);return o(()=>{let n=setTimeout(()=>r(e),t);return()=>clearTimeout(n)},[e,t]),n}var nr=[`en`,`de`,`ru`,`pt`,`nl`,`fr`,`it`,`es`,`pl`,`uk`,`zh-cn`],rr={play:[`Play`,`Abspielen`,`Воспроизвести`,`Reproduzir`,`Afspelen`,`Lire`,`Riproduci`,`Reproducir`,`Odtwórz`,`Відтворити`,`播放`],pause:[`Pause`,`Pause`,`Пауза`,`Pausar`,`Pauzeren`,`Pause`,`Pausa`,`Pausar`,`Pauza`,`Пауза`,`暂停`],next:[`Next`,`Weiter`,`Далее`,`Seguinte`,`Volgende`,`Suivant`,`Avanti`,`Siguiente`,`Następny`,`Далі`,`下一首`],previous:[`Previous`,`Zurück`,`Назад`,`Anterior`,`Vorige`,`Précédent`,`Indietro`,`Anterior`,`Poprzedni`,`Назад`,`上一首`],shuffle:[`Shuffle`,`Zufallswiedergabe`,`Перемешать`,`Aleatório`,`Shuffle`,`Aléatoire`,`Casuale`,`Aleatorio`,`Losowo`,`Перемішати`,`随机播放`],repeatOff:[`Repeat: off`,`Wiederholen: aus`,`Повтор: выкл.`,`Repetir: desligado`,`Herhalen: uit`,`Répéter : non`,`Ripeti: no`,`Repetir: no`,`Powtarzanie: wył.`,`Повтор: вимк.`,`循环：关`],repeatAll:[`Repeat: all`,`Wiederholen: alle`,`Повтор: все`,`Repetir: tudo`,`Herhalen: alles`,`Répéter : tout`,`Ripeti: tutto`,`Repetir: todo`,`Powtarzanie: wszystko`,`Повтор: усе`,`循环：全部`],repeatOne:[`Repeat: one`,`Wiederholen: Titel`,`Повтор: трек`,`Repetir: faixa`,`Herhalen: nummer`,`Répéter : titre`,`Ripeti: brano`,`Repetir: canción`,`Powtarzanie: utwór`,`Повтор: трек`,`循环：单曲`],volume:[`Volume`,`Lautstärke`,`Громкость`,`Volume`,`Volume`,`Volume`,`Volume`,`Volumen`,`Głośność`,`Гучність`,`音量`],mute:[`Mute`,`Stumm`,`Без звука`,`Silenciar`,`Dempen`,`Muet`,`Muto`,`Silenciar`,`Wycisz`,`Без звуку`,`静音`],unmute:[`Unmute`,`Ton an`,`Включить звук`,`Ativar som`,`Geluid aan`,`Activer le son`,`Attiva audio`,`Activar sonido`,`Włącz dźwięk`,`Увімкнути звук`,`取消静音`],position:[`Position`,`Position`,`Позиция`,`Posição`,`Positie`,`Position`,`Posizione`,`Posición`,`Pozycja`,`Позиція`,`进度`],like:[`Add to Liked Songs`,`Zu Lieblingssongs hinzufügen`,`Добавить в любимые треки`,`Adicionar às Músicas Curtidas`,`Toevoegen aan Gelikete nummers`,`Ajouter aux Titres likés`,`Aggiungi ai Brani che ti piacciono`,`Añadir a Canciones que te gustan`,`Dodaj do Polubionych utworów`,`Додати до вподобаних треків`,`添加到已点赞的歌曲`],unlike:[`Remove from Liked Songs`,`Aus Lieblingssongs entfernen`,`Удалить из любимых треков`,`Remover das Músicas Curtidas`,`Verwijderen uit Gelikete nummers`,`Retirer des Titres likés`,`Rimuovi dai Brani che ti piacciono`,`Quitar de Canciones que te gustan`,`Usuń z Polubionych utworów`,`Видалити з вподобаних треків`,`从已点赞的歌曲中移除`],save:[`Save to library`,`In Bibliothek speichern`,`Сохранить в медиатеке`,`Guardar na biblioteca`,`Opslaan in bibliotheek`,`Ajouter à la bibliothèque`,`Salva nella libreria`,`Guardar en la biblioteca`,`Zapisz w bibliotece`,`Зберегти в медіатеці`,`保存到音乐库`],unsave:[`Remove from library`,`Aus Bibliothek entfernen`,`Удалить из медиатеки`,`Remover da biblioteca`,`Verwijderen uit bibliotheek`,`Retirer de la bibliothèque`,`Rimuovi dalla libreria`,`Quitar de la biblioteca`,`Usuń z biblioteki`,`Видалити з медіатеки`,`从音乐库中移除`],follow:[`Follow`,`Folgen`,`Подписаться`,`Seguir`,`Volgen`,`Suivre`,`Segui`,`Seguir`,`Obserwuj`,`Стежити`,`关注`],following:[`Following`,`Gefolgt`,`Вы подписаны`,`A seguir`,`Volgend`,`Suivi`,`Segui già`,`Siguiendo`,`Obserwujesz`,`Ви стежите`,`已关注`],saved:[`Saved`,`Gespeichert`,`Сохранено`,`Guardado`,`Opgeslagen`,`Enregistré`,`Salvato`,`Guardado`,`Zapisano`,`Збережено`,`已保存`],removed:[`Removed`,`Entfernt`,`Удалено`,`Removido`,`Verwijderd`,`Retiré`,`Rimosso`,`Eliminado`,`Usunięto`,`Видалено`,`已移除`],playingFrom:[`Playing from`,`Wiedergabe aus`,`Играет из`,`A tocar de`,`Speelt uit`,`Lecture depuis`,`In riproduzione da`,`Reproduciendo desde`,`Odtwarzanie z`,`Грає з`,`正在播放自`],home:[`Home`,`Start`,`Главная`,`Início`,`Home`,`Accueil`,`Home`,`Inicio`,`Start`,`Головна`,`主页`],search:[`Search`,`Suchen`,`Поиск`,`Buscar`,`Zoeken`,`Rechercher`,`Cerca`,`Buscar`,`Szukaj`,`Пошук`,`搜索`],library:[`Your Library`,`Bibliothek`,`Моя медиатека`,`A sua biblioteca`,`Je bibliotheek`,`Bibliothèque`,`La tua libreria`,`Tu biblioteca`,`Twoja biblioteka`,`Моя медіатека`,`音乐库`],queue:[`Queue`,`Warteschlange`,`Очередь`,`Fila`,`Wachtrij`,`File d'attente`,`Coda`,`Cola`,`Kolejka`,`Черга`,`播放队列`],devices:[`Connect to a device`,`Mit einem Gerät verbinden`,`Подключиться к устройству`,`Ligar a um dispositivo`,`Verbinden met een apparaat`,`Se connecter à un appareil`,`Connetti a un dispositivo`,`Conectar a un dispositivo`,`Połącz z urządzeniem`,`Підключитися до пристрою`,`连接设备`],searchHint:[`What do you want to play?`,`Was möchtest du hören?`,`Что хочешь включить?`,`O que quer ouvir?`,`Wat wil je afspelen?`,`Que souhaitez-vous écouter ?`,`Cosa vuoi ascoltare?`,`¿Qué quieres reproducir?`,`Co chcesz odtworzyć?`,`Що хочеш увімкнути?`,`想播放什么？`],searchLibrary:[`Search in library`,`Bibliothek durchsuchen`,`Искать в медиатеке`,`Procurar na biblioteca`,`Zoeken in bibliotheek`,`Rechercher dans la bibliothèque`,`Cerca nella libreria`,`Buscar en la biblioteca`,`Szukaj w bibliotece`,`Шукати в медіатеці`,`在音乐库中搜索`],recentSearches:[`Recent searches`,`Letzte Suchanfragen`,`Недавние запросы`,`Pesquisas recentes`,`Recente zoekopdrachten`,`Recherches récentes`,`Ricerche recenti`,`Búsquedas recientes`,`Ostatnie wyszukiwania`,`Недавні запити`,`最近搜索`],clear:[`Clear`,`Löschen`,`Очистить`,`Limpar`,`Wissen`,`Effacer`,`Cancella`,`Borrar`,`Wyczyść`,`Очистити`,`清除`],likedSongs:[`Liked Songs`,`Lieblingssongs`,`Любимые треки`,`Músicas Curtidas`,`Gelikete nummers`,`Titres likés`,`Brani che ti piacciono`,`Canciones que te gustan`,`Polubione utwory`,`Вподобані треки`,`已点赞的歌曲`],goodMorning:[`Good morning`,`Guten Morgen`,`Доброе утро`,`Bom dia`,`Goedemorgen`,`Bonjour`,`Buongiorno`,`Buenos días`,`Dzień dobry`,`Доброго ранку`,`早上好`],goodAfternoon:[`Good afternoon`,`Guten Tag`,`Добрый день`,`Boa tarde`,`Goedemiddag`,`Bon après-midi`,`Buon pomeriggio`,`Buenas tardes`,`Dzień dobry`,`Добрий день`,`下午好`],goodEvening:[`Good evening`,`Guten Abend`,`Добрый вечер`,`Boa noite`,`Goedenavond`,`Bonsoir`,`Buonasera`,`Buenas noches`,`Dobry wieczór`,`Добрий вечір`,`晚上好`],recent:[`Recently played`,`Kürzlich gehört`,`Недавно прослушано`,`Tocado recentemente`,`Recent afgespeeld`,`Écoutés récemment`,`Ascoltati di recente`,`Escuchado recientemente`,`Ostatnio odtwarzane`,`Нещодавно прослухане`,`最近播放`],topArtists:[`Your top artists`,`Deine Top-Künstler`,`Твои любимые исполнители`,`Os seus artistas favoritos`,`Je topartiesten`,`Vos artistes préférés`,`I tuoi artisti preferiti`,`Tus artistas favoritos`,`Twoi ulubieni wykonawcy`,`Твої улюблені виконавці`,`你最常听的艺人`],topTracks:[`Your top songs`,`Deine Top-Songs`,`Твои любимые треки`,`As suas músicas favoritas`,`Je topnummers`,`Vos titres préférés`,`I tuoi brani preferiti`,`Tus canciones favoritas`,`Twoje ulubione utwory`,`Твої улюблені треки`,`你最常听的歌曲`],yourAlbums:[`Your albums`,`Deine Alben`,`Твои альбомы`,`Os seus álbuns`,`Je albums`,`Vos albums`,`I tuoi album`,`Tus álbumes`,`Twoje albumy`,`Твої альбоми`,`你的专辑`],yourPlaylists:[`Your playlists`,`Deine Playlists`,`Твои плейлисты`,`As suas playlists`,`Je afspeellijsten`,`Vos playlists`,`Le tue playlist`,`Tus playlists`,`Twoje playlisty`,`Твої плейлисти`,`你的歌单`],yourShows:[`Your podcasts`,`Deine Podcasts`,`Твои подкасты`,`Os seus podcasts`,`Je podcasts`,`Vos podcasts`,`I tuoi podcast`,`Tus pódcasts`,`Twoje podcasty`,`Твої подкасти`,`你的播客`],all:[`All`,`Alle`,`Все`,`Tudo`,`Alles`,`Tout`,`Tutto`,`Todo`,`Wszystko`,`Усе`,`全部`],songs:[`Songs`,`Songs`,`Треки`,`Músicas`,`Nummers`,`Titres`,`Brani`,`Canciones`,`Utwory`,`Треки`,`歌曲`],artists:[`Artists`,`Künstler`,`Исполнители`,`Artistas`,`Artiesten`,`Artistes`,`Artisti`,`Artistas`,`Wykonawcy`,`Виконавці`,`艺人`],albums:[`Albums`,`Alben`,`Альбомы`,`Álbuns`,`Albums`,`Albums`,`Album`,`Álbumes`,`Albumy`,`Альбоми`,`专辑`],playlists:[`Playlists`,`Playlists`,`Плейлисты`,`Playlists`,`Afspeellijsten`,`Playlists`,`Playlist`,`Playlists`,`Playlisty`,`Плейлисти`,`歌单`],podcasts:[`Podcasts`,`Podcasts`,`Подкасты`,`Podcasts`,`Podcasts`,`Podcasts`,`Podcast`,`Pódcasts`,`Podcasty`,`Подкасти`,`播客`],episodes:[`Episodes`,`Folgen`,`Выпуски`,`Episódios`,`Afleveringen`,`Épisodes`,`Episodi`,`Episodios`,`Odcinki`,`Випуски`,`单集`],topResult:[`Top result`,`Top-Ergebnis`,`Лучший результат`,`Melhor resultado`,`Beste resultaat`,`Meilleur résultat`,`Miglior risultato`,`Mejor resultado`,`Najlepszy wynik`,`Найкращий результат`,`最佳结果`],popular:[`Popular`,`Beliebt`,`Популярное`,`Populares`,`Populair`,`Populaires`,`Popolari`,`Populares`,`Popularne`,`Популярне`,`热门`],discography:[`Discography`,`Diskografie`,`Дискография`,`Discografia`,`Discografie`,`Discographie`,`Discografia`,`Discografía`,`Dyskografia`,`Дискографія`,`作品`],nowPlaying:[`Now playing`,`Aktueller Titel`,`Сейчас играет`,`A tocar agora`,`Speelt nu`,`En cours`,`In riproduzione`,`Sonando ahora`,`Teraz odtwarzane`,`Зараз грає`,`正在播放`],nextUp:[`Next up`,`Als Nächstes`,`Далее`,`A seguir`,`Volgende`,`À suivre`,`Prossimi`,`A continuación`,`Następne`,`Далі`,`接下来播放`],queueEmpty:[`Nothing in the queue`,`Nichts in der Warteschlange`,`Очередь пуста`,`Nada na fila`,`Niets in de wachtrij`,`Rien dans la file d'attente`,`Niente in coda`,`No hay nada en la cola`,`Kolejka jest pusta`,`Черга порожня`,`队列为空`],addToQueue:[`Add to queue`,`Zur Warteschlange hinzufügen`,`Добавить в очередь`,`Adicionar à fila`,`Toevoegen aan wachtrij`,`Ajouter à la file d'attente`,`Aggiungi alla coda`,`Añadir a la cola`,`Dodaj do kolejki`,`Додати в чергу`,`添加到队列`],addedToQueue:[`Added to queue`,`Zur Warteschlange hinzugefügt`,`Добавлено в очередь`,`Adicionado à fila`,`Toegevoegd aan wachtrij`,`Ajouté à la file d'attente`,`Aggiunto alla coda`,`Añadido a la cola`,`Dodano do kolejki`,`Додано в чергу`,`已添加到队列`],goToArtist:[`Go to artist`,`Zum Künstler`,`К исполнителю`,`Ir para o artista`,`Naar artiest`,`Voir l'artiste`,`Vai all'artista`,`Ir al artista`,`Przejdź do wykonawcy`,`До виконавця`,`前往艺人`],goToAlbum:[`Go to album`,`Zum Album`,`К альбому`,`Ir para o álbum`,`Naar album`,`Voir l'album`,`Vai all'album`,`Ir al álbum`,`Przejdź do albumu`,`До альбому`,`前往专辑`],goToShow:[`Go to podcast`,`Zum Podcast`,`К подкасту`,`Ir para o podcast`,`Naar podcast`,`Voir le podcast`,`Vai al podcast`,`Ir al pódcast`,`Przejdź do podcastu`,`До подкасту`,`前往播客`],openSpotify:[`Open Spotify`,`Spotify öffnen`,`Открыть Spotify`,`Abrir o Spotify`,`Spotify openen`,`Ouvrir Spotify`,`Apri Spotify`,`Abrir Spotify`,`Otwórz Spotify`,`Відкрити Spotify`,`打开 Spotify`],more:[`More`,`Mehr`,`Ещё`,`Mais`,`Meer`,`Plus`,`Altro`,`Más`,`Więcej`,`Ще`,`更多`],back:[`Back`,`Zurück`,`Назад`,`Voltar`,`Terug`,`Retour`,`Indietro`,`Atrás`,`Wstecz`,`Назад`,`返回`],forward:[`Forward`,`Vorwärts`,`Вперёд`,`Avançar`,`Vooruit`,`Avancer`,`Avanti`,`Adelante`,`Dalej`,`Уперед`,`前进`],close:[`Close`,`Schließen`,`Закрыть`,`Fechar`,`Sluiten`,`Fermer`,`Chiudi`,`Cerrar`,`Zamknij`,`Закрити`,`关闭`],refresh:[`Refresh`,`Aktualisieren`,`Обновить`,`Atualizar`,`Vernieuwen`,`Actualiser`,`Aggiorna`,`Actualizar`,`Odśwież`,`Оновити`,`刷新`],retry:[`Try again`,`Erneut versuchen`,`Повторить`,`Tentar novamente`,`Opnieuw proberen`,`Réessayer`,`Riprova`,`Reintentar`,`Spróbuj ponownie`,`Спробувати ще раз`,`重试`],nothingPlaying:[`Nothing playing`,`Keine Wiedergabe`,`Ничего не играет`,`Nada a tocar`,`Er speelt niets`,`Aucune lecture`,`Nessuna riproduzione`,`No suena nada`,`Nic nie gra`,`Нічого не грає`,`未在播放`],nothingFound:[`Nothing found`,`Nichts gefunden`,`Ничего не найдено`,`Nada encontrado`,`Niets gevonden`,`Aucun résultat`,`Nessun risultato`,`Sin resultados`,`Nic nie znaleziono`,`Нічого не знайдено`,`未找到内容`],noDevices:[`No device found. Open Spotify on a phone, a computer or a speaker.`,`Kein Gerät gefunden. Öffne Spotify auf einem Handy, Computer oder Lautsprecher.`,`Устройства не найдены. Открой Spotify на телефоне, компьютере или колонке.`,`Nenhum dispositivo encontrado. Abra o Spotify num telemóvel, computador ou coluna.`,`Geen apparaat gevonden. Open Spotify op een telefoon, computer of speaker.`,`Aucun appareil trouvé. Ouvrez Spotify sur un téléphone, un ordinateur ou une enceinte.`,`Nessun dispositivo trovato. Apri Spotify su un telefono, un computer o un altoparlante.`,`No se encontró ningún dispositivo. Abre Spotify en un teléfono, un ordenador o un altavoz.`,`Nie znaleziono urządzenia. Otwórz Spotify na telefonie, komputerze lub głośniku.`,`Пристроїв не знайдено. Відкрий Spotify на телефоні, комп’ютері або колонці.`,`未找到设备。请在手机、电脑或音箱上打开 Spotify。`],chooseDevice:[`Choose a device to play on`,`Wähle ein Gerät für die Wiedergabe`,`Выбери устройство для воспроизведения`,`Escolha um dispositivo para reproduzir`,`Kies een apparaat om op af te spelen`,`Choisissez un appareil de lecture`,`Scegli un dispositivo di riproduzione`,`Elige un dispositivo para reproducir`,`Wybierz urządzenie do odtwarzania`,`Обери пристрій для відтворення`,`选择播放设备`],notControllable:[`Cannot be controlled`,`Nicht steuerbar`,`Нельзя управлять`,`Não pode ser controlado`,`Niet te bedienen`,`Non contrôlable`,`Non controllabile`,`No se puede controlar`,`Nie można sterować`,`Не можна керувати`,`无法控制`],notConnected:[`Not connected to Spotify`,`Nicht mit Spotify verbunden`,`Нет связи со Spotify`,`Sem ligação ao Spotify`,`Niet verbonden met Spotify`,`Non connecté à Spotify`,`Non connesso a Spotify`,`Sin conexión con Spotify`,`Brak połączenia ze Spotify`,`Немає зв’язку зі Spotify`,`未连接到 Spotify`],needsAccess:[`For the library and likes, authorize the adapter again in its instance settings.`,`Für Bibliothek und Likes den Adapter in den Instanz-Einstellungen neu autorisieren.`,`Для медиатеки и лайков заново авторизуй адаптер в настройках экземпляра.`,`Para a biblioteca e os likes, autorize novamente o adaptador nas definições da instância.`,`Autoriseer de adapter opnieuw in de instantie-instellingen voor bibliotheek en likes.`,`Pour la bibliothèque et les likes, autorisez à nouveau l'adaptateur dans les paramètres de l'instance.`,`Per la libreria e i like, autorizza di nuovo l'adattatore nelle impostazioni dell'istanza.`,`Para la biblioteca y los me gusta, vuelve a autorizar el adaptador en los ajustes de la instancia.`,`Aby używać biblioteki i polubień, autoryzuj adapter ponownie w ustawieniach instancji.`,`Для медіатеки та вподобань повторно авторизуй адаптер у налаштуваннях екземпляра.`,`要使用音乐库和点赞，请在实例设置中重新授权适配器。`],rateLimited:[`Too many requests to Spotify. Try again later.`,`Zu viele Anfragen an Spotify. Versuche es später noch einmal.`,`Слишком много запросов к Spotify. Попробуй позже.`,`Demasiados pedidos ao Spotify. Tente mais tarde.`,`Te veel verzoeken aan Spotify. Probeer het later opnieuw.`,`Trop de requêtes vers Spotify. Réessayez plus tard.`,`Troppe richieste a Spotify. Riprova più tardi.`,`Demasiadas solicitudes a Spotify. Inténtalo más tarde.`,`Zbyt wiele żądań do Spotify. Spróbuj później.`,`Забагато запитів до Spotify. Спробуй пізніше.`,`对 Spotify 的请求过多，请稍后再试。`],failed:[`That did not work`,`Das hat nicht geklappt`,`Не получилось`,`Não funcionou`,`Dat is niet gelukt`,`Cela n'a pas fonctionné`,`Non ha funzionato`,`No ha funcionado`,`Nie udało się`,`Не вдалося`,`操作失败`],noAnswer:[`The adapter does not answer`,`Der Adapter antwortet nicht`,`Адаптер не отвечает`,`O adaptador não responde`,`De adapter antwoordt niet`,`L'adaptateur ne répond pas`,`L'adattatore non risponde`,`El adaptador no responde`,`Adapter nie odpowiada`,`Адаптер не відповідає`,`适配器没有响应`],restrictedPlaylist:[`Spotify does not show the songs of this playlist, but you can play it.`,`Spotify zeigt die Songs dieser Playlist nicht, aber du kannst sie abspielen.`,`Spotify не показывает треки этого плейлиста, но его можно включить.`,`O Spotify não mostra as músicas desta playlist, mas pode reproduzi-la.`,`Spotify toont de nummers van deze afspeellijst niet, maar je kunt hem afspelen.`,`Spotify n'affiche pas les titres de cette playlist, mais vous pouvez la lire.`,`Spotify non mostra i brani di questa playlist, ma puoi riprodurla.`,`Spotify no muestra las canciones de esta playlist, pero puedes reproducirla.`,`Spotify nie pokazuje utworów tej playlisty, ale możesz ją odtworzyć.`,`Spotify не показує треки цього плейлиста, але його можна увімкнути.`,`Spotify 不显示此歌单的歌曲，但你可以播放它。`],title:[`Title`,`Titel`,`Название`,`Título`,`Titel`,`Titre`,`Titolo`,`Título`,`Tytuł`,`Назва`,`标题`],duration:[`Duration`,`Dauer`,`Длительность`,`Duração`,`Duur`,`Durée`,`Durata`,`Duración`,`Czas`,`Тривалість`,`时长`],count_songs:[`{n} songs`,`{n} Songs`,`Треков: {n}`,`{n} músicas`,`{n} nummers`,`{n} titres`,`{n} brani`,`{n} canciones`,`Utwory: {n}`,`Треків: {n}`,`{n} 首歌曲`],count_episodes:[`{n} episodes`,`{n} Folgen`,`Выпусков: {n}`,`{n} episódios`,`{n} afleveringen`,`{n} épisodes`,`{n} episodi`,`{n} episodios`,`Odcinki: {n}`,`Випусків: {n}`,`{n} 集`],one_song:[`{n} song`,`{n} Song`,`Треков: {n}`,`{n} música`,`{n} nummer`,`{n} titre`,`{n} brano`,`{n} canción`,`Utwory: {n}`,`Треків: {n}`,`{n} 首歌曲`],one_episode:[`{n} episode`,`{n} Folge`,`Выпусков: {n}`,`{n} episódio`,`{n} aflevering`,`{n} épisode`,`{n} episodio`,`{n} episodio`,`Odcinki: {n}`,`Випусків: {n}`,`{n} 集`],type_track:[`Song`,`Song`,`Трек`,`Música`,`Nummer`,`Titre`,`Brano`,`Canción`,`Utwór`,`Трек`,`歌曲`],type_album:[`Album`,`Album`,`Альбом`,`Álbum`,`Album`,`Album`,`Album`,`Álbum`,`Album`,`Альбом`,`专辑`],type_artist:[`Artist`,`Künstler`,`Исполнитель`,`Artista`,`Artiest`,`Artiste`,`Artista`,`Artista`,`Wykonawca`,`Виконавець`,`艺人`],type_playlist:[`Playlist`,`Playlist`,`Плейлист`,`Playlist`,`Afspeellijst`,`Playlist`,`Playlist`,`Playlist`,`Playlista`,`Плейлист`,`歌单`],type_show:[`Podcast`,`Podcast`,`Подкаст`,`Podcast`,`Podcast`,`Podcast`,`Podcast`,`Pódcast`,`Podcast`,`Подкаст`,`播客`],type_episode:[`Episode`,`Folge`,`Выпуск`,`Episódio`,`Aflevering`,`Épisode`,`Episodio`,`Episodio`,`Odcinek`,`Випуск`,`单集`],type_audiobook:[`Audiobook`,`Hörbuch`,`Аудиокнига`,`Audiolivro`,`Audioboek`,`Livre audio`,`Audiolibro`,`Audiolibro`,`Audiobook`,`Аудіокнига`,`有声书`]},ir={count_songs:`one_song`,count_episodes:`one_episode`};function ar(e,t,n){let r=rr[n===1&&ir[t]||t],i=r[nr.indexOf(e)]||r[0];return n===void 0?i:i.replace(`{n}`,n.toLocaleString(e))}function or(e,t,n,r){return n===`auto`?t<130?`bar`:e>=720&&t>=420?r?`app`:`card`:e/t>=1.25?`card`:t>=440&&e>=240?`phone`:`tile`:n===`app`&&!r?`card`:n}var sr={artist:`artist`};function cr(){let{word:e}=L();return(t,n=!0)=>{let r=[];switch((n||t.type===`artist`)&&r.push(e(`type_${t.type}`)),t.type){case`track`:case`album`:case`audiobook`:r.push(t.artists?.join(`, `));break;case`playlist`:r.push(t.owner||(t.totalTracks?e(`count_songs`,t.totalTracks):``));break;case`show`:r.push(t.publisher);break;case`episode`:r.push(t.album)}return r.filter(Boolean).join(` • `)}}function Y(){let{player:e}=L(),{uri:t,contextType:n,contextName:r,playlistId:i}=e.values;return e=>e.type===`track`||e.type===`episode`?!!t&&e.uri===t:e.type===n?e.type===`playlist`?e.id===i:e.type===`artist`?r.split(`, `)[0]===e.name:r===e.name:!1}function X({item:e,from:t,index:n,showCover:r=!0,showAlbum:i}){let{player:a,playItem:o,togglePlay:s,openMenu:c,open:l,lang:u,word:d}=L(),f=Y()(e),h=f&&a.values.playing,g=()=>f?s():o(e,t),_=e.type===`episode`?[e.releaseDate&&ti(e.releaseDate,u),e.album].filter(Boolean).join(` • `):e.artists?.join(`, `);return/* @__PURE__ */ m(`div`,{className:`row track${f?` current`:``}`,role:`button`,tabIndex:0,onClick:g,onKeyDown:e=>e.key===`Enter`&&e.target===e.currentTarget&&g(),onContextMenu:t=>{t.preventDefault(),c(e,t)},children:[n===void 0?null:/* @__PURE__ */ m(`span`,{className:`number`,children:[h?/* @__PURE__ */ p(an,{playing:!0}):/* @__PURE__ */ p(`span`,{className:`digits`,children:n}),/* @__PURE__ */ p(R,{name:h?`pause`:`play`})]}),r?/* @__PURE__ */ p(G,{image:e.image}):null,/* @__PURE__ */ m(`span`,{className:`texts`,children:[/* @__PURE__ */ p(`span`,{className:`name`,title:e.name,children:e.name}),/* @__PURE__ */ m(`span`,{className:`second`,children:[e.explicit?/* @__PURE__ */ p(`span`,{className:`explicit`,children:`E`}):null,n===void 0&&h?/* @__PURE__ */ p(an,{playing:!0}):null,_]})]}),i?/* @__PURE__ */ p(`span`,{className:`album`,children:e.albumUri?/* @__PURE__ */ p(`span`,{className:`link`,onClick:t=>{t.stopPropagation(),l({type:`content`,uri:e.albumUri})},children:e.album}):e.album}):null,/* @__PURE__ */ p(W,{uri:e.uri}),/* @__PURE__ */ p(`span`,{className:`length`,children:e.durationMs?I(e.durationMs):``}),/* @__PURE__ */ p(B,{icon:`more`,className:`menu-button`,label:d(`more`),onClick:t=>{t.stopPropagation(),c(e,t)}})]})}function lr({item:e,liked:t}){let{open:n,openMenu:r,player:i,word:a}=L(),o=cr(),s=Y(),c=e?s(e):i.values.contextType===`collection`,l=()=>n(e?{type:`content`,uri:e.uri,item:e}:{type:`liked`});return/* @__PURE__ */ m(`div`,{className:`row${c?` current`:``}`,role:`button`,tabIndex:0,title:e?.name||a(`likedSongs`),onClick:l,onKeyDown:e=>e.key===`Enter`&&l(),onContextMenu:t=>{t.preventDefault(),e&&r(e,t)},children:[t||!e?/* @__PURE__ */ p(nn,{}):/* @__PURE__ */ p(G,{image:e.image,round:e.type===`artist`,icon:sr[e.type]}),/* @__PURE__ */ m(`span`,{className:`texts`,children:[/* @__PURE__ */ p(`span`,{className:`name`,children:e?.name||a(`likedSongs`)}),/* @__PURE__ */ p(`span`,{className:`second`,children:e?o(e):a(`type_playlist`)})]}),c?/* @__PURE__ */ p(an,{playing:i.values.playing}):null]})}function ur({item:e,from:t}){let{open:n,playItem:r,togglePlay:i,openMenu:a,player:o}=L(),s=cr(),c=Y()(e),l=e.type===`track`||e.type===`episode`,u=()=>c?i():r(e,t),d=()=>l?u():n({type:`content`,uri:e.uri,item:e});return/* @__PURE__ */ m(`div`,{className:`item-card${c?` current`:``}`,role:`button`,tabIndex:0,title:e.name,onClick:d,onKeyDown:e=>e.key===`Enter`&&e.target===e.currentTarget&&d(),onContextMenu:t=>{t.preventDefault(),a(e,t)},children:[/* @__PURE__ */ p(G,{image:e.image,round:e.type===`artist`,icon:sr[e.type]}),/* @__PURE__ */ m(`div`,{className:`below`,children:[/* @__PURE__ */ m(`span`,{className:`texts`,children:[/* @__PURE__ */ p(`span`,{className:`name`,children:e.name}),/* @__PURE__ */ p(`span`,{className:`second`,children:e.type===`album`&&e.releaseDate?[e.releaseDate.slice(0,4),e.artists?.join(`, `)].filter(Boolean).join(` • `):s(e,!1)})]}),/* @__PURE__ */ p(V,{accent:!0,playing:c&&o.values.playing,onClick:u})]})]})}function Z({title:e,items:t,list:n}){return t?.length?/* @__PURE__ */ m(`section`,{className:`shelf`,children:[/* @__PURE__ */ p(`h2`,{children:e}),/* @__PURE__ */ p(`div`,{className:`cards`,children:t.map(e=>/* @__PURE__ */ p(ur,{item:e,from:n?{list:t}:void 0},e.uri))})]}):null}function dr({value:e,options:t,onChange:n}){return/* @__PURE__ */ p(`div`,{className:`chips`,children:t.map(t=>/* @__PURE__ */ p(`button`,{type:`button`,className:t.value===e?`selected`:``,"aria-pressed":t.value===e,onClick:()=>n(t.value),children:t.label},t.value))})}function ei({onVisible:e}){let t=l(null),n=l(e);return o(()=>{n.current=e}),o(()=>{let e=new IntersectionObserver(e=>e.some(e=>e.isIntersecting)&&n.current(),{rootMargin:`300px`});return e.observe(t.current),()=>e.disconnect()},[]),/* @__PURE__ */ p(`div`,{ref:t,className:`load-more`,children:/* @__PURE__ */ p(Q,{})})}function Q(){return/* @__PURE__ */ m(`span`,{className:`spinner`,children:[/* @__PURE__ */ p(`i`,{}),/* @__PURE__ */ p(`i`,{}),/* @__PURE__ */ p(`i`,{})]})}function $({children:e,error:t,onRetry:n}){let{errorText:r,word:i}=L();return/* @__PURE__ */ m(`div`,{className:`note`,children:[/* @__PURE__ */ p(`span`,{children:t?r(t):e}),n&&t?.reason!==`INSUFFICIENT_SCOPE`?/* @__PURE__ */ p(`button`,{type:`button`,className:`pill`,onClick:n,children:i(`retry`)}):null]})}function ti(e,t){let[n,r,i]=e.split(`-`).map(Number);return!r||!i?String(n||e):new Date(n,r-1,i).toLocaleDateString(t,{day:`numeric`,month:`short`,year:`numeric`})}function ni(){let{api:e}=L();return J(e,`library:playlists`,async()=>{let{playlists:t}=await e.call(`getPlaylists`,{});return t.map(({uri:e,id:t,name:n,tracksTotal:r,image:i})=>({type:`playlist`,uri:e,id:t,name:n,totalTracks:r,image:i}))})}function ri(e,t=50){let{api:n}=L();return J(n,e&&`library:${e}:${t}`,()=>n.call(`getLibrary`,{list:e,limit:t}))}function ii(e,t){let{api:n,toast:r,errorText:i}=L(),a=J(n,e,()=>t(void 0)),[o,s]=u(null),c=o&&o.of===a.data?o:null,l=c?c.next:a.data?.next??null;return{first:a,items:c?[...a.data?.items||[],...c.items]:a.data?.items||[],hasMore:l!==null,loadMore:()=>{if(l===null||c?.busy||a.loading)return;let e=a.data,n=c?.items||[];s({of:e,items:n,next:l,busy:!0}),t(l).then(t=>s({of:e,items:[...n,...t.items],next:t.next,busy:!1}),t=>{r(i(t)),s({of:e,items:n,next:null,busy:!1})})}}}function ai(){let{word:e,open:t,playItem:n,player:r}=L(),i=Y(),a=ni(),o=ri(`recent`),s=ri(`topArtists`,20),c=ri(`topTracks`,20),l=ri(`albums`,20),u=ri(`shows`,20),d=(/* @__PURE__ */ new Date()).getHours(),f=d>=5&&d<12?`goodMorning`:d>=12&&d<18?`goodAfternoon`:`goodEvening`,h=[o,s,c,l].some(e=>e.error?.reason===`INSUFFICIENT_SCOPE`),g=[a,o,s].find(e=>e.error&&e.error.reason!==`INSUFFICIENT_SCOPE`),_=[o,s,c,l,u].some(e=>e.loading&&!e.data);return/* @__PURE__ */ m(`div`,{className:`page home`,children:[/* @__PURE__ */ p(`h1`,{children:e(f)}),/* @__PURE__ */ m(`div`,{className:`shortcuts`,children:[/* @__PURE__ */ m(`div`,{className:`shortcut`,role:`button`,tabIndex:0,onClick:()=>t({type:`liked`}),onKeyDown:e=>e.key===`Enter`&&t({type:`liked`}),children:[/* @__PURE__ */ p(nn,{}),/* @__PURE__ */ p(`span`,{className:`name`,children:e(`likedSongs`)})]}),a.data?.slice(0,7).map(a=>{let o=()=>t({type:`content`,uri:a.uri,item:a}),s=i(a);return/* @__PURE__ */ m(`div`,{className:`shortcut${s?` current`:``}`,role:`button`,tabIndex:0,title:a.name,onClick:o,onKeyDown:e=>e.key===`Enter`&&e.target===e.currentTarget&&o(),children:[/* @__PURE__ */ p(G,{image:a.image}),/* @__PURE__ */ p(`span`,{className:`name`,children:a.name}),s?null:/* @__PURE__ */ p(V,{accent:!0,playing:!1,label:`${e(`play`)}: ${a.name}`,onClick:()=>n(a)}),s?/* @__PURE__ */ p(`span`,{className:`now${r.values.playing?` playing`:``}`}):null]},a.uri)})]}),h?/* @__PURE__ */ p($,{children:e(`needsAccess`)}):null,g?/* @__PURE__ */ p($,{error:g.error,onRetry:g.reload}):null,/* @__PURE__ */ p(Z,{title:e(`recent`),items:o.data?.items}),/* @__PURE__ */ p(Z,{title:e(`topArtists`),items:s.data?.items}),/* @__PURE__ */ p(Z,{title:e(`topTracks`),items:c.data?.items,list:!0}),/* @__PURE__ */ p(Z,{title:e(`yourAlbums`),items:l.data?.items}),/* @__PURE__ */ p(Z,{title:e(`yourPlaylists`),items:a.data?.slice(0,20)}),/* @__PURE__ */ p(Z,{title:e(`yourShows`),items:u.data?.items}),_?/* @__PURE__ */ p(Q,{}):null]})}var oi=[{value:`all`,word:`all`},{value:`track`,word:`songs`},{value:`artist`,word:`artists`},{value:`album`,word:`albums`},{value:`playlist`,word:`playlists`},{value:`show`,word:`podcasts`},{value:`episode`,word:`episodes`}],si=10;function ci(e){try{let t=JSON.parse(localStorage.getItem(e)||`[]`);return Array.isArray(t)?t.filter(e=>typeof e==`string`):[]}catch{return[]}}function li(e,t){try{localStorage.setItem(e,JSON.stringify(t))}catch{}}function ui({value:e,onChange:t,onFocus:n,autoFocus:r}){let{word:i}=L();return/* @__PURE__ */ m(`label`,{className:`search-field`,children:[/* @__PURE__ */ p(R,{name:`search`}),/* @__PURE__ */ p(`input`,{type:`text`,value:e,placeholder:i(`searchHint`),"aria-label":i(`search`),autoFocus:r,spellCheck:!1,onFocus:n,onChange:e=>t(e.currentTarget.value)}),e?/* @__PURE__ */ p(B,{icon:`close`,label:i(`clear`),onClick:()=>t(``)}):null]})}function di({query:e,onQuery:t}){let{api:n,word:r}=L(),[a,o]=u(`all`),s=tr(e.trim(),400),c=s.length>1,l=`iob-spotify.${n.instance}.search`,[d,h]=u(()=>ci(l)),{first:g,items:_,hasMore:v,loadMore:y}=ii(c?`search:${a}:${s}`:null,async e=>{let t=a===`all`,{items:r}=await n.call(`search`,{query:s,type:t?`track,artist,album,playlist,show,episode`:a,limit:si,offset:e||0}),i=Number(e||0)+si;return{items:r,next:!t&&r.length===si&&i<1e3?i:null}}),b=i(()=>{let e=[s,...ci(l).filter(e=>e.toLowerCase()!==s.toLowerCase())];li(l,e.slice(0,10)),h(e.slice(0,10))},[s,l]);if(!c)return/* @__PURE__ */ p(`div`,{className:`page search`,children:d.length?/* @__PURE__ */ m(f,{children:[/* @__PURE__ */ m(`div`,{className:`heading`,children:[/* @__PURE__ */ p(`h2`,{children:r(`recentSearches`)}),/* @__PURE__ */ p(`button`,{type:`button`,className:`text-button`,onClick:()=>{li(l,[]),h([])},children:r(`clear`)})]}),/* @__PURE__ */ p(`div`,{className:`chips wrap`,children:d.map(e=>/* @__PURE__ */ p(`button`,{type:`button`,onClick:()=>t(e),children:e},e))})]}):/* @__PURE__ */ m(`div`,{className:`empty`,children:[/* @__PURE__ */ p(R,{name:`search`}),/* @__PURE__ */ p(`span`,{children:r(`searchHint`)})]})});let x=e=>_.filter(t=>t.type===e),S=x(`track`),C=s.toLowerCase(),ee=_.find(e=>e.type===`artist`&&e.name.toLowerCase()===C)||_[0],w=a===`track`||a===`episode`;return/* @__PURE__ */ m(`div`,{className:`page search`,children:[/* @__PURE__ */ p(dr,{value:a,options:oi.map(e=>({value:e.value,label:r(e.word)})),onChange:o}),g.error?/* @__PURE__ */ p($,{error:g.error,onRetry:g.reload}):null,g.loading&&!_.length?/* @__PURE__ */ p(Q,{}):null,!g.loading&&!g.error&&!_.length?/* @__PURE__ */ p($,{children:r(`nothingFound`)}):null,/* @__PURE__ */ m(`div`,{onClickCapture:b,children:[a===`all`&&_.length?/* @__PURE__ */ m(f,{children:[/* @__PURE__ */ m(`div`,{className:`top`,children:[/* @__PURE__ */ m(`section`,{className:`top-result`,children:[/* @__PURE__ */ p(`h2`,{children:r(`topResult`)}),/* @__PURE__ */ p(ur,{item:ee})]}),S.length?/* @__PURE__ */ m(`section`,{children:[/* @__PURE__ */ p(`h2`,{children:r(`songs`)}),S.slice(0,4).map(e=>/* @__PURE__ */ p(X,{item:e,from:{}},e.uri))]}):null]}),/* @__PURE__ */ p(Z,{title:r(`artists`),items:x(`artist`)}),/* @__PURE__ */ p(Z,{title:r(`albums`),items:x(`album`)}),/* @__PURE__ */ p(Z,{title:r(`playlists`),items:x(`playlist`)}),/* @__PURE__ */ p(Z,{title:r(`podcasts`),items:x(`show`)}),/* @__PURE__ */ p(Z,{title:r(`episodes`),items:x(`episode`)})]}):null,a!==`all`&&w?_.map((e,t)=>/* @__PURE__ */ p(X,{item:e,from:{},showAlbum:!0},`${t}.${e.uri}`)):null,a!==`all`&&!w?/* @__PURE__ */ p(`div`,{className:`grid`,children:_.map((e,t)=>/* @__PURE__ */ p(ur,{item:e},`${t}.${e.uri}`))}):null]}),v?/* @__PURE__ */ p(ei,{onVisible:y}):null]})}function ea({narrow:e}){let{api:t,word:n}=L(),[r,i]=u(`playlists`),[a,o]=u(``),s=ni(),{first:c,items:l,hasMore:d,loadMore:h}=ii(r===`playlists`?null:`library:${r}:50`,e=>t.call(`getLibrary`,{list:r,limit:50,offset:e})),g=r===`playlists`?s.data||[]:l,_=e?``:a.trim().toLowerCase(),v=_?g.filter(e=>`${e.name} ${e.artists?.join(` `)||``}`.toLowerCase().includes(_)):g,y=r===`playlists`?s:c;return/* @__PURE__ */ m(`div`,{className:`library`,children:[e?null:/* @__PURE__ */ m(f,{children:[/* @__PURE__ */ p(dr,{value:r,options:[{value:`playlists`,label:n(`playlists`)},{value:`albums`,label:n(`albums`)},{value:`artists`,label:n(`artists`)},{value:`shows`,label:n(`podcasts`)}],onChange:i}),/* @__PURE__ */ m(`label`,{className:`filter`,children:[/* @__PURE__ */ p(R,{name:`search`}),/* @__PURE__ */ p(`input`,{type:`text`,value:a,placeholder:n(`searchLibrary`),"aria-label":n(`searchLibrary`),spellCheck:!1,onChange:e=>o(e.currentTarget.value)})]})]}),/* @__PURE__ */ m(`div`,{className:`list`,children:[r===`playlists`&&!_?/* @__PURE__ */ p(lr,{liked:!0}):null,v.map(e=>/* @__PURE__ */ p(lr,{item:e},e.uri)),y.error?/* @__PURE__ */ p($,{error:y.error,onRetry:y.reload}):null,y.loading&&!g.length?/* @__PURE__ */ p(Q,{}):null,!y.loading&&!y.error&&!v.length?/* @__PURE__ */ p($,{children:n(`nothingFound`)}):null,r!==`playlists`&&d?/* @__PURE__ */ p(ei,{onVisible:h}):null]})]})}function ta(e,t){let{word:n,lang:r}=L();if(!e)return``;let i=t??e.totalTracks;return[e.owner||e.artists?.join(`, `)||e.publisher,e.type===`album`&&e.releaseDate?ti(e.releaseDate.slice(0,4),r):``,i&&e.type!==`artist`?n(e.type===`show`?`count_episodes`:`count_songs`,i):``].filter(Boolean).join(` • `)}function na({album:e}){let{word:t}=L();return/* @__PURE__ */ m(`div`,{className:`row head`,children:[/* @__PURE__ */ p(`span`,{className:`number`,children:`#`}),/* @__PURE__ */ p(`span`,{className:`texts`,children:t(`title`)}),e?/* @__PURE__ */ p(`span`,{className:`album`,children:t(`type_album`)}):null,/* @__PURE__ */ p(`span`,{className:`length`,children:t(`duration`)})]})}function ra(){let{api:e,word:t,play:n,player:r,togglePlay:i}=L(),{first:a,items:o,hasMore:s,loadMore:c}=ii(`library:tracks:50`,t=>e.call(`getLibrary`,{list:`tracks`,limit:50,offset:t})),l=r.values.contextType===`collection`,u=a.data?.total;return/* @__PURE__ */ m(`div`,{className:`page content`,style:{"--page-color":`#4a37a8`},children:[/* @__PURE__ */ m(`header`,{children:[/* @__PURE__ */ p(nn,{}),/* @__PURE__ */ m(`div`,{className:`about`,children:[/* @__PURE__ */ p(`span`,{className:`kind`,children:t(`type_playlist`)}),/* @__PURE__ */ p(`h1`,{children:t(`likedSongs`)}),/* @__PURE__ */ p(`span`,{className:`meta`,children:u?t(`count_songs`,u):``})]})]}),o.length?/* @__PURE__ */ m(`div`,{className:`actions`,children:[/* @__PURE__ */ p(V,{accent:!0,playing:l&&r.values.playing,onClick:()=>l?i():void n({uri:o.slice(0,50).map(e=>e.uri)})}),/* @__PURE__ */ p(ia,{})]}):null,a.error?/* @__PURE__ */ p($,{error:a.error,onRetry:a.reload}):null,a.loading&&!o.length?/* @__PURE__ */ p(Q,{}):null,o.length?/* @__PURE__ */ p(na,{album:!0}):null,o.map((e,t)=>/* @__PURE__ */ p(X,{item:e,index:t+1,from:{list:o},showAlbum:!0},`${t}.${e.uri}`)),s?/* @__PURE__ */ p(ei,{onVisible:c}):null]})}function ia(){let{player:e,command:t,word:n,shown:r}=L();if(!r.modes)return null;let{shuffle:i}=e.values;return/* @__PURE__ */ p(B,{icon:`shuffle`,className:`big`,label:n(`shuffle`),active:i,dot:!0,onClick:()=>{e.expect(`shuffle`,!i),t(`player.shuffleBool`,!i)}})}function aa({uri:e,item:t}){let{api:n,word:r,player:i,playItem:a,togglePlay:o,openMenu:s}=L(),c=Y(),{first:l,items:u,hasMore:d,loadMore:h}=ii(`content:${e}`,t=>n.call(`getContent`,{uri:e,offset:t})),g=l.data?.item||t,_=e.split(`:`).at(-2)||`playlist`,v=er(g?.image),y=ta(g,l.data?.total),b=!!g&&c(g),x=l.data?.tracks||[],S=_===`album`&&g?u.map(t=>({...t,album:g.name,albumUri:e,image:g.image})):u,C=_===`show`?{list:S}:{uri:e};return/* @__PURE__ */ m(`div`,{className:`page content ${_}`,style:{"--page-color":v||`#535353`},children:[/* @__PURE__ */ m(`header`,{children:[/* @__PURE__ */ p(G,{image:g?.image,round:_===`artist`,icon:_===`artist`?`artist`:`music`}),/* @__PURE__ */ m(`div`,{className:`about`,children:[/* @__PURE__ */ p(`span`,{className:`kind`,children:r(`type_${_}`)}),/* @__PURE__ */ p(`h1`,{title:g?.name,children:g?.name||` `}),/* @__PURE__ */ p(`span`,{className:`meta`,children:y})]})]}),g?/* @__PURE__ */ m(`div`,{className:`actions`,children:[/* @__PURE__ */ p(V,{accent:!0,playing:b&&i.values.playing,onClick:()=>b?o():a(g)}),/* @__PURE__ */ p(ia,{}),_===`artist`?/* @__PURE__ */ p(oa,{uri:e}):/* @__PURE__ */ p(W,{uri:e,className:`big`}),/* @__PURE__ */ p(B,{icon:`more`,className:`big`,label:r(`more`),onClick:e=>s(g,e)})]}):null,l.error?/* @__PURE__ */ p($,{error:l.error,onRetry:l.reload}):null,l.data?.restricted?/* @__PURE__ */ p($,{children:r(`restrictedPlaylist`)}):null,l.loading&&!l.data?/* @__PURE__ */ p(Q,{}):null,_===`artist`?/* @__PURE__ */ m(f,{children:[x.length?/* @__PURE__ */ p(`h2`,{children:r(`popular`)}):null,x.map((e,t)=>/* @__PURE__ */ p(X,{item:e,index:t+1,from:{list:x},showAlbum:!0},e.uri)),u.length?/* @__PURE__ */ p(`h2`,{children:r(`discography`)}):null,/* @__PURE__ */ p(`div`,{className:`grid`,children:u.map((e,t)=>/* @__PURE__ */ p(ur,{item:e},`${t}.${e.uri}`))})]}):/* @__PURE__ */ m(f,{children:[S.length&&_!==`show`?/* @__PURE__ */ p(na,{album:_===`playlist`}):null,S.map((e,t)=>/* @__PURE__ */ p(X,{item:e,index:_===`show`?void 0:t+1,showCover:_!==`album`,showAlbum:_===`playlist`,from:C},`${t}.${e.uri}`))]}),d?/* @__PURE__ */ p(ei,{onVisible:h}):null]})}function oa({uri:e}){let{api:t,word:n,toggleSaved:r,shown:i}=L();return d(t.subscribe,t.getVersion),o(()=>t.askSaved([e]),[t,e]),i.like?/* @__PURE__ */ p(`button`,{type:`button`,className:`pill outlined`,onClick:()=>r(e),children:n(t.isSaved(e)?`following`:`follow`)}):null}function sa(){let{api:e,word:t,player:n}=L();d(e.subscribe,e.getVersion);let{trackId:r,contextType:i,playlistId:a}=n.values,o=J(e,`queue:${e.queueRound}:${r}`,()=>e.call(`getQueue`,{})),s=i===`playlist`&&a?{uri:`spotify:playlist:${a}`}:{},{data:c}=o;return/* @__PURE__ */ m(`div`,{className:`page queue`,children:[c?.current?/* @__PURE__ */ m(f,{children:[/* @__PURE__ */ p(`h3`,{children:t(`nowPlaying`)}),/* @__PURE__ */ p(X,{item:c.current,from:s})]}):null,c?.items.length?/* @__PURE__ */ m(f,{children:[/* @__PURE__ */ p(`h3`,{children:t(`nextUp`)}),c.items.map((e,t)=>/* @__PURE__ */ p(X,{item:e,from:s},`${t}.${e.uri}`))]}):null,o.error?/* @__PURE__ */ p($,{error:o.error,onRetry:o.reload}):null,o.loading&&!c?/* @__PURE__ */ p(Q,{}):null,!o.loading&&!o.error&&!c?.items.length?/* @__PURE__ */ p($,{children:t(`queueEmpty`)}):null]})}function ca({onChosen:e}){let{api:t,word:n,play:r}=L(),[i,a]=u(``),[o]=u(()=>`devices:${Date.now()}`),{data:s,error:c,loading:l,reload:d}=J(t,o,()=>t.call(`getDevices`,{})),f=async n=>{a(n.id);let i=t.pendingPlay,o=await r({...i,device:n.id});a(``),o&&(t.setPendingPlay(null),e())},h=[...s?.devices||[]].sort((e,t)=>Number(t.isActive)-Number(e.isActive));return/* @__PURE__ */ m(`div`,{className:`page devices`,children:[t.pendingPlay?/* @__PURE__ */ p($,{children:n(`chooseDevice`)}):null,h.map(e=>/* @__PURE__ */ m(`button`,{type:`button`,className:`row device${e.isActive?` current`:``}`,disabled:e.isRestricted||!!i,onClick:()=>void f(e),children:[/* @__PURE__ */ p(R,{name:z(e.type)}),/* @__PURE__ */ m(`span`,{className:`texts`,children:[/* @__PURE__ */ p(`span`,{className:`name`,children:e.name}),/* @__PURE__ */ p(`span`,{className:`second`,children:e.isRestricted?n(`notControllable`):e.type||` `})]}),i===e.id?/* @__PURE__ */ p(Q,{}):null]},e.id)),c?/* @__PURE__ */ p($,{error:c,onRetry:d}):null,l&&!h.length?/* @__PURE__ */ p(Q,{}):null,!l&&!c&&!h.length?/* @__PURE__ */ p($,{children:n(`noDevices`)}):null,l?null:/* @__PURE__ */ p(`button`,{type:`button`,className:`pill outlined`,onClick:d,children:n(`refresh`)}),/* @__PURE__ */ p(en,{})]})}function la(e){return e.target instanceof Element&&!!e.target.closest(`button, input, .link, .progress`)}function ua(e){let{open:t}=L(),n=l(!1);return e?{onPointerDown:e=>{n.current=la(e)},onClick:e=>{!n.current&&!la(e)&&t({type:`home`})}}:{}}function da({library:e}){let{open:t,shown:n,word:r}=L();return/* @__PURE__ */ m(f,{children:[e&&n.browse?/* @__PURE__ */ p(B,{icon:`library`,className:`library-button`,label:r(`library`),onClick:()=>t({type:`home`})}):null,n.browse?/* @__PURE__ */ p(B,{icon:`queue`,className:`queue-button`,label:r(`queue`),onClick:()=>t({type:`queue`})}):null]})}function eo({inApp:e}){let{player:t,open:n,shown:r}=L(),{image:i,uri:a}=t.values,o=r.browse&&!e,s=ua(o);return/* @__PURE__ */ m(`div`,{className:`player bar${o?` tap`:``}`,...s,children:[/* @__PURE__ */ m(`div`,{className:`left`,children:[/* @__PURE__ */ p(G,{image:i,onClick:r.browse&&e?()=>n({type:`now`}):void 0}),/* @__PURE__ */ p(on,{}),/* @__PURE__ */ p(W,{uri:a})]}),/* @__PURE__ */ m(`div`,{className:`middle`,children:[/* @__PURE__ */ p(H,{}),/* @__PURE__ */ p(U,{})]}),/* @__PURE__ */ m(`div`,{className:`right`,children:[/* @__PURE__ */ p(da,{library:!e}),/* @__PURE__ */ p(tn,{}),/* @__PURE__ */ p(en,{})]}),/* @__PURE__ */ p(dt,{})]})}function to({tile:e}){let{player:t,shown:n}=L(),{image:r,uri:i}=t.values,a=ua(n.browse);return/* @__PURE__ */ m(`div`,{className:`player ${e?`tile`:`card`}${n.browse?` tap`:``}`,...a,children:[/* @__PURE__ */ p(`div`,{className:`art`,children:/* @__PURE__ */ p(G,{image:r})}),/* @__PURE__ */ m(`div`,{className:`side`,children:[/* @__PURE__ */ m(`div`,{className:`title-row`,children:[/* @__PURE__ */ p(on,{}),/* @__PURE__ */ p(W,{uri:i})]}),/* @__PURE__ */ p(U,{}),/* @__PURE__ */ p(H,{}),/* @__PURE__ */ m(`div`,{className:`extra`,children:[/* @__PURE__ */ p(tn,{named:!0}),/* @__PURE__ */ p(en,{}),/* @__PURE__ */ p(da,{library:!0})]})]})]})}function no({onDown:e}){let{player:t,word:n,open:r,openCurrent:i,openMenu:a,api:o,toast:s,errorText:c}=L(),{image:l,uri:u,contextName:d,contextType:h,title:g}=t.values,_=h===`collection`?n(`likedSongs`):d;return/* @__PURE__ */ m(`div`,{className:`player now-playing`,children:[/* @__PURE__ */ m(`div`,{className:`top-row`,children:[e?/* @__PURE__ */ p(B,{icon:`down`,label:n(`home`),onClick:e}):/* @__PURE__ */ p(`span`,{className:`spacer`}),/* @__PURE__ */ p(`div`,{className:`from`,children:_?/* @__PURE__ */ m(f,{children:[/* @__PURE__ */ p(`span`,{children:n(`playingFrom`)}),/* @__PURE__ */ p(rn,{title:_,children:_})]}):null}),u?/* @__PURE__ */ p(B,{icon:`more`,label:n(`more`),onClick:e=>{let{clientX:n,clientY:r}=e;o.call(`getQueue`,{}).then(({current:e})=>a(e||{type:`track`,uri:u,id:t.values.trackId,name:g},{clientX:n,clientY:r}),e=>s(c(e)))}}):/* @__PURE__ */ p(`span`,{className:`spacer`})]}),/* @__PURE__ */ p(`div`,{className:`art`,children:/* @__PURE__ */ p(G,{image:l,onClick:u&&e?()=>i(`album`):void 0})}),/* @__PURE__ */ m(`div`,{className:`title-row`,children:[/* @__PURE__ */ p(on,{}),/* @__PURE__ */ p(W,{uri:u,className:`big`})]}),/* @__PURE__ */ p(U,{}),/* @__PURE__ */ p(H,{}),/* @__PURE__ */ m(`div`,{className:`extra`,children:[/* @__PURE__ */ p(tn,{named:!0}),/* @__PURE__ */ p(en,{}),/* @__PURE__ */ p(B,{icon:`queue`,label:n(`queue`),onClick:()=>r({type:`queue`})})]})]})}function ro({onOpen:e}){let{player:t,togglePlay:n}=L(),{image:r,uri:i,title:a,artist:o,deviceName:s,playing:c}=t.values;return i?/* @__PURE__ */ m(`div`,{className:`player mini`,role:`button`,tabIndex:0,onClick:e,onKeyDown:t=>t.key===`Enter`&&t.target===t.currentTarget&&e(),children:[/* @__PURE__ */ p(G,{image:r}),/* @__PURE__ */ m(`div`,{className:`track-info`,children:[/* @__PURE__ */ p(rn,{className:`track-title`,children:o?`${a} • ${o}`:a}),/* @__PURE__ */ p(`span`,{className:`track-device`,children:s})]}),/* @__PURE__ */ p(W,{uri:i}),/* @__PURE__ */ p(V,{playing:c,onClick:n}),/* @__PURE__ */ p(dt,{})]}):null}function io(){let{player:e,word:t}=L(),{image:n,artistImage:r,artist:i,uri:a,contextType:o}=e.values;return/* @__PURE__ */ m(`div`,{className:`now-panel`,children:[/* @__PURE__ */ p(G,{image:n}),/* @__PURE__ */ m(`div`,{className:`title-row`,children:[/* @__PURE__ */ p(on,{}),/* @__PURE__ */ p(W,{uri:a})]}),r&&i?/* @__PURE__ */ m(`div`,{className:`artist-box`,children:[/* @__PURE__ */ p(G,{image:r,icon:`artist`}),/* @__PURE__ */ m(`div`,{className:`below`,children:[/* @__PURE__ */ p(`span`,{className:`second`,children:t(o===`show`||o===`episode`?`type_show`:`type_artist`)}),/* @__PURE__ */ p(`span`,{className:`name`,children:i})]})]}):null]})}var ao=7e3,oo=15e3,so=class{#e=0;#t=0;#n=0;#r=!1;#i=``;#a=/* @__PURE__ */ new Set;get(){let e=this.#e+(this.#r?Date.now()-this.#t:0);return Math.max(0,this.#n>0?Math.min(this.#n,e):e)}update(e){let t=Date.now(),n=`${e.trackId}.${e.progressTs}`;if(this.#i!==n){let r=this.#i?0:Math.min(oo,Math.max(0,t-e.progressTs));this.#i=n,this.#e=e.progressMs+(e.playing?r:0)}else this.#e=this.get();this.#t=t,this.#r=e.playing,this.#n=e.durationMs,this.#a.forEach(e=>e())}seek(e){this.#e=e,this.#t=Date.now(),this.#a.forEach(e=>e())}subscribe(e){return this.#a.add(e),()=>this.#a.delete(e)}};function co(e,t){let[n,r]=u({}),a=l({}),[d]=u(()=>new so),f=i(e=>{clearTimeout(a.current[e]),r(t=>{let n={...t};return delete n[e],n})},[]),p=l(e);o(()=>{p.current=e},[e]);let m=Object.keys(n).filter(t=>n[t].was!==e[t]);m.length&&r(e=>Object.fromEntries(Object.entries(e).filter(([e])=>!m.includes(e)))),o(()=>{let e=a.current;return()=>Object.values(e).forEach(e=>clearTimeout(e))},[]);let h=i((e,t)=>{let n=p.current[e];clearTimeout(a.current[e]),n===t?f(e):(r(r=>({...r,[e]:{value:t,was:n}})),a.current[e]=setTimeout(()=>f(e),ao))},[f]),g={...e};n.playing&&(g.playing=!!n.playing.value),n.shuffle&&(g.shuffle=!!n.shuffle.value),n.repeat&&(g.repeat=Number(n.repeat.value)),n.volume&&(g.volume=Number(n.volume.value));let _=JSON.stringify({...g,progressMs:0,progressTs:0}),v=c(()=>JSON.parse(_),[_]),{progressMs:y,progressTs:b}=e;s(()=>d.update({...v,progressMs:y,progressTs:b}),[d,v,y,b]);let x=i(e=>{d.seek(e),t(`player.progressMs`,Math.round(e))},[d,t]);return c(()=>({values:v,clock:d,expect:h,seek:x}),[v,d,h,x])}var lo=50;function uo({request:e,box:t,onClose:n}){let{word:r,open:i,addToQueue:a,toggleSaved:o,shown:s}=L(),{item:c}=e,l=at(s.like?[c.uri]:[]),u=c.type===`track`||c.type===`episode`,d=l(c.uri),f=[];if(u&&f.push({icon:`queue`,text:r(`addToQueue`),run:()=>a(c)}),s.like&&c.type!==`playlist`){let e=c.type===`track`?[`like`,`unlike`]:c.type===`artist`?[`follow`,`unsave`]:[`save`,`unsave`];f.push({icon:d?`added`:`add`,text:r(e[+!!d]),run:()=>o(c.uri)})}s.browse&&(c.artistUris?.slice(0,3).forEach((e,t,n)=>f.push({icon:`artist`,text:n.length>1?c.artists?.[t]||``:r(`goToArtist`),run:()=>i({type:`content`,uri:e})})),c.albumUri&&f.push({icon:`music`,text:r(c.type===`episode`?`goToShow`:`goToAlbum`),run:()=>i({type:`content`,uri:c.albumUri})}));let[,h,g]=c.uri.split(`:`);f.push({icon:`link`,text:r(`openSpotify`),run:()=>window.open(`https://open.spotify.com/${h}/${g}`,`_blank`,`noopener,noreferrer`)});let _=t.width<560,v=f.length*40+8,y=_?void 0:{left:Math.max(4,Math.min(e.x,t.width-264)),top:Math.max(4,Math.min(e.y,t.height-v-4))};return/* @__PURE__ */ p(`div`,{className:`menu-back${_?` sheet`:``}`,onClick:n,onContextMenu:e=>{e.preventDefault(),n()},children:/* @__PURE__ */ m(`div`,{className:`menu`,role:`menu`,style:y,children:[_?/* @__PURE__ */ m(`div`,{className:`menu-title`,children:[/* @__PURE__ */ p(`span`,{className:`name`,children:c.name}),/* @__PURE__ */ p(`span`,{className:`second`,children:c.artists?.join(`, `)})]}):null,f.map(e=>/* @__PURE__ */ m(`button`,{type:`button`,role:`menuitem`,onClick:e.run,children:[/* @__PURE__ */ p(R,{name:e.icon}),/* @__PURE__ */ p(`span`,{children:e.text})]},e.text))]})})}var es=r(function({page:e,query:t,onQuery:n,onChosen:r}){switch(e.type){case`search`:return/* @__PURE__ */ p(di,{query:t,onQuery:n});case`library`:return/* @__PURE__ */ p(ea,{});case`liked`:return/* @__PURE__ */ p(ra,{});case`queue`:return/* @__PURE__ */ p(sa,{});case`devices`:return/* @__PURE__ */ p(ca,{onChosen:r});case`content`:return/* @__PURE__ */ p(aa,{uri:e.uri,item:e.item},e.uri);default:return/* @__PURE__ */ p(ai,{})}}),ts=r(ea),ns=940,rs={type:`home`},is={now:`nowPlaying`,queue:`queue`,devices:`devices`};function as(e){let{api:t,lang:n,shown:r,editMode:a,onCommand:s,onDialog:d,onClose:h,background:g,device:_}=e,v=l(null),y=dn(v),b=y?or(y.width,y.height,e.layout,r.browse):null,x=b&&h&&b!==`app`?`phone`:b,S=x===`app`||x===`phone`,C=!!y&&y.width>=1080,ee=co(e.values,s),{values:w,expect:T}=ee,te=er(g===`cover`?w.image:void 0),E=ot(e.startPage),{push:D,back:ne,page:O}=E,[re,k]=u(`auto`),[ie,ae]=u(``),[A,oe]=u(null),[se,ce]=u(``),le=l(void 0);o(()=>()=>clearTimeout(le.current),[]);let j=i((e,t)=>ar(n,e,t),[n]),M=i(e=>{ce(e),clearTimeout(le.current),le.current=setTimeout(()=>ce(``),4e3)},[]),N=i(e=>{let{reason:t,message:n}=e;switch(t){case`INSUFFICIENT_SCOPE`:return j(`needsAccess`);case`RATE_LIMITED`:return j(`rateLimited`);case`TIMEOUT`:return j(`noAnswer`);case`NOT_AUTHORIZED`:return j(`notConnected`);default:return n?`${j(`failed`)}: ${n}`:j(`failed`)}},[j]),P=i(e=>{if(oe(null),x===`app`&&(e.type===`queue`||e.type===`devices`||e.type===`now`)){let{type:n}=e;k(e=>(e===n||e===`auto`&&n===`now`&&C)&&!t.pendingPlay?null:n)}else S?D(e):d?.(e)},[x,S,C,D,d,t]),{deviceName:ue}=w,F=i(async e=>{let n=e.device||(ue?void 0:_||void 0);try{return await t.call(`play`,n?{...e,device:n}:e),T(`playing`,!0),!0}catch(n){let{reason:r}=n;return!e.device&&(r===`NO_ACTIVE_DEVICE`||r===`DEVICE_NOT_FOUND`)?(t.setPendingPlay(e),P({type:`devices`})):M(N(n)),!1}},[t,ue,_,T,P,M,N]),{playing:de}=w,et=i(()=>{de?(T(`playing`,!1),s(`player.pause`,!0)):F({})},[de,T,s,F]),tt=i((e,t)=>{if(e.type!==`track`&&e.type!==`episode`)F({uri:e.uri});else if(t?.uri)F({uri:t.uri,offset:e.uri});else if(t?.list){let n=Math.max(0,t.list.indexOf(e));F({uri:t.list.slice(n,n+lo).map(e=>e.uri)})}else F(e.albumUri?{uri:e.albumUri,offset:e.uri}:{uri:e.uri})},[F]),nt=i(e=>{let n=!t.isSaved(e);t.setSaved(e,n).then(()=>M(j(n?`saved`:`removed`)),e=>M(N(e)))},[t,M,j,N]),rt=i(e=>{t.call(`addToQueue`,{uri:e.uri}).then(()=>{t.queueChanged(),M(j(`addedToQueue`))},e=>M(N(e)))},[t,M,j,N]),I=i(e=>{t.call(`getQueue`,{}).then(({current:t})=>{let n=e===`artist`&&t?.artistUris?.[0]||t?.albumUri;n&&P({type:`content`,uri:n})},e=>M(N(e)))},[t,P,M,N]),L=i((e,t)=>{let n=v.current;if(!n)return;let r=n.getBoundingClientRect(),i=r.width/n.offsetWidth||1;oe({item:e,x:(t.clientX-r.left)/i,y:(t.clientY-r.top)/i})},[]),at=c(()=>({api:t,player:ee,shown:r,editMode:a,lang:n,word:j,command:s,togglePlay:et,play:F,playItem:tt,open:P,openCurrent:I,toggleSaved:nt,addToQueue:rt,openMenu:L,toast:M,errorText:N}),[t,ee,r,a,n,j,s,et,F,tt,P,I,nt,rt,L,M,N]),st=i(e=>{ae(e),D({type:`search`})},[D]),z=re===`auto`?C?`now`:null:re,V=!!h,ct=i(()=>{V&&!E.canBack?h():ne()},[V,E.canBack,h,ne]),H=i(()=>{x===`app`?k(`auto`):ct()},[x,ct]),lt={"--accent":e.accent||`#1ed760`,"--cover-color":te||`#191414`},ut=[`spotify`,x||``,`on-${g}`,a?`edit`:``,w.connected?``:`offline`],U=null;return x===`bar`?U=/* @__PURE__ */ p(eo,{}):x===`card`||x===`tile`?U=/* @__PURE__ */ p(to,{tile:x===`tile`}):x===`phone`?U=/* @__PURE__ */ p(ss,{page:O,canBack:E.canBack,inDialog:V,query:ie,onQuery:st,onBack:ct,onChosen:H}):x===`app`&&y&&(U=/* @__PURE__ */ m(f,{children:[/* @__PURE__ */ m(`div`,{className:`top-bar`,children:[/* @__PURE__ */ p(`img`,{className:`logo`,src:e.logo,alt:`Spotify`}),/* @__PURE__ */ p(B,{icon:`back`,label:j(`back`),disabled:!E.canBack,onClick:ne}),/* @__PURE__ */ p(B,{icon:`forward`,label:j(`forward`),disabled:!E.canForward,onClick:E.forward}),/* @__PURE__ */ p(`span`,{className:`stretch`}),/* @__PURE__ */ p(B,{icon:`home`,className:`home-button`,label:j(`home`),active:O.type===`home`||O.type===`now`,onClick:()=>D({type:`home`})}),/* @__PURE__ */ p(ui,{value:ie,onChange:st,onFocus:()=>D({type:`search`})}),/* @__PURE__ */ p(`span`,{className:`stretch`})]}),/* @__PURE__ */ m(`div`,{className:`columns`,children:[/* @__PURE__ */ m(`aside`,{className:`panel library-column${y.width<ns?` narrow`:``}`,children:[/* @__PURE__ */ m(`div`,{className:`panel-title`,children:[/* @__PURE__ */ p(R,{name:`library`}),/* @__PURE__ */ p(`span`,{children:j(`library`)})]}),/* @__PURE__ */ p(ts,{narrow:y.width<ns})]}),/* @__PURE__ */ p(`main`,{className:`panel`,children:/* @__PURE__ */ p(es,{page:O.type===`library`&&y.width>=ns?rs:O,query:ie,onQuery:st,onChosen:H})},O.type===`content`?O.uri:O.type),z?/* @__PURE__ */ m(`aside`,{className:`panel side-column`,children:[/* @__PURE__ */ m(`div`,{className:`panel-title`,children:[/* @__PURE__ */ p(`span`,{children:j(is[z])}),/* @__PURE__ */ p(B,{icon:`close`,label:j(`close`),onClick:()=>{t.setPendingPlay(null),k(null)}})]}),z===`now`?/* @__PURE__ */ p(io,{}):null,z===`queue`?/* @__PURE__ */ p(sa,{}):null,z===`devices`?/* @__PURE__ */ p(ca,{onChosen:H}):null]}):null]}),/* @__PURE__ */ p(eo,{inApp:!0})]})),/* @__PURE__ */ p(it.Provider,{value:at,children:/* @__PURE__ */ m(`div`,{ref:v,className:ut.filter(Boolean).join(` `),style:lt,children:[U,A&&y?/* @__PURE__ */ p(uo,{request:A,box:y,onClose:()=>oe(null)}):null,se?/* @__PURE__ */ p(`div`,{className:`toast`,role:`status`,children:se}):null,w.connected?null:/* @__PURE__ */ p(`div`,{className:`offline-hint`,children:j(`notConnected`)})]})})}var os={library:`library`,queue:`queue`,devices:`devices`};function ss({page:e,canBack:t,inDialog:n,query:r,onQuery:i,onBack:a,onChosen:o}){let{word:s,open:c,shown:l}=L();if(e.type===`now`)return/* @__PURE__ */ p(no,{onDown:l.browse?()=>t?a():c({type:`home`}):void 0});let u=e.type===`queue`||e.type===`devices`,d=os[e.type];return/* @__PURE__ */ m(f,{children:[(d||e.type===`content`||e.type===`liked`)&&(t||!n)?/* @__PURE__ */ m(`div`,{className:`top-row`,children:[t?/* @__PURE__ */ p(B,{icon:u?`down`:`back`,label:s(`back`),onClick:a}):null,/* @__PURE__ */ p(`span`,{className:`page-title`,children:d?s(d):``})]}):null,e.type===`search`?/* @__PURE__ */ p(`div`,{className:`search-row`,children:/* @__PURE__ */ p(ui,{value:r,onChange:i})}):null,/* @__PURE__ */ p(`main`,{children:/* @__PURE__ */ p(es,{page:e,query:r,onQuery:i,onChosen:o})},e.type===`content`?e.uri:e.type),u?null:/* @__PURE__ */ p(ro,{onOpen:()=>c({type:`now`})}),l.browse&&!u?/* @__PURE__ */ p(`nav`,{children:[{type:`home`,icon:`home`},{type:`search`,icon:`search`},{type:`library`,icon:`library`}].map(t=>/* @__PURE__ */ m(`button`,{type:`button`,className:e.type===t.type?`selected`:``,onClick:()=>c({type:t.type}),children:[/* @__PURE__ */ p(R,{name:t.icon}),/* @__PURE__ */ p(`span`,{children:s(t.type)})]},t.type))}):null]})}var cs=`
:host { display: block; }
.mount { width: 100%; height: 100%; }
* { box-sizing: border-box; }
button, input { font: inherit; color: inherit; }
button { background: none; border: 0; padding: 0; cursor: pointer; }
button:disabled { cursor: default; }
h1, h2, h3 { margin: 0; line-height: 1.2; }

.spotify {
    --text: #fff;
    --text-2: #b3b3b3;
    --rail: rgba(255, 255, 255, 0.28);
    --hover: rgba(255, 255, 255, 0.1);
    --play-bg: #fff;
    --play-fg: #000;
    --accent-text: var(--accent);
    --radius: 8px;
    --pad: 12px;
    position: relative;
    width: 100%;
    height: 100%;
    overflow: hidden;
    container: app / size;
    border-radius: var(--iob-border-radius, 8px);
    background: #121212;
    color: var(--text);
    font-family: "Helvetica Neue", Helvetica, Arial, "Noto Sans", sans-serif;
    font-size: 14px;
    line-height: 1.4;
    text-align: left;
    -webkit-font-smoothing: antialiased;
    user-select: none;
    -webkit-user-select: none;
}
.spotify.on-cover {
    background: linear-gradient(160deg, var(--cover-color), color-mix(in srgb, var(--cover-color) 45%, #121212));
}
.spotify.on-cover.phone { background: #121212; }
.spotify.on-transparent {
    --text: var(--iob-text, #fff);
    --text-2: var(--iob-text-secondary, #b3b3b3);
    --rail: color-mix(in srgb, var(--text) 28%, transparent);
    --hover: color-mix(in srgb, var(--text) 9%, transparent);
    --play-bg: var(--text);
    --play-fg: var(--iob-paper, #000);
    background: none;
    border-radius: 0;
}
.mount[data-theme="light"] .on-transparent { --accent-text: color-mix(in srgb, var(--accent) 62%, #000); }
.spotify.app { padding: 0; }
.spotify.edit { pointer-events: none; }

.icon { display: block; width: 1em; height: 1em; flex: none; }
.link, .tap { cursor: pointer; }
.tap .progress { cursor: default; }
.link:hover { text-decoration: underline; }
:focus-visible { outline: 2px solid var(--text); outline-offset: 2px; }
input:focus-visible { outline-offset: 4px; }

/* ---- buttons ---- */
.icon-button {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex: none;
    min-width: 32px;
    height: 32px;
    padding: 0 6px;
    font-size: 20px;
    color: var(--text-2);
    border-radius: 16px;
    transition: color 0.15s, transform 0.1s;
}
.icon-button:hover:not(:disabled) { color: var(--text); }
.icon-button:active:not(:disabled) { transform: scale(0.94); }
.icon-button:disabled { opacity: 0.35; }
.icon-button.active { color: var(--accent-text); }
.icon-button.active:hover { filter: brightness(1.15); color: var(--accent-text); }
.icon-button.dot::after {
    content: "";
    position: absolute;
    bottom: 1px;
    left: 50%;
    width: 4px;
    height: 4px;
    margin-left: -2px;
    border-radius: 50%;
    background: currentColor;
}
.icon-button.big { font-size: 28px; height: 40px; min-width: 40px; }
.icon-button.like { font-size: 19px; }
.icon-button.like.big { font-size: 28px; }
.device-button { max-width: 100%; min-width: 0; gap: 6px; flex: 0 1 auto; }
.device-button span { font-size: 12px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

.play-button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex: none;
    width: var(--play, 34px);
    height: var(--play, 34px);
    font-size: calc(var(--play, 34px) * 0.56);
    border-radius: 50%;
    background: var(--play-bg);
    color: var(--play-fg);
    transition: transform 0.1s;
}
.play-button:hover { transform: scale(1.05); }
.play-button:active { transform: scale(0.96); }
.play-button.accent { background: var(--accent); color: #000; }

.pill {
    padding: 6px 16px;
    border-radius: 500px;
    background: var(--text);
    color: #000;
    font-weight: 700;
    font-size: 13px;
}
.pill.outlined { background: none; color: var(--text); border: 1px solid #7c7c7c; }
.pill.outlined:hover { border-color: var(--text); }
.text-button { color: var(--text-2); font-weight: 700; font-size: 13px; }
.text-button:hover { color: var(--text); text-decoration: underline; }

/* ---- sliders ---- */
input[type="range"] {
    -webkit-appearance: none;
    appearance: none;
    flex: 1 1 auto;
    min-width: 0;
    width: 100%;
    height: 16px;
    margin: 0;
    background: none;
    cursor: pointer;
    --color: var(--text);
}
input[type="range"]:disabled { cursor: default; opacity: 0.45; }
input[type="range"]:hover:not(:disabled), input[type="range"]:active:not(:disabled) { --color: var(--accent); }
input[type="range"]::-webkit-slider-runnable-track {
    height: 4px;
    border-radius: 2px;
    background: linear-gradient(to right, var(--color) var(--fill), var(--rail) var(--fill));
}
input[type="range"]::-moz-range-track { height: 4px; border-radius: 2px; background: var(--rail); }
input[type="range"]::-moz-range-progress { height: 4px; border-radius: 2px; background: var(--color); }
input[type="range"]::-webkit-slider-thumb {
    -webkit-appearance: none;
    width: 12px;
    height: 12px;
    margin-top: -4px;
    border-radius: 50%;
    background: var(--text);
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);
    opacity: 0;
}
input[type="range"]::-moz-range-thumb { width: 12px; height: 12px; border: 0; border-radius: 50%; background: var(--text); opacity: 0; }
input[type="range"]:hover:not(:disabled)::-webkit-slider-thumb,
input[type="range"]:focus-visible::-webkit-slider-thumb { opacity: 1; }
input[type="range"]:hover:not(:disabled)::-moz-range-thumb,
input[type="range"]:focus-visible::-moz-range-thumb { opacity: 1; }
@media (hover: none) {
    input[type="range"]:not(:disabled)::-webkit-slider-thumb { opacity: 1; }
    input[type="range"]:not(:disabled)::-moz-range-thumb { opacity: 1; }
}

.progress { display: flex; align-items: center; gap: 8px; width: 100%; }
.time { flex: none; min-width: 34px; font-size: 11px; color: var(--text-2); font-variant-numeric: tabular-nums; }
.time:first-child { text-align: right; }
.progress-line { position: absolute; left: 0; right: 0; bottom: 0; height: 2px; background: var(--rail); }
.progress-line div { height: 100%; background: var(--text); }
.volume { display: flex; align-items: center; gap: 4px; min-width: 0; }

/* ---- cover, texts ---- */
.cover {
    display: flex;
    align-items: center;
    justify-content: center;
    flex: none;
    overflow: hidden;
    aspect-ratio: 1;
    border-radius: 4px;
    background: #282828;
    color: #7f7f7f;
    container-type: inline-size;
}
.cover.link:hover { text-decoration: none; }
.cover img { display: block; width: 100%; height: 100%; object-fit: contain; }
.cover .icon { width: 45cqw; height: 45cqw; }
.cover.round { border-radius: 50%; }
.cover.round img { object-fit: cover; }
.cover.liked { background: linear-gradient(135deg, #450af5, #c4efd9); color: #fff; }

.marquee { min-width: 0; overflow: hidden; white-space: nowrap; }
.marquee span { display: inline-block; }
.marquee.moving { mask-image: linear-gradient(to right, transparent, #000 6px, #000 calc(100% - 14px), transparent); }
.marquee.moving span { animation: marquee var(--time) ease-in-out infinite alternate; padding: 0 6px; }
.edit .marquee.moving span { animation: none; }
@keyframes marquee {
    0%, 20% { transform: translateX(0); }
    80%, 100% { transform: translateX(var(--shift)); }
}

.track-info { min-width: 0; flex: 1 1 auto; }
.track-title { font-weight: 700; }
.track-artist { font-size: 12px; color: var(--text-2); }
.on-cover .player .track-artist, .on-cover .player .time { color: rgba(255, 255, 255, 0.72); }
.on-cover .player:not(.bar) .icon-button:not(.active), .on-cover.bar .player .icon-button:not(.active) {
    color: rgba(255, 255, 255, 0.78);
}
.on-cover .player .icon-button:not(.active):hover, .on-cover .player .transport .icon-button.skip { color: #fff; }
.title-row { display: flex; align-items: center; gap: 8px; width: 100%; min-width: 0; }

.equalizer { display: inline-flex; align-items: flex-end; gap: 2px; width: 14px; height: 12px; flex: none; }
.equalizer i { flex: 1; height: 30%; background: var(--accent-text); }
.equalizer.playing i { animation: equalizer 0.9s ease-in-out infinite alternate; }
.equalizer i:nth-child(2) { animation-delay: -0.6s; height: 70%; }
.equalizer i:nth-child(3) { animation-delay: -0.3s; height: 45%; }
.equalizer i:nth-child(4) { animation-delay: -0.8s; height: 85%; }
@keyframes equalizer { from { height: 15%; } to { height: 100%; } }

.transport { display: flex; align-items: center; justify-content: center; gap: 8px; }
.transport .skip { font-size: 24px; color: var(--text); }

/* ---- bar ---- */
.player.bar {
    position: relative;
    display: flex;
    align-items: center;
    gap: 16px;
    width: 100%;
    height: 100%;
    padding: 0 12px;
    container: bar / size;
}
.bar .left { display: flex; align-items: center; gap: 12px; flex: 1 1 0; min-width: 0; }
.bar .left .cover { height: min(56px, 100cqh - 16px); }
.bar .left .track-info { flex: 0 1 auto; }
.bar .middle { display: flex; flex-direction: column; align-items: center; flex: 0 1 560px; min-width: 0; gap: 2px; }
.bar .right { display: flex; align-items: center; justify-content: flex-end; flex: 1 1 0; min-width: 0; gap: 2px; }
.bar .volume { flex: 0 1 140px; }
.bar .device-button { flex: none; }
.bar .progress-line { display: none; }
@container bar (max-width: 899px) {
    .bar .middle { flex: 0 1 38cqw; }
    .bar .volume input { width: 70px; }
}
@container bar (max-width: 679px) {
    .bar .middle { flex: none; }
    .bar .progress, .bar .transport .mode { display: none; }
    .bar .progress-line { display: block; }
    .bar .volume input { display: none; }
    .bar .right { flex: none; }
}
@container bar (max-width: 519px) {
    .bar .volume, .bar .queue-button { display: none; }
}
@container bar (max-width: 419px) {
    .bar .transport .skip:first-child, .bar .right .device-button, .bar .left .like { display: none; }
    .bar .middle { margin-left: -8px; }
}
@container bar (max-width: 299px) {
    .bar .right { display: none; }
    .bar .left .cover { display: none; }
}
@container bar (max-height: 63px) {
    .bar .progress { display: none; }
    .bar .progress-line { display: block; }
}

/* ---- card and tile ---- */
.player.card { display: flex; align-items: center; gap: 16px; height: 100%; padding: var(--pad); }
.card .cover { width: min(100cqh - 24px, 42cqw); border-radius: 8px; }
.card .side { display: flex; flex-direction: column; justify-content: center; flex: 1 1 0; min-width: 0; gap: 8px; }
.extra { display: flex; align-items: center; justify-content: space-between; gap: 4px; width: 100%; min-width: 0; }
.extra .device-button { margin-left: -6px; margin-right: auto; }
.extra .volume { flex: 0 1 130px; }
.card, .tile { --play: 40px; }
@container app (min-height: 230px) {
    .card .track-title { font-size: 18px; }
    .card .track-artist { font-size: 14px; }
    .card .side { gap: 12px; }
    .card { --play: 48px; }
}
@container app (min-height: 330px) and (min-width: 560px) {
    .player.card { --pad: 24px; gap: 28px; }
    .card .cover { width: min(100cqh - 48px, 42cqw); }
    .card .track-title { font-size: 26px; }
    .card .track-artist { font-size: 16px; }
    .card .side { gap: 20px; }
    .card { --play: 56px; }
    .card .transport { gap: 16px; }
    .card .transport .icon-button { font-size: 28px; min-width: 44px; height: 44px; }
}
@container app (max-width: 479px) { .card .extra .device-button span { display: none; } }
@container app (max-height: 189px) { .card .extra { display: none; } }
@container app (max-height: 159px) { .card .side { gap: 4px; } }
@container app (max-width: 359px) {
    .card .transport { gap: 0; }
    .card .extra .volume input { display: none; }
    .card .extra .volume { flex: none; }
}
@container app (max-width: 299px) { .card .transport .mode { display: none; } }

.player.tile { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 10px; height: 100%; padding: var(--pad); }
.tile .cover { width: min(100cqw - 24px, 100cqh - 204px); border-radius: 8px; }
.tile .side { display: flex; flex-direction: column; width: 100%; gap: 8px; }
.tile .extra .volume { flex: 0 1 90px; }
@container app (max-height: 329px) {
    .tile .cover { width: min(100cqw - 24px, 100cqh - 164px); }
    .tile .extra { display: none; }
}
@container app (max-height: 259px) {
    .tile .cover { width: min(100cqw - 24px, 100cqh - 138px); }
    .tile .progress { display: none; }
}
@container app (max-height: 189px) {
    .tile .art { display: none; }
}
@container app (max-width: 239px) {
    .tile .transport .mode, .tile .extra .volume input, .tile .extra .device-button span { display: none; }
    .tile .extra .volume { flex: none; }
}

/* ---- the player over the whole height ---- */
.spotify.phone { display: flex; flex-direction: column; }
.top-row { display: flex; align-items: center; flex: none; gap: 4px; height: 48px; padding: 0 8px; }
.top-row .icon-button { font-size: 28px; min-width: 40px; height: 40px; color: var(--text); }
.page-title { font-weight: 700; font-size: 16px; }
.player.now-playing {
    display: flex;
    flex-direction: column;
    flex: 1 1 0;
    min-height: 0;
    gap: clamp(6px, 2.2cqh, 20px);
    padding: 8px 24px clamp(8px, 3cqh, 24px);
    --play: clamp(48px, 9cqh, 64px);
}
.on-cover .now-playing {
    background: linear-gradient(to bottom, var(--cover-color), color-mix(in srgb, var(--cover-color) 35%, #121212) 75%, #121212);
}
.now-playing .top-row { margin: 0 -16px; padding: 0; }
.now-playing .spacer { width: 40px; flex: none; }
.from { flex: 1; min-width: 0; text-align: center; font-size: 11px; line-height: 1.35; }
.from > span { text-transform: uppercase; letter-spacing: 0.06em; opacity: 0.8; }
.from .marquee { font-weight: 700; font-size: 13px; }
.now-playing .art { display: flex; align-items: center; justify-content: center; flex: 1 1 0; min-height: 0; }
.now-playing .cover { width: min(100cqw - 48px, 100cqh - 330px); border-radius: 8px; box-shadow: 0 8px 28px rgba(0, 0, 0, 0.4); }
.now-playing .track-title { font-size: 22px; line-height: 1.25; }
.now-playing .track-artist { font-size: 15px; }
.now-playing .progress { flex-wrap: wrap; justify-content: space-between; row-gap: 0; }
.now-playing .progress input { order: -1; flex: 0 0 100%; }
.now-playing .time:first-child { text-align: left; }
.now-playing .time:last-child { text-align: right; }
.now-playing .transport { justify-content: space-between; gap: 0; }
.now-playing .transport .icon-button { font-size: 26px; height: 44px; min-width: 44px; margin: 0 -8px; }
.now-playing .transport .skip { font-size: 38px; margin: 0; }
@container app (max-height: 539px) {
    .now-playing .cover { width: min(100cqw - 48px, 100cqh - 290px); }
    .now-playing .track-title { font-size: 18px; }
}
@container app (max-width: 279px) {
    .now-playing .extra .volume input { display: none; }
    .now-playing .extra .volume { flex: none; }
    .player.now-playing { padding-left: 16px; padding-right: 16px; }
}

/* ---- phone ---- */
.phone main { flex: 1 1 0; min-height: 0; overflow: hidden auto; container: page / inline-size; }
.search-row { flex: none; padding: 12px 16px 8px; }
.player.mini {
    position: relative;
    display: flex;
    align-items: center;
    gap: 10px;
    flex: none;
    height: 56px;
    margin: 0 8px;
    padding: 0 10px 0 8px;
    border-radius: 6px;
    overflow: hidden;
    cursor: pointer;
    background: #333;
    --play-bg: transparent;
    --play-fg: var(--text);
}
.on-cover .player.mini { background: var(--cover-color); }
.on-transparent .player.mini { background: var(--hover); }
.mini .cover { height: 40px; }
.mini .track-title { font-size: 13px; }
.mini .play-button { font-size: 28px; }
.track-device { display: block; font-size: 12px; color: var(--accent-text); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.on-cover .track-device { color: rgba(255, 255, 255, 0.75); }
.mini .progress-line { left: 8px; right: 8px; }
nav { display: flex; flex: none; height: 56px; }
nav button {
    display: flex;
    flex: 1 1 0;
    min-width: 0;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 3px;
    font-size: 11px;
    color: var(--text-2);
}
nav button span { max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
nav .icon { width: 24px; height: 24px; }
nav .selected { color: var(--text); font-weight: 700; }

/* ---- desktop app ---- */
.spotify.app { display: grid; grid-template: 56px minmax(0, 1fr) 76px / minmax(0, 1fr); background: #000; border-radius: var(--iob-border-radius, 8px); }
.spotify.app.on-transparent {
    --text: #fff;
    --text-2: #b3b3b3;
    --rail: rgba(255, 255, 255, 0.28);
    --hover: rgba(255, 255, 255, 0.1);
    --play-bg: #fff;
    --play-fg: #000;
    --accent-text: var(--accent);
}
.top-bar { display: flex; align-items: center; gap: 8px; padding: 0 12px; }
.top-bar .logo { width: 32px; height: 32px; margin-right: 8px; }
.top-bar .icon-button { font-size: 28px; min-width: 32px; padding: 0; }
.top-bar .home-button { width: 44px; height: 44px; border-radius: 50%; background: #1f1f1f; color: var(--text-2); font-size: 24px; }
.top-bar .home-button.active { color: var(--text); }
.stretch { flex: 1 1 0; }
.search-field {
    display: flex;
    align-items: center;
    gap: 10px;
    height: 44px;
    padding: 0 6px 0 14px;
    border-radius: 500px;
    background: #1f1f1f;
    color: var(--text-2);
    border: 2px solid transparent;
    cursor: text;
}
.top-bar .search-field { flex: 0 1 440px; min-width: 0; }
.phone .search-field { border-radius: 6px; background: #fff; color: #121212; }
.phone .search-field input::placeholder { color: #535353; }
.phone .search-field .icon-button { color: #121212; }
.search-field:hover { background-color: #2a2a2a; }
.phone .search-field:hover { background: #fff; }
.search-field:focus-within { border-color: var(--text); }
.search-field > .icon { font-size: 24px; }
input[type="text"] { flex: 1 1 auto; min-width: 0; width: 100%; background: none; border: 0; outline: 0; user-select: text; -webkit-user-select: text; }
input[type="text"]::placeholder { color: var(--text-2); opacity: 1; }
.search-field input { font-size: 15px; }
.spotify.app .search-field input { color: var(--text); }

.columns { display: flex; gap: 8px; min-height: 0; padding: 0 8px; }
.panel { min-width: 0; border-radius: var(--radius); background: #121212; overflow: hidden auto; }
.columns main { flex: 1 1 0; container: page / inline-size; }
.library-column { flex: 0 0 290px; display: flex; flex-direction: column; overflow: hidden; }
.library-column.narrow { flex-basis: 72px; }
.library-column.narrow .panel-title { justify-content: center; }
.library-column.narrow .panel-title span, .library-column.narrow .texts, .library-column.narrow .row > .equalizer { display: none; }
.library-column.narrow .row { justify-content: center; }
.library-column.narrow .note span { display: none; }
.side-column { flex: 0 0 300px; container: page / inline-size; }
.panel-title { display: flex; align-items: center; gap: 10px; flex: none; min-height: 52px; padding: 8px 16px; font-weight: 700; font-size: 16px; }
.panel-title .icon { font-size: 24px; }
.side-column .panel-title { justify-content: space-between; position: sticky; top: 0; z-index: 1; background: #121212; }
.library-column .library { display: flex; flex-direction: column; min-height: 0; flex: 1 1 0; }
.library-column .list { flex: 1 1 0; min-height: 0; overflow: hidden auto; }
.side-column .page { padding: 0 8px 16px; }
.side-column .page h3:first-child { margin-top: 4px; }
.now-panel { display: flex; flex-direction: column; gap: 16px; padding: 0 16px 16px; }
.now-panel > .cover { width: 100%; border-radius: 8px; }
.now-panel .track-title { font-size: 22px; line-height: 1.3; }
.now-panel .track-artist { font-size: 15px; }
.artist-box { border-radius: 8px; overflow: hidden; background: #1f1f1f; }
.artist-box .cover { width: 100%; border-radius: 8px 8px 0 0; }
.artist-box .cover img { object-fit: cover; }
.artist-box .below { display: flex; flex-direction: column; padding: 12px 16px 16px; }
.artist-box .name { font-weight: 700; font-size: 16px; }

.panel, .phone main, .list, .cards { scrollbar-width: thin; scrollbar-color: rgba(255, 255, 255, 0.3) transparent; }

/* ---- pages ---- */
.page { padding: 16px; }
.phone .page { padding-bottom: 24px; }
.page h1 { font-size: 26px; margin-bottom: 14px; }
.page h2 { font-size: 20px; margin: 22px 0 10px; }
.page h3 { font-size: 15px; margin: 16px 8px 6px; }
.home h1 { font-size: 26px; }
.spotify.app .home { background: linear-gradient(to bottom, color-mix(in srgb, var(--cover-color) 60%, #121212), #121212 260px); min-height: 100%; }
.heading { display: flex; align-items: baseline; justify-content: space-between; gap: 12px; }

.shortcuts { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
@container page (min-width: 720px) { .shortcuts { grid-template-columns: repeat(4, minmax(0, 1fr)); } }
.shortcut {
    display: flex;
    align-items: center;
    gap: 10px;
    height: 52px;
    padding-right: 10px;
    border-radius: 4px;
    overflow: hidden;
    background: var(--hover);
    cursor: pointer;
}
.shortcut:hover { background: color-mix(in srgb, var(--text) 20%, transparent); }
.shortcut .cover { height: 100%; border-radius: 4px 0 0 4px; }
.shortcut .name { flex: 1 1 0; min-width: 0; font-weight: 700; font-size: 13px; line-height: 1.25; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.shortcut.current .name { color: var(--accent-text); }
.shortcut .play-button { display: none; --play: 32px; }
@media (hover: hover) { .shortcut:hover .play-button, .shortcut .play-button:focus-visible { display: inline-flex; } }
.now { width: 8px; height: 8px; border-radius: 50%; background: var(--accent-text); flex: none; }

.cards { display: flex; gap: 4px; margin: 0 -8px; overflow: auto hidden; }
.cards .item-card { flex: 0 0 156px; }
.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 4px; margin: 0 -8px; }
.item-card { min-width: 0; padding: 8px; border-radius: 6px; cursor: pointer; }
.item-card:hover { background: var(--hover); }
.item-card .cover { width: 100%; border-radius: 6px; }
.item-card .cover.round { border-radius: 50%; }
.item-card .below { display: flex; align-items: center; gap: 6px; margin-top: 8px; min-height: 40px; }
.item-card .play-button { --play: 34px; display: none; }
.item-card.current .play-button { display: inline-flex; }
@media (hover: hover) { .item-card:hover .play-button, .item-card .play-button:focus-visible { display: inline-flex; } }

.texts { display: flex; flex-direction: column; flex: 1 1 0; min-width: 0; }
.name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.second { display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 13px; color: var(--text-2); }
.second .equalizer { margin-right: 6px; }
.current .name { color: var(--accent-text); }
.explicit {
    display: inline-block;
    min-width: 15px;
    margin-right: 5px;
    padding: 0 3px;
    font-size: 10px;
    line-height: 15px;
    text-align: center;
    border-radius: 2px;
    background: var(--text-2);
    color: #121212;
}

.row {
    display: flex;
    align-items: center;
    gap: 12px;
    width: 100%;
    min-height: 56px;
    padding: 4px 8px;
    border-radius: 6px;
    text-align: left;
    cursor: pointer;
}
.row:hover { background: var(--hover); }
.row .cover { width: 40px; }
.library .row .cover { width: 48px; }
.library .row { min-height: 60px; }
.row.head { min-height: 32px; margin: 8px 0; font-size: 13px; color: var(--text-2); border-bottom: 1px solid var(--hover); border-radius: 0; cursor: default; }
.row.head:hover { background: none; }
.row.head .texts { display: block; }
.row.head .length { padding-right: 44px; min-width: 88px; }
.number { flex: 0 0 24px; display: flex; justify-content: center; color: var(--text-2); font-variant-numeric: tabular-nums; }
.number .icon { display: none; font-size: 18px; color: var(--text); }
@media (hover: hover) {
    .row.track:hover .number .icon { display: block; }
    .row.track:hover .number > span { display: none; }
}
.current .digits { color: var(--accent-text); }
.row .album { flex: 0 0 32%; min-width: 0; font-size: 13px; color: var(--text-2); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.row .length { flex: none; min-width: 40px; text-align: right; font-size: 13px; color: var(--text-2); font-variant-numeric: tabular-nums; }
.row .menu-button { margin-left: -8px; }
@container page (max-width: 639px) { .row .album { display: none; } }
@container page (max-width: 439px) {
    .row .length, .row.head { display: none; }
    .row .like:not(.active) { display: none; }
}
@media (hover: hover) {
    .row.track .like:not(.active):not(:focus-visible), .row.track .menu-button:not(:focus-visible) { opacity: 0; }
    .row.track:hover .like, .row.track:hover .menu-button { opacity: 1; }
}

.chips { display: flex; gap: 8px; overflow: auto hidden; scrollbar-width: none; padding: 2px 0 8px; }
.chips::-webkit-scrollbar { display: none; }
.chips.wrap { flex-wrap: wrap; }
.chips button { flex: none; height: 32px; padding: 0 12px; border-radius: 16px; background: var(--hover); font-size: 13px; }
.chips button:hover { background: color-mix(in srgb, var(--text) 18%, transparent); }
.chips .selected, .chips .selected:hover { background: var(--text); color: #000; }
.on-transparent:not(.app) .chips .selected { color: var(--iob-paper, #000); }
.library { padding: 0 8px 8px; }
main > .library { padding-top: 12px; }
.library .chips { padding: 2px 8px 8px; }
.filter { display: flex; align-items: center; gap: 8px; height: 32px; margin: 0 8px 8px; padding: 0 10px; border-radius: 4px; background: var(--hover); color: var(--text-2); font-size: 13px; }
.filter input { color: var(--text); }
.filter .icon { font-size: 18px; }

.top { display: grid; grid-template-columns: minmax(0, 1fr); gap: 0 16px; }
@container page (min-width: 640px) { .top { grid-template-columns: minmax(0, 2fr) minmax(0, 3fr); } }
.top-result .item-card { padding: 16px; background: #181818; }
.on-transparent:not(.app) .top-result .item-card { background: var(--hover); }
.top-result .item-card:hover { background: #282828; }
.top-result .cover { width: 96px; }
.top-result .name { font-size: 24px; font-weight: 700; }
.top-result .play-button { display: inline-flex; --play: 44px; }

.content { padding-top: 0; }
.content header {
    display: flex;
    align-items: flex-end;
    gap: 20px;
    margin: 0 -16px;
    padding: 24px 16px 20px;
    background: linear-gradient(to bottom, color-mix(in srgb, var(--page-color) 88%, transparent), color-mix(in srgb, var(--page-color) 42%, transparent));
}
.content header .cover { width: clamp(96px, 24cqw, 192px); box-shadow: 0 4px 40px rgba(0, 0, 0, 0.45); border-radius: 6px; }
.content header .cover.round { border-radius: 50%; }
.about { min-width: 0; display: flex; flex-direction: column; gap: 6px; }
.about h1 { margin: 0; font-size: clamp(22px, 6.4cqw, 56px); font-weight: 900; line-height: 1.08; letter-spacing: -0.02em; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; padding-bottom: 0.08em; }
.kind { font-size: 13px; }
.meta { font-size: 13px; color: rgba(255, 255, 255, 0.8); }
.on-transparent:not(.app) .meta { color: var(--text-2); }
.actions {
    display: flex;
    align-items: center;
    gap: 12px;
    margin: 0 -16px;
    padding: 16px;
    --play: 52px;
    background: linear-gradient(to bottom, color-mix(in srgb, var(--page-color) 40%, transparent), transparent);
}
@container page (max-width: 439px) {
    .content header { flex-direction: column; align-items: center; text-align: center; padding-top: 12px; }
    .content header .cover { width: min(52cqw, 220px); }
    .about { align-items: center; max-width: 100%; }
    .number { display: none; }
}

.row.device { font-size: 14px; }
.row.device > .icon { font-size: 24px; margin: 0 4px; }
.row.device.current > .icon { color: var(--accent-text); }
.row.device:disabled { opacity: 0.55; }
.devices .pill { margin: 12px 8px; }
.devices .volume { padding: 0 8px; }

.empty { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 64px 16px; color: var(--text-2); font-size: 16px; text-align: center; }
.empty .icon { font-size: 48px; }
.note { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; margin: 12px 8px; color: var(--text-2); }
.load-more { min-height: 40px; }
.spinner { display: flex; justify-content: center; gap: 6px; padding: 16px; }
.row .spinner { padding: 0 8px; }
.spinner i { width: 8px; height: 8px; border-radius: 50%; background: var(--text-2); animation: spinner 1s ease-in-out infinite; }
.spinner i:nth-child(2) { animation-delay: 0.15s; }
.spinner i:nth-child(3) { animation-delay: 0.3s; }
@keyframes spinner { 0%, 70%, 100% { opacity: 0.25; transform: scale(0.8); } 35% { opacity: 1; transform: scale(1); } }

/* ---- above everything ---- */
.menu-back { position: absolute; inset: 0; z-index: 5; }
.menu-back.sheet { display: flex; align-items: flex-end; background: rgba(0, 0, 0, 0.6); }
.menu {
    --text: #fff;
    --text-2: #b3b3b3;
    position: absolute;
    width: 260px;
    max-height: calc(100% - 8px);
    overflow: hidden auto;
    padding: 4px;
    border-radius: 6px;
    background: #282828;
    color: #fff;
    box-shadow: 0 16px 24px rgba(0, 0, 0, 0.4), 0 6px 8px rgba(0, 0, 0, 0.3);
}
.sheet .menu { position: static; width: 100%; padding: 8px 8px 12px; border-radius: 12px 12px 0 0; }
.menu-title { display: flex; flex-direction: column; padding: 8px 12px 10px; font-weight: 700; }
.menu-title .second { font-weight: 400; }
.menu button { display: flex; align-items: center; gap: 12px; width: 100%; height: 40px; padding: 0 12px; border-radius: 3px; text-align: left; }
.menu button:hover { background: rgba(255, 255, 255, 0.1); }
.menu button span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.menu .icon { font-size: 20px; color: #b3b3b3; }
.toast {
    position: absolute;
    left: 50%;
    bottom: min(88px, 20%);
    z-index: 6;
    max-width: calc(100% - 24px);
    padding: 10px 18px;
    transform: translateX(-50%);
    border-radius: 8px;
    background: #fff;
    color: #121212;
    font-size: 13px;
    text-align: center;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
    pointer-events: none;
}
.toast, .menu { animation: appear 0.12s ease-out; }
@keyframes appear { from { opacity: 0; } }
.offline-hint {
    position: absolute;
    right: 8px;
    top: 4px;
    z-index: 4;
    padding: 1px 8px;
    border-radius: 10px;
    background: #e91429;
    color: #fff;
    font-size: 11px;
    pointer-events: none;
}
.offline .player { opacity: 0.6; }

@media (prefers-reduced-motion: reduce) {
    .marquee.moving span, .equalizer.playing i, .toast, .menu { animation: none; }
    .marquee.moving span { display: block; overflow: hidden; text-overflow: ellipsis; }
}
`,ls=[`now`,`home`,`search`,`library`,`liked`,`queue`],us=import.meta.url,ds=new URL(`../spotify-premium.png`,us).href;function ec(t){let n=document.createElement(`style`);n.textContent=cs;let r=document.createElement(`div`);return r.className=`mount`,t.append(n,r),{root:e(r),mount:r}}(function(e,t){let n=e;customElements.get(n)||customElements.define(n,t)})(`iob-spotify-player`,class extends M{#e;#t;#n=null;#r=null;constructor(){super();let{root:e,mount:t}=ec(this.attachShadow({mode:`open`}));this.#e=e,this.#t=t}getStateIds(e){let t=rt(e.instance);return tt.map(e=>`${t}.${e}`)}#i=(e,t)=>{this.setState(`${rt(this.settings.instance)}.${e}`,t)};#a=e=>void this.#o(e);async#o(e){if(!this.socket||this.#r||this.editMode)return;let t=document.createElement(`div`);t.style.width=`100%`,t.style.height=`100%`;let{root:n}=ec(t.attachShadow({mode:`open`}));this.#r={root:n,element:t,page:e},this.render();let r=e.type===`queue`||e.type===`devices`,i=e.type===`queue`||e.type===`devices`?ar(this.systemLang,e.type):`Spotify`;try{await this.openDialog({element:t,title:i,width:r?420:1100,height:r?560:720})}finally{this.#r=null,this.#n?.setPendingPlay(null),n.unmount()}}#s=()=>{this.#r?.element.dispatchEvent(new CustomEvent(`iob-dialog-close`,{bubbles:!0,composed:!0}))};#c(e){let t=t=>this.states[`${e}.${t}`]||null,n=e=>{let n=t(e)?.val;return n==null?``:String(n)},r=e=>Number(t(e)?.val)||0,i=n(`player.trackId`),a=n(`player.type`),o=a===`show`||a===`episode`,s=n(`player.album`),c=n(`player.artistName`),l=a===`playlist`?n(`player.playlist.name`):a===`artist`?c:a===`album`||a===`show`?s:``,u=t(`info.connection`),d=t(`player.progressMs`);return{ready:!!u,connected:!u||!!u.val,playing:!!t(`player.isPlaying`)?.val,trackId:i,uri:i?`spotify:${o?`episode`:`track`}:${i}`:``,title:n(`player.trackName`),artist:c,album:s,image:n(`player.albumImageUrl`),artistImage:n(`player.artistImageUrl`),contextType:a,contextName:l,playlistId:a===`playlist`?n(`player.playlist.id`):``,progressMs:Number(d?.val)||0,progressTs:d?.ts||0,durationMs:r(`player.durationMs`),shuffle:!!t(`player.shuffleBool`)?.val,repeat:r(`player.repeatMode`),volume:r(`player.volume`),deviceId:n(`player.device.id`),deviceName:n(`player.device.name`),deviceType:n(`player.device.type`)}}render(){let{settings:e,socket:t}=this;if(!t){this.#e.render(null);return}let r=rt(e.instance);this.#n&&this.#n.instance===r&&this.#n.socket===t||(this.#n=new et(t,r));let i=this.#c(r),a={volume:e.showVolume!==!1,modes:e.showModes!==!1,like:e.showLike!==!1,device:e.showDevice!==!1,browse:e.browse!==!1},o=nt.includes(e.layout)?e.layout:`auto`,s=e.background===`dark`||e.background===`transparent`?e.background:`cover`,c=ls.find(t=>t===e.startPage)||`now`,l={api:this.#n,values:i,lang:this.systemLang,accent:e.accent||void 0,shown:a,device:e.device?.trim()||void 0,editMode:this.editMode,logo:ds,onCommand:this.#i};this.#t.dataset.theme=this.theme.type,this.#e.render(/* @__PURE__ */ n(as,{...l,key:`${r}.${c}`,layout:o,background:s,startPage:{type:a.browse?c:`now`},onDialog:this.#a})),this.#r?.root.render(/* @__PURE__ */ p(as,{...l,layout:`auto`,background:s===`transparent`?`dark`:s,startPage:this.#r.page,onClose:this.#s}))}});