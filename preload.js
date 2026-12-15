'use strict';
const {contextBridge,ipcRenderer}=require('electron');
function access(op,key,value){
 const result=ipcRenderer.sendSync('dock-store',op,key,value);
 if(!result||result.error)throw Error('本地文件读写失败');
 return result.value;
}
contextBridge.exposeInMainWorld('desktopDock',{
 getItem:key=>access('read',key),
 setItem:(key,value)=>access('write',key,value),
 removeItem:key=>access('remove',key),
 setTransparency:percent=>ipcRenderer.send('dock-opacity',percent),
 layout:state=>ipcRenderer.send('dock-layout',state),
 revision:()=>ipcRenderer.invoke('dock-revision')
});
