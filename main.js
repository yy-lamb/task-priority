'use strict';
const {app,BaseWindow,WebContentsView,protocol,ipcMain,session}=require('electron');
const path=require('node:path'),fs=require('node:fs');
const {controller}=require('./window'),{openStore}=require('./store'),{adapt,revision}=require('./page');
// Keep portable installs self-contained and source installations in their existing folder.
const home=app.isPackaged?path.dirname(process.execPath):path.join(app.getPath('appData'),'TaskPriorityRepo');
const dir=path.join(home,'data'),html=path.join(__dirname,'task-priority.html');
const url='taskdock://local/index.html';
const profile=path.resolve(dir,'../profile');
fs.mkdirSync(profile,{recursive:true});
app.setPath('userData',profile);app.setPath('sessionData',profile);
app.setAppUserModelId(app.isPackaged?'TaskPriority.Portable':'TaskPriority.Repo');
app.setName('任务优先级');
app.commandLine.appendSwitch('disable-background-networking');
protocol.registerSchemesAsPrivileged([{scheme:'taskdock',privileges:{standard:true,secure:true}}]);
let win;
function fail(err){
 fs.appendFileSync(path.join(profile,'errors.log'),new Date().toISOString()+' '+String(err.stack||err)+'\n');
 app.exit(1);
}
process.on('uncaughtException',fail);
async function start(){
 const store=openStore(dir);
 const read=()=>fs.readFileSync(html,'utf8');
 let source=read(),page=adapt(source),stamp=revision(source);
 protocol.handle('taskdock',req=>{
  if(req.url.split('#')[0]!==url)return new Response('',{status:404});
  return new Response(page,{headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store','Content-Security-Policy':"default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:; base-uri 'none'; form-action 'none'"}});
 });
 session.defaultSession.setPermissionRequestHandler((_wc,_p,cb)=>cb(false));
 win=new BaseWindow({show:false,minHeight:1,minWidth:1,thickFrame:false,backgroundMaterial:"none",transparent:true,icon:path.join(__dirname,"dock.ico"),frame:false,hasShadow:false,roundedCorners:false,autoHideMenuBar:true,skipTaskbar:true,alwaysOnTop:true,resizable:false,maximizable:false,minimizable:false,fullscreenable:false,backgroundColor:'#00000000',title:'任务优先级'});
 const view=new WebContentsView({webPreferences:{preload:path.join(__dirname,'preload.js'),sandbox:true,contextIsolation:true,nodeIntegration:false,backgroundThrottling:false,devTools:false}});
 win.setMinimumSize(1,1);
 win.contentView.addChildView(view);
 win.setBackgroundMaterial('none');
 win.setAlwaysOnTop(true,'floating');
 const ctl=controller(win,dir,view),web=view.webContents;
 web.on('page-title-updated',(_,title)=>{if(!win.isDestroyed())win.setTitle(title)});
 win.on('closed',()=>{if(!web.isDestroyed())web.close()});
 web.setWindowOpenHandler(()=>({action:'deny'}));
 web.on('will-navigate',(e,dest)=>{if(dest.split('#')[0]!==url)e.preventDefault()});
 web.on('render-process-gone',(_,info)=>fail(Error(info.reason)));
 const allowed=e=>e.sender===web&&e.senderFrame===web.mainFrame;
 ipcMain.on('dock-store',(e,op,key,val)=>{
  try{if(!allowed(e))throw Error();e.returnValue={value:store(op,key,val)}}
  catch{e.returnValue={error:true}}
 });
 ipcMain.handle('dock-revision',e=>{
  if(!allowed(e))return stamp;
  try{
   const next=read();
   if(next!==source){
    const updated=adapt(next);source=next;page=updated;stamp=revision(source);
   }
  }catch{}
  return stamp;
 });
 // Apply the same alpha to the clipped tab, panel and dialogs.
 ipcMain.on('dock-opacity',(e,percent)=>{
  if(allowed(e)&&!win.isDestroyed()&&Number.isInteger(percent)&&percent>=0&&percent<=75)
   win.setOpacity(1-percent/100);
 });
 ipcMain.on('dock-layout',(e,state)=>{if(allowed(e))ctl.layout(state)});
 await web.loadURL(url+'#'+ctl.hash);
 if(!await web.executeJavaScript("document.documentElement.classList.contains('taskdock-mode') && !loadFailed && storageOK"))throw Error('page not ready');
 win.showInactive();
}
if(!app.requestSingleInstanceLock())app.quit();
else app.whenReady().then(start).catch(fail);
app.on('window-all-closed',()=>app.quit());
