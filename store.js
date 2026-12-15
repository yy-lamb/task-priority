'use strict';
const fs=require('node:fs'),path=require('node:path');
const notesKey='task-coordinate-reminders-v1';
const keys=['task-coordinate-v1','task-coordinate-completed-v1',notesKey];
// Write in the same directory so replacing the old version is atomic.
function replace(file,bytes){
 const tmp=file+'.'+process.pid+'.tmp';
 fs.writeFileSync(tmp,bytes,{flush:true});
 fs.renameSync(tmp,file);
}
function validate(data){
 if(!keys.every(key=>typeof data[key]==='string'))throw Error('missing data');
 const tasks=JSON.parse(data[keys[0]]),done=JSON.parse(data[keys[1]]);
 if(!Array.isArray(tasks)||!tasks.every(t=>t&&typeof t.id==='string'&&t.id&&typeof t.name==='string'&&t.name.trim()&&typeof t.desc==='string'&&[1,2,3].includes(t.importance)&&[1,2,3,4].includes(t.urgency)&&[1,2,3].includes(t.interest))||new Set(tasks.map(t=>t.id)).size!==tasks.length||!Array.isArray(done)||!done.every(id=>typeof id==='string'))throw Error('invalid data');
 return data;
}
function openStore(dir){
 const file=path.join(dir,'tasks.json');
 fs.mkdirSync(dir,{recursive:true});
 if(!fs.existsSync(file))replace(file,JSON.stringify(Object.fromEntries(keys.map(key=>[key,key===notesKey?'':'[]']))));
 let raw=fs.readFileSync(file,'utf8'),data=validate({[notesKey]:'',...JSON.parse(raw)}),checkpoint=0;
 return function access(op,key,value){
  if(/^task-coordinate-v1-probe-/.test(key))return null;
  if(!keys.includes(key))throw Error('unknown key');
  if(op==='read')return data[key];
  if(op!=='write'||typeof value!=='string')throw Error('bad write');
  if(data[key]===value)return null;
  const next=validate({...data,[key]:value});
  if(fs.readFileSync(file,'utf8')!==raw)throw Error('external change');
  const bytes=JSON.stringify(next);
  if(Date.now()-checkpoint>60000){
   replace(path.join(dir,'previous.json'),raw);checkpoint=Date.now();
  }
  replace(file,bytes);raw=bytes;data=next;return null;
 };
}
module.exports={openStore,validate,replace};
