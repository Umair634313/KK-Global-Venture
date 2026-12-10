import {createClient} from '@supabase/supabase-js';
import {DEFAULT} from './defaults.js';
const url=import.meta.env.VITE_SUPABASE_URL,key=import.meta.env.VITE_SUPABASE_ANON_KEY;
export const sb=url&&key?createClient(url,key):null;
const mg=(a,b)=>Array.isArray(a)||typeof a!=='object'||!a?(b===undefined?a:b):{...a,...Object.fromEntries(Object.keys(b||{}).map(k=>[k,mg(a[k],b[k])]))};
export let D,X,P,S,ind,cl;
export const sh=k=>D.show[k]!==false;
export function setContent(saved){D=mg(DEFAULT,saved||{});X=D.text;P=D.pages;S=D.site;ind=D.industries;cl=D.clients}
setContent({});
export async function loadContent(){if(!sb)return;try{const{data}=await sb.from('site_content').select('data').eq('id',1).maybeSingle();if(data&&data.data)setContent(data.data)}catch(e){console.warn('Could not load content',e)}}
export async function saveContent(d){const{error}=await sb.from('site_content').upsert({id:1,data:d,updated_at:new Date().toISOString()});if(error)throw error;setContent(d)}
export async function uploadMedia(file,folder){const ext=((file.name||'x.bin').split('.').pop()||'bin').toLowerCase().replace(/[^a-z0-9]/g,'');const path=folder+'/'+Date.now()+'-'+Math.random().toString(36).slice(2,8)+'.'+ext;const{error}=await sb.storage.from('media').upload(path,file,{cacheControl:'31536000',contentType:file.type||undefined});if(error)throw error;return sb.storage.from('media').getPublicUrl(path).data.publicUrl}
