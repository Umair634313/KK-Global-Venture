import React,{useState,useEffect,useRef} from 'react';
import htm from 'htm';
import {useLocation,useNavigate} from 'react-router-dom';
import {sb,D,X,P,S,ind,cl,sh} from './lib.js';
import Admin from './Admin.js';
const html=htm.bind(React.createElement);
const T=(t,d)=>({t,d});
const ART={
construction:'<path d="M18 92V22h8v70zM8 22h74v7H8zM60 55h12v10H60z"/><path d="M66 29v26" stroke="currentColor" stroke-width="2.5"/><rect x="42" y="68" width="46" height="24" rx="2"/><path fill="var(--card)" d="M50 74h8v8h-8zM68 74h8v8h-8z"/>',
oil:'<path d="M50 14L26 92h9l15-60 15 60h9zM36 50h28v5H36zM30 72h40v5H30z"/><circle cx="50" cy="12" r="5"/><path d="M8 92h84v4H8z"/>',
health:'<path d="M38 14h24v24h24v24H62v24H38V62H14V38h24z"/>',
food:'<path d="M28 60C14 58 12 36 28 32c2-14 18-20 28-12 6-6 20-4 24 8 14 4 12 26-2 28v16H28z"/><rect x="28" y="80" width="52" height="10" rx="3"/>',
factory:'<path d="M8 92V48l24 16V48l24 16V48l24 16V16h12v76z"/><path fill="var(--card)" d="M16 76h8v10h-8zM36 76h8v10h-8zM56 76h8v10h-8z"/>',
truck:'<path d="M6 30h52v40H6zM58 42h20l14 16v12H58z"/><circle cx="26" cy="76" r="9" stroke="var(--card)" stroke-width="3"/><circle cx="72" cy="76" r="9" stroke="var(--card)" stroke-width="3"/>',
building:'<path d="M22 92V12h42v80zM64 40h16v52H64z"/><path fill="var(--card)" d="M30 22h8v8h-8zM46 22h8v8h-8zM30 40h8v8h-8zM46 40h8v8h-8zM30 58h8v8h-8zM46 58h8v8h-8z"/>',
boxes:'<path d="M12 92V62h32v30zM48 92V62h32v30zM30 58V28h32v30z"/>'};
const Bgl=({b})=>!b||!b.mode||b.mode==='default'?null:html`<div class="bgl" style=${b.mode==='color'?{background:b.color}:{}}>${b.mode==='image'&&b.image&&html`<img src=${b.image} alt=""/>`}${b.mode==='video'&&b.video&&html`<video src=${b.video} autoplay muted loop playsinline preload="auto"></video>`}${b.mode!=='color'&&html`<div class="ov" style=${{opacity:(b.overlay==null?55:b.overlay)/100}}></div>`}</div>`;
const safe=u=>/^https:\/\//.test(u||'')?u:null;
function Count({to,suffix}){const[n,setN]=useState(0);const r=useRef();
useEffect(()=>{const o=new IntersectionObserver(([e])=>{if(!e.isIntersecting)return;o.disconnect();const s=performance.now();const f=t=>{const p=Math.min((t-s)/1800,1);setN(Math.round(to*(1-Math.pow(1-p,3))));if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)});o.observe(r.current);return()=>o.disconnect()},[to]);
return html`<b ref=${r}>${n.toLocaleString()}${suffix}</b>`}
const Stats=()=>html`<div class="stats hasbg"><${Bgl} b=${D.backgrounds.stats}/><div class="wrap g">${D.stats.map((s,i)=>html`<div key=${i}><${Count} to=${s.value} suffix=${s.suffix}/><span>${s.label}</span></div>`)}</div></div>`;
const Head=({k,title,sub,tag})=>{const p=k?P[k]:{tag,title,sub};return html`<div class="phead hasbg"><${Bgl} b=${D.backgrounds.pageHeader}/><div class="wrap"><span class="tag">${p.tag}</span><h1>${p.title}</h1>${p.sub&&html`<p>${p.sub}</p>`}</div></div>`};
const Pic=({s,big})=>html`<div class=${'pic'+(big?' big':'')}>${s.img?html`<img src=${s.img} alt=${s.title}/>`:html`<svg viewBox="0 0 100 100" fill="currentColor" dangerouslySetInnerHTML=${{__html:ART[s.art]||ART.boxes}}/>`}</div>`;
const Logos=()=>html`<div class="cm"><div>${[...cl,...cl].map((c,i)=>html`<div class="lg" key=${i} title=${c.name}><img src=${c.img} alt=${c.name}/></div>`)}</div></div>`;
const Sec=({k,tag,title,sub,children,alt,center})=>html`<section class=${(alt?'alt-bg ':'')+'hasbg'}><${Bgl} b=${D.backgrounds[k]}/><div class="wrap" style=${center?{textAlign:'center'}:{}}><span class="tag">${tag}</span><h2>${title}</h2>${sub&&html`<p class="lead" style=${center?{margin:'0 auto'}:{}}>${sub}</p>`}</div>${children}</section>`;
const W=({children})=>html`<div class="wrap">${children}</div>`;
const Cards=({list})=>html`<div class="grid">${list.map((x,i)=>html`<div class="card hv rv" key=${i} style=${{transitionDelay:i*70+'ms'}}><h3>✔ ${x.t}</h3><p>${x.d}</p></div>`)}</div>`;

