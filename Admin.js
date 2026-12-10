import React,{useState,useEffect} from 'react';
import htm from 'htm';
import {sb,D,saveContent,uploadMedia} from './lib.js';
import {DEFAULT} from './defaults.js';
const html=htm.bind(React.createElement);
const LAB={site:'Company info',seo:'Browser title',theme:'Colours',backgrounds:'Backgrounds',show:'Show / hide sections',nav:'Menu',hero:'Home banner',text:'Headings & buttons',pages:'Page titles',stats:'Counters',clients:'Clients',about:'About page',industries:'Industries',jobs:'Job openings',countries:'Countries',process:'Process',vision:'Vision',mission:'Mission',trade:'Trade 2027',why:'Why us',team:'Team',licenses:'Licences',gallery:'Gallery',news:'News',faq:'FAQ',testimonials:'Testimonials',forms:'Forms',footer:'Footer',legal:'Legal pages',enquiries:'📥 Enquiries'};
const HELP={backgrounds:'Choose how each area looks. mode = default (theme look) · color · image · video. “overlay” darkens an image or video so the text stays readable. “site” is the background behind the whole website.',site:'WhatsApp number: country code + number, digits only (e.g. 919876543210). Social links must start with https://',nav:'Set “to” to a page name such as about, jobs, clients, contact. Use @industries to list all industries automatically.',show:'Tick to show a section on the home page, untick to hide it.'};
const IMG={img:'Picture',logo:'Logo emblem',image:'Background image'};
const shrink=(file,max,png)=>new Promise((res,rej)=>{const im=new Image();im.onload=()=>{const k=Math.min(1,max/Math.max(im.width,im.height));const c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);const t=png?'image/png':'image/jpeg';c.toBlob(b=>b?res(new File([b],png?'i.png':'i.jpg',{type:t})):rej(new Error('Could not read image')),t,.85)};im.onerror=()=>rej(new Error('Not a valid image'));im.src=URL.createObjectURL(file)});
function Up({v,on,png,video}){const[busy,setBusy]=useState(false);const[er,setEr]=useState('');
const pick=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;setBusy(true);setEr('');try{if(video){if(f.size>50*1024*1024)throw new Error('Video is over 50 MB. Compress it first (720p or 1080p, no sound).');on(await uploadMedia(f,'video'))}else on(await uploadMedia(await shrink(f,1600,png),'img'))}catch(x){setEr(x.message||String(x))}setBusy(false)};
return html`<div class="up" style=${{display:'grid',gap:8}}>${v&&(video?html`<video src=${v} muted controls style=${{maxHeight:140,borderRadius:8}}></video>`:html`<img src=${v} alt=""/>`)}<input type="file" accept=${video?'video/mp4,video/webm':'image/*'} onChange=${pick} disabled=${busy}/>${busy&&html`<small>Uploading…</small>`}${er&&html`<small style=${{color:'#fb7185'}}>${er}</small>`}${v&&html`<button class="x" onClick=${()=>on('')}>Remove</button>`}</div>`}
function Ed({v,on,label}){
if(Array.isArray(v))return html`<div class="sub"><div class="k">${label}</div>${v.map((it,i)=>html`<div class="sub" key=${i}><${Ed} v=${it} on=${x=>on(v.map((y,j)=>j===i?x:y))}/><button class="x" onClick=${()=>on(v.filter((_,j)=>j!==i))}>Remove this</button></div>`)}
<button class="btn sm" onClick=${()=>{const l=v[v.length-1];on([...v,l&&typeof l==='object'?Object.fromEntries(Object.keys(l).map(k=>[k,Array.isArray(l[k])?[]:typeof l[k]==='number'?0:typeof l[k]==='boolean'?true:''])):''])}}>+ Add new</button></div>`;
if(v&&typeof v==='object')return html`${Object.keys(v).map(k=>html`<${Ed} key=${k} label=${k} v=${v[k]} on=${x=>on({...v,[k]:x})}/>`)}`;
if(label==='video'&&typeof v==='string')return html`<label>Background video (MP4 or WebM, max 50 MB)<${Up} v=${v} on=${on} video=${1}/></label>`;
if(IMG[label]&&typeof v==='string')return html`<label>${IMG[label]}<${Up} v=${v} on=${on} png=${label==='logo'}/></label>`;
if(label==='mode')return html`<label>Background type<select value=${v} onChange=${e=>on(e.target.value)}><option value="default">Default (theme look)</option><option value="color">Solid colour</option><option value="image">Image</option><option value="video">Video</option></select></label>`;
if(label==='overlay'&&typeof v==='number')return html`<label>Dark overlay on image/video: ${v}%<input type="range" min="0" max="90" value=${v} onInput=${e=>on(+e.target.value)}/></label>`;
if(typeof v==='boolean')return html`<label class="ck"><input type="checkbox" checked=${v} onChange=${e=>on(e.target.checked)}/> ${label}</label>`;
if(typeof v==='string'&&/^#[0-9a-f]{6}$/i.test(v))return html`<label class="col"><input type="color" value=${v} onInput=${e=>on(e.target.value)}/> ${label} (${v})</label>`;
return html`<label>${label}${typeof v==='string'&&(v.length>70||v.includes('\n'))?html`<textarea rows="5" value=${v} onInput=${e=>on(e.target.value)}/>`:html`<input type=${typeof v==='number'?'number':'text'} value=${v} onInput=${e=>on(typeof v==='number'?+e.target.value:e.target.value)}/>`}</label>`}

function Enq(){const[rows,setRows]=useState(null);
const load=async()=>{const{data,error}=await sb.from('submissions').select('*').order('created_at',{ascending:false});setRows(error?[]:data)};useEffect(()=>{load()},[]);
const del=async id=>{if(!confirm('Delete this enquiry?'))return;await sb.from('submissions').delete().eq('id',id);load()};
const openF=async p=>{const{data}=await sb.storage.from('uploads').createSignedUrl(p,300);if(data)window.open(data.signedUrl,'_blank')};
const csv=()=>{const keys=[...new Set(rows.flatMap(r=>Object.keys(r.payload||{})))];const q=s=>'"'+String(s==null?'':s).replace(/"/g,'""')+'"';const L=[['Type','Date',...keys].map(q).join(',')];rows.forEach(r=>L.push([r.type,new Date(r.created_at).toLocaleString(),...keys.map(k=>(r.payload||{})[k])].map(q).join(',')));const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([L.join('\n')],{type:'text/csv'}));a.download='enquiries.csv';a.click()};
if(!rows)return html`<p>Loading…</p>`;
return html`<div><p class="lead">${rows.length} enquir${rows.length===1?'y':'ies'} received (applications, partner requests, manpower requests and messages).</p>${rows.length>0&&html`<button class="btn sm ghost" onClick=${csv}>Download all as CSV</button>`}
${rows.map(r=>html`<div class="sub" key=${r.id} style=${{marginTop:12}}><div class="k">${r.type} · ${new Date(r.created_at).toLocaleString()}</div>${Object.entries(r.payload||{}).map(([k,v])=>html`<div key=${k}><small style=${{color:'var(--mute)'}}>${k}</small><br/>${String(v).startsWith('file:')?html`<button class="btn sm" onClick=${()=>openF(String(v).slice(5))}>Open file</button>`:v}</div>`)}<button class="x" onClick=${()=>del(r.id)}>Delete</button></div>`)}</div>`}

function Login(){const[em,setEm]=useState('');const[pw,setPw]=useState('');const[er,setEr]=useState('');const[b,setB]=useState(false);
const go=async e=>{e.preventDefault();setB(true);setEr('');const{error}=await sb.auth.signInWithPassword({email:em,password:pw});if(error)setEr('Login failed. Check your email and password.');setB(false)};
return html`<div class="login"><h2>Admin login</h2><form onSubmit=${go} style=${{gridTemplateColumns:'1fr'}}><label>Email<input type="email" value=${em} onInput=${e=>setEm(e.target.value)} required/></label><label>Password<input type="password" value=${pw} onInput=${e=>setPw(e.target.value)} required/></label><button class="btn" disabled=${b} style=${{justifyContent:'center'}}>Sign in</button>${er&&html`<div class="ok" style=${{background:'#e11d4822',color:'#fb7185'}}>${er}</div>`}</form><p style=${{marginTop:20}}><a href="/" style=${{color:'var(--pt)'}}>← Back to website</a></p></div>`}

function Dash({onSaved}){const[d,setD]=useState(D);const keys=[...Object.keys(DEFAULT),'enquiries'];const[tab,setTab]=useState('site');const[msg,setMsg]=useState('');
const save=async()=>{setMsg('Saving…');try{await saveContent(d);onSaved();setMsg('Saved ✔ Your live website is updated.')}catch(e){setMsg('Could not save: '+(e.message||e))}};
return html`<div class="adm"><span class="tag">Admin</span><h2>Website admin</h2><p class="lead">Change any text, picture, colour, background, menu item or section, then press Save.</p>
<div class="tabs">${keys.map(k=>html`<button key=${k} class=${tab===k?'on':''} onClick=${()=>setTab(k)}>${LAB[k]||k}</button>`)}</div>
${HELP[tab]&&html`<p class="lead" style=${{fontSize:'.95rem',marginBottom:16}}>${HELP[tab]}</p>`}
${tab==='enquiries'?html`<${Enq}/>`:html`<${Ed} key=${tab} label=${LAB[tab]||tab} v=${d[tab]} on=${x=>setD({...d,[tab]:x})}/>`}
<div class="bar"><span>${msg||'Changes go live when you press Save.'}</span><span><a class="btn sm ghost" href="/" style=${{marginRight:8}}>← View site</a><button class="btn sm ghost" style=${{marginRight:8}} onClick=${()=>sb.auth.signOut()}>Sign out</button><button class="btn sm alt" onClick=${save}>Save changes</button></span></div></div>`}

export default function Admin({onSaved}){const[sess,setSess]=useState(undefined);
useEffect(()=>{if(!sb)return;sb.auth.getSession().then(({data})=>setSess(data.session));const{data:l}=sb.auth.onAuthStateChange((_,s)=>setSess(s));return()=>l.subscription.unsubscribe()},[]);
if(!sb)return html`<div class="login"><h2>Setup needed</h2><p class="lead">The database is not connected yet. Follow README.md (steps 1–4) and add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.</p></div>`;
if(sess===undefined)return html`<div class="login">Loading…</div>`;
return sess?html`<${Dash} onSaved=${onSaved}/>`:html`<${Login}/>`}