function Form({f}){const[st,setSt]=useState('');const[er,setEr]=useState('');
const go=async e=>{e.preventDefault();const form=e.target,fd=new FormData(form);if(fd.get('website'))return;setSt('busy');setEr('');
try{const payload={};for(const[k,v]of fd.entries()){if(k==='website')continue;if(v instanceof File){if(!v.size)continue;if(v.size>5*1024*1024)throw new Error('File is too large (max 5 MB).');if(!sb)continue;const path=Date.now()+'-'+Math.random().toString(36).slice(2,7)+'-'+v.name.replace(/[^\w.-]/g,'_');const{error}=await sb.storage.from('uploads').upload(path,v);if(error)throw error;payload[k]='file:'+path}else payload[k]=v}
if(sb){const{error}=await sb.from('submissions').insert({type:f.subject,payload});if(error)throw error;setSt('saved')}else{window.location.href='mailto:'+S.email+'?subject='+encodeURIComponent(f.subject)+'&body='+encodeURIComponent(Object.entries(payload).map(([k,v])=>k+': '+v).join('\n'));setSt('mail')}
form.reset()}catch(x){setSt('');setEr(x.message||'Something went wrong. Please try again.')}};
return html`<div class="card"><h3>${f.title}</h3><p style=${{marginBottom:18}}>${f.sub}</p>
<form onSubmit=${go}>${f.fields.map((x,i)=>html`<label key=${i} class=${x.type==='textarea'?'full':''}>${x.label}
${x.type==='select'?html`<select name=${x.label} required>${x.options.map(o=>html`<option key=${o}>${o}</option>`)}</select>`:x.type==='textarea'?html`<textarea name=${x.label} rows="4" required></textarea>`:x.type==='file'?html`<input name=${x.label} type="file" accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"/>`:html`<input name=${x.label} type=${x.type} required/>`}</label>`)}
<input name="website" tabindex="-1" autocomplete="off" aria-hidden="true" style=${{position:'absolute',left:'-9999px'}}/>
<label class="full ck"><input type="checkbox" required/> ${X.consent}</label>
<button class="btn full" disabled=${st==='busy'} style=${{justifyContent:'center'}}>${st==='busy'?X.sending:f.btn}</button></form>
${(st==='saved'||st==='mail')&&html`<div class="ok">${X.received}</div>`}${er&&html`<div class="ok" style=${{background:'#e11d4822',color:'#fb7185'}}>${er}</div>`}</div>`}

function Jobs({limit}){const[q,setQ]=useState('');const[co,setCo]=useState('');const[ii,setIi]=useState('');
const list=D.jobs.filter(j=>(!q||(j.title+j.desc).toLowerCase().includes(q.toLowerCase()))&&(!co||j.country===co)&&(!ii||j.industry===ii)).slice(0,limit||99);
const u=k=>[...new Set(D.jobs.map(j=>j[k]))];
return html`<div>${!limit&&html`<div class="filters"><input placeholder=${X.search} value=${q} onInput=${e=>setQ(e.target.value)}/><select value=${co} onChange=${e=>setCo(e.target.value)}><option value="">${X.allCountries}</option>${u('country').map(c=>html`<option key=${c}>${c}</option>`)}</select><select value=${ii} onChange=${e=>setIi(e.target.value)}><option value="">${X.allIndustries}</option>${u('industry').map(c=>html`<option key=${c}>${c}</option>`)}</select></div>`}
${list.map((j,i)=>html`<div class="card hv job rv" key=${i}><div><h3>${j.title}</h3><div class="meta"><span>📍 ${j.country}</span><span>${j.industry}</span><span>💰 ${j.salary}</span><span>${j.type}</span><span>${j.posted}</span></div><p style=${{marginTop:10}}>${j.desc}</p></div><a class="btn sm" href="/candidates">${X.applyBtn}</a></div>`)}
${!list.length&&html`<p class="lead">${X.noJobs}</p>`}</div>`}

const NewsCard=({n,i})=>html`<a class="card pc rv" href=${'/post-'+i}><div class="ph">${n.img?html`<img src=${n.img} alt=""/>`:'📰'}</div><div><span class="tag">${n.date}</span><h3>${n.title}</h3><p>${n.summary}</p><p style=${{marginTop:10,color:'var(--pt)'}}>${X.readMore}</p></div></a>`;

const Home=()=>{const h=D.hero,[a,b]=h.title.split(h.highlight);return html`<div>
<header class="hero hasbg"><${Bgl} b=${D.backgrounds.hero}/><div class="blob b1"></div><div class="blob b2"></div><div class="wrap"><div><span class="tag">${h.eyebrow}</span><h1>${a}${h.highlight&&html`<em>${h.highlight}</em>`}${b}</h1><p>${h.sub}</p><div class="row"><a class="btn alt" href="/candidates">${h.cta1} →</a><a class="btn ghost" href="/hire">${h.cta2}</a></div></div>
<div class="fl">${h.chips.map((t,i)=>html`<div key=${i} style=${{top:i*80+'px',left:(i%2?120:10)+'px',animationDelay:-i*1.5+'s'}}>${t}</div>`)}</div></div></header>
${sh('marquee')&&html`<div class="mq"><div>${[...ind,...ind,...ind,...ind].map((s,i)=>html`<span key=${i}>◆ ${s.title}</span>`)}</div></div>`}
${sh('stats')&&html`<${Stats}/>`}
${sh('industries')&&html`<${Sec} k="industries" tag=${X.indTag} title=${X.indTitle}><${W}><div class="grid" style=${{marginTop:20}}>${ind.map((s,i)=>html`<a class="card pc rv" key=${i} href=${'/sector-'+i} style=${{transitionDelay:i*60+'ms'}}><${Pic} s=${s}/><div><h3>${s.title}</h3><p>${s.desc}</p></div></a>`)}</div><//><//>`}
${sh('clients')&&html`<${Sec} k="clients" alt=${1} center=${1} tag=${X.clientsTag} title=${X.clientsTitle} sub=${X.clientsSub}><${Logos}/><div class="row" style=${{justifyContent:'center'}}><a class="btn" href="/clients">${X.viewClients}</a></div><//>`}
${sh('jobs')&&html`<${Sec} k="jobs" tag=${X.jobsTag} title=${X.jobsTitle}><${W}><div style=${{marginTop:20}}><${Jobs} limit=${3}/></div><div class="row"><a class="btn" href="/jobs">${X.viewJobs}</a></div><//><//>`}
${sh('process')&&html`<${Sec} k="process" alt=${1} tag=${X.procTag} title=${X.procTitle}><${W}><div class="grid" style=${{marginTop:20}}>${D.process.map((s,i)=>html`<div class="card hv rv" key=${i} style=${{transitionDelay:i*90+'ms'}}><span class="tag">0${i+1}</span><h3>${s.t}</h3><p>${s.d}</p></div>`)}</div><div class="row"><a class="btn" href="/process">${X.seeProcess}</a></div><//><//>`}
${sh('countries')&&html`<${Sec} k="countries" tag=${X.countriesTag} title=${X.countriesTitle}><${W}><div class="chips">${D.countries.map((c,i)=>html`<span key=${i} style=${{fontSize:'1.05rem',padding:'12px 22px'}}>${c}</span>`)}</div><//><//>`}
${sh('testimonials')&&html`<${Sec} k="testimonials" alt=${1} tag=${X.testiTag} title=${X.testiTitle}><${W}><div class="grid" style=${{marginTop:20}}>${D.testimonials.map((x,i)=>html`<div class="card quote hv rv" key=${i}><span class="tag">${x.tag}</span><p style=${{margin:'14px 0'}}>“${x.quote}”</p><small>${x.by}</small></div>`)}</div><//><//>`}
${sh('news')&&D.news.length>0&&html`<${Sec} k="news" tag=${X.newsTag} title=${X.newsTitle}><${W}><div class="grid" style=${{marginTop:20}}>${D.news.slice(0,3).map((n,i)=>html`<${NewsCard} key=${i} n=${n} i=${i}/>`)}</div><//><//>`}
${sh('cta')&&html`<section class="hasbg"><${Bgl} b=${D.backgrounds.cta}/><${W}><div class="cta rv"><h2 style=${{margin:0}}>${X.readyTitle}</h2><p style=${{maxWidth:600,margin:'12px auto 0'}}>${X.readySub}</p><a class="btn" href="/candidates">${h.cta1}</a><a class="btn" href="/hire">${h.cta2}</a></div><${NoticeBox}/><//></section>`}</div>`};
const NoticeBox=()=>sh('notice')&&X.notice?html`<div class="notice">⚠️ ${X.notice}</div>`:null;

const Pages={
home:Home,
about:()=>html`<div><${Head} k="about" title=${D.about.title} sub="Who we are and how we work."/><section><${W}>${D.about.img&&html`<div class="pic big"><img src=${D.about.img} alt=""/></div>`}<p class="lead rv">${D.about.text}</p><div style=${{marginTop:28}}><${Cards} list=${D.about.points}/></div><//></section>
<${Stats}/>
${D.team.length>0&&html`<section><${W}><h2>${X.teamTitle}</h2><div class="grid">${D.team.map((m,i)=>html`<div class="card hv rv" key=${i} style=${{textAlign:'center'}}><div class="av" style=${{margin:'0 auto 12px'}}>${m.img?html`<img src=${m.img} class="av" alt=""/>`:'👤'}</div><h3>${m.name}</h3><p>${m.role}</p></div>`)}</div><//></section>`}
${D.licenses.length>0&&html`<section class="alt-bg"><${W}><h2>${X.licTitle}</h2><div class="grid">${D.licenses.map((l,i)=>html`<div class="card hv rv" key=${i}>${l.img&&html`<img src=${l.img} alt="" style=${{borderRadius:12,marginBottom:12,background:'#fff'}}/>`}<h3>${l.title}</h3><p>${l.number}</p></div>`)}</div><//></section>`}</div>`,
vision:()=>html`<div><${Head} k="vision"/><section><${W}><div class="two">${[['👁️ Our Vision',D.vision],['🧭 Our Mission',D.mission]].map(([h,l])=>html`<div class="card rv" key=${h}><h3>${h}</h3><div style=${{marginTop:16}}>${l.map((x,i)=>html`<p class="item" key=${i}><b>${x.t}: </b>${x.d}</p>`)}</div></div>`)}</div><//></section></div>`,
why:()=>html`<div><${Head} k="why"/><section><${W}><${Cards} list=${D.why}/><//></section></div>`,
gallery:()=>html`<div><${Head} k="gallery"/><section><${W}>${D.gallery.length?html`<div class="gal">${D.gallery.map((g,i)=>html`<figure class="rv" key=${i}><img src=${g.img} alt=${g.caption}/>${g.caption&&html`<figcaption>${g.caption}</figcaption>`}</figure>`)}</div>`:html`<p class="lead">Photos will appear here once added from the admin panel.</p>`}<//></section></div>`,
news:()=>html`<div><${Head} k="news"/><section><${W}><div class="grid">${D.news.map((n,i)=>html`<${NewsCard} key=${i} n=${n} i=${i}/>`)}</div><//></section></div>`,
faq:()=>html`<div><${Head} k="faq"/><section><div class="wrap" style=${{maxWidth:820}}>${D.faq.map((f,i)=>html`<details class="faq rv" key=${i}><summary>${f.q}</summary><p>${f.a}</p></details>`)}<${NoticeBox}/></div></section></div>`,
jobs:()=>html`<div><${Head} k="jobs"/><section><${W}><${Jobs}/><${NoticeBox}/><//></section></div>`,
clients:()=>html`<div><${Head} k="clients"/><section><${W}><div class="lgrid">${cl.map((c,i)=>html`<div class="lg rv" key=${i} title=${c.name} style=${{transitionDelay:i*60+'ms'}}><img src=${c.img} alt=${c.name}/></div>`)}</div><//></section><${Stats}/></div>`,
process:()=>html`<div><${Head} k="process"/><section><div class="wrap" style=${{maxWidth:820}}><div class="tl">${D.process.map((s,i)=>html`<div class="card hv rv" data-n=${i+1} key=${i}><h3>${s.t}</h3><p>${s.d}</p></div>`)}</div></div></section></div>`,
trade:()=>html`<div><${Head} tag=${P.trade.tag} title=${D.trade.title} sub=${D.trade.text}/><section><${W}><${Cards} list=${D.trade.items}/><div class="row"><a class="btn alt" href="/partners">${P.partners.tag}</a></div><//></section></div>`,
hire:()=>html`<div><${Head} k="hire"/><section><${W}><div style=${{maxWidth:820}}><${Form} f=${D.forms.hire}/></div><//></section></div>`,
candidates:()=>html`<div><${Head} k="candidates"/><section><${W}><div class="two"><${Form} f=${D.forms.candidate}/><div class="card hv"><h3>${X.jobsTitle}</h3><div style=${{marginTop:14}}><${Jobs} limit=${3}/></div></div></div><//></section></div>`,
partners:()=>html`<div><${Head} k="partners"/><section><${W}><div style=${{maxWidth:820}}><${Form} f=${D.forms.partner}/></div><//></section></div>`,
contact:()=>html`<div><${Head} k="contact"/><section><${W}><div class="two"><div class="card hv"><h3>${S.name}</h3><p style=${{margin:'14px 0',lineHeight:2}}>✉️ ${S.email}<br/>📞 ${S.phone}<br/>📍 ${S.address}<br/>🕒 ${S.hours}</p><a class="btn" href=${'https://wa.me/'+S.whatsapp} target="_blank" rel="noopener">${X.whatsappBtn}</a></div><${Form} f=${D.forms.contact}/></div><//></section></div>`,
privacy:()=>html`<div><${Head} k="privacy"/><section><div class="wrap body">${D.legal.privacy.split('\n').map((t,i)=>html`<p key=${i}>${t}</p>`)}</div></section></div>`,
terms:()=>html`<div><${Head} k="terms"/><section><div class="wrap body">${D.legal.terms.split('\n').map((t,i)=>html`<p key=${i}>${t}</p>`)}</div></section></div>`,
notfound:()=>html`<div><${Head} tag="404" title="Page not found" sub=${X.nf}/><section><${W}><a class="btn" href="/">${X.back}</a><//></section></div>`};
const Sector=({i})=>{const s=ind[i];return html`<div><${Head} tag=${X.indTag} title=${s.title} sub=${s.desc}/><section><${W}><${Pic} s=${s} big=${1}/><h2>${X.rolesTitle}</h2><div class="chips">${s.roles.map(r=>html`<span key=${r}>${r}</span>`)}</div><div class="row"><a class="btn alt" href="/candidates">${X.applyIn} ${s.title}</a><a class="btn" href="/hire">${X.hireBtn}</a></div><h2 style=${{marginTop:56}}>${X.otherInd}</h2><div class="chips">${ind.map((o,j)=>j!==+i&&html`<a key=${j} href=${'/sector-'+j}>${o.title}</a>`)}</div><//></section></div>`};
const Post=({i})=>{const n=D.news[i];return html`<div><${Head} tag=${X.newsTag} title=${n.title} sub=${n.date}/><section><div class="wrap body">${n.img&&html`<div class="pic big"><img src=${n.img} alt=""/></div>`}${n.body.split('\n').map((t,j)=>html`<p key=${j}>${t}</p>`)}<a class="btn" href="/news" style=${{marginTop:20}}>← ${X.newsTitle}</a></div></section></div>`};


export default function App(){
const loc=useLocation(),go=useNavigate();
const route=decodeURIComponent(loc.pathname).replace(/^\/+|\/+$/g,'')||'home';
const[open,setOpen]=useState(false);const[ver,setVer]=useState(0);
useEffect(()=>{setOpen(false);window.scrollTo(0,0)},[route]);
useEffect(()=>{const f=e=>{const a=e.target.closest&&e.target.closest('a');if(!a||a.target)return;const h=a.getAttribute('href');if(h&&h[0]==='/'&&h[1]!=='/'&&e.button===0&&!(e.metaKey||e.ctrlKey||e.shiftKey)){e.preventDefault();go(h)}};document.addEventListener('click',f);return()=>document.removeEventListener('click',f)},[go]);
useEffect(()=>{const t=D.theme,r=document.documentElement.style;r.setProperty('--p',t.primary);r.setProperty('--c',t.accent);r.setProperty('--bg',t.background);r.setProperty('--card',t.card);r.setProperty('--ink',t.text);if(D.seo.title)document.title=D.seo.title},[ver]);
useEffect(()=>{let m=document.querySelector('meta[name=robots]');if(route==='admin'){if(!m){m=document.createElement('meta');m.name='robots';document.head.appendChild(m)}m.content='noindex'}else if(m)m.remove()},[route]);
useEffect(()=>{const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');o.unobserve(e.target)}}),{threshold:.1});const t=setTimeout(()=>document.querySelectorAll('.rv').forEach(n=>o.observe(n)),30);return()=>{clearTimeout(t);o.disconnect()}},[route,ver]);
const m=re=>{const x=route.match(re);return x?+x[1]:null};
const si=m(/^sector-(\d+)$/),pi=m(/^post-(\d+)$/);
if(route==='admin')return html`<${Admin} onSaved=${()=>setVer(v=>v+1)}/>`;
const content=si!==null&&ind[si]?html`<${Sector} i=${si}/>`:pi!==null&&D.news[pi]?html`<${Post} i=${pi}/>`:html`<${Pages[route]&&route!=='notfound'?Pages[route]:Pages.notfound}/>`;
const kids=it=>it.to==='@industries'?ind.map((s,i)=>({l:s.title,to:'sector-'+i})):(it.kids||[]);
return html`<div>
<div class="fixbg"><${Bgl} b=${D.backgrounds.site}/></div>
<nav><div class="wrap"><a class="logo" href="/">${S.logo&&html`<img src=${S.logo} alt=""/>`}<span>${S.name}</span></a><button class="burger" aria-label="Menu" onClick=${()=>setOpen(!open)}>${open?'✕':'☰'}</button>
<ul class=${'menu'+(open?' open':'')}>${D.nav.map((it,n)=>{const k=kids(it);return html`<li key=${n}>${k.length?html`<span tabindex="0">${it.l}</span><ul class="dd">${k.map((c,j)=>html`<li key=${j}><a href=${'/'+c.to}>${c.l}</a></li>`)}</ul>`:html`<a href=${'/'+it.to} class=${route===it.to?'on':''}>${it.l}</a>`}</li>`})}<li><a class="btn" href=${'/'+X.navCtaTo}>${X.navCta}</a></li></ul></div></nav>
<main class="pg" key=${route+ver}>${content}</main>
<footer class="hasbg"><${Bgl} b=${D.backgrounds.footer}/><div class="wrap"><div class="f"><div>${S.logo&&html`<img src=${S.logo} alt=""/>`}<h4>${S.name}</h4><p>${S.tagline}</p>${D.footer.about&&html`<p>${D.footer.about}</p>`}<p>${S.phone}<br/>${S.email}</p><div>${S.social.filter(s=>safe(s.url)).map((s,i)=>html`<a key=${i} href=${safe(s.url)} target="_blank" rel="noopener" style=${{display:'inline-block',marginRight:14}}>${s.name}</a>`)}</div></div>${D.footer.cols.map((c,i)=>html`<div key=${i}><h4>${c.title}</h4>${c.links.map((l,j)=>html`<a key=${j} href=${'/'+l.to}>${l.l}</a>`)}</div>`)}</div><small>© ${new Date().getFullYear()} ${S.name}. ${D.footer.copyright}</small></div></footer>
<a class="wa" href=${'https://wa.me/'+S.whatsapp+'?text='+encodeURIComponent('Hello, I would like to know more about your services.')} target="_blank" rel="noopener" aria-label="WhatsApp"><svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 00-8.6 15L2 22l5.2-1.4A10 10 0 1012 2zm5.3 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.2-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.4.6c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.4 2.4 1.5.3.1.5.1.6-.1l.8-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.1.1.6-.1 1.2z"/></svg><span>${X.chat}</span></a></div>`}
