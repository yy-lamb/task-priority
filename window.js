'use strict';
const {screen}=require('electron'),fs=require('node:fs'),path=require('node:path');
const {replace}=require('./store');
const clamp=(n,a,b)=>Math.max(a,Math.min(n,b));
const int=(n,d)=>Number.isFinite(n)?Math.round(n):d;
// Shape the one window to the visible part only. Other pixels pass clicks through.
function shape(x,w,h,r){
 const rects=[{x,y:0,width:w,height:h-r}];
 for(let i=0;i<r;i++){
  const inset=Math.round(r-Math.sqrt(r*r-(i+.5)**2));
  rects.push({x:x+inset,y:h-r+i,width:w-inset*2,height:1});
 }
 return rects;
}
function controller(win,dir,view){
 const file=path.join(dir,'layout.json');
 const pref=fs.existsSync(file)?JSON.parse(fs.readFileSync(file,'utf8')):{width:800,height:700,anchor:5000,inset:null};
 let {width,height,anchor,inset}=pref;
 const hash='taskdock-v2-'+require('node:crypto').randomBytes(6).toString('hex')+'-p'+anchor+(inset==null?'':'-i'+inset);
 let progress=0,target=0,frame=null,last=0,barW=166,barH=32,extra=0,previous='',pCmd='',sCmd='';
 function draw(){
  if(win.isDestroyed())return;
  const area=screen.getPrimaryDisplay().workArea;
  const w=Math.min(width,area.width-20),h=Math.min(height+extra,area.height-16);
  const half=barW/2,center=clamp(Math.round(area.width*anchor/10000),half,area.width-half);
  const margin=Math.min(10,center-half,area.width-center-half);
  const left=Math.round(clamp(center-clamp(inset??Math.floor(w/2),half,w-half),margin,area.width-margin-w));
  // Preserve full page layout while the physical window is only the size of the tab.
  const folded=progress===0&&target===0;
  const offset=folded?Math.round(center-left-half):0;
  const bounds={x:area.x+left+offset,y:area.y,width:folded?barW:w,height:folded?barH:h};
  const child={x:-offset,y:0,width:w,height:h},sig=JSON.stringify([bounds,child]);
  if(previous!==sig){
   if(folded)win.setBounds(bounds,false);
   view.setBounds(child);
   if(!folded)win.setBounds(bounds,false);
   win.setBackgroundMaterial('none');
   previous=sig;
  }
  const t=progress*progress*(3-2*progress);
  const sw=Math.round(barW+(w-barW)*t),sh=Math.round(barH+(h-barH)*t);
  const x=clamp(Math.round(center-left-sw/2),0,w-sw);
  win.setShape(shape(folded?0:x,sw,sh,Math.round(11+5*t)));
 }
 function tick(){
  frame=null;
  if(win.isDestroyed())return;
  const now=performance.now(),dt=clamp(now-last,1,40)/245;last=now;
  progress+=Math.sign(target-progress)*Math.min(dt,Math.abs(target-progress));
  draw();
  if(progress!==target)frame=setTimeout(tick,9);
 }
 function layout(s){
  if(!s||!['E','F','X'].includes(s.mode))return;
  if(s.mode==='X'){win.close();return}
  barW=clamp(int(s.barW,166),100,300);barH=clamp(int(s.barH,32),26,64);
  extra=clamp(int(s.drawerExtra,0),0,600);
  let save=false;
  if(s.positionCommand&&s.positionCommand!==pCmd){
   pCmd=s.positionCommand;anchor=clamp(int(s.anchor,anchor),0,10000);
   if(pCmd.endsWith(',1')){pref.anchor=anchor;save=true}
  }
  if(s.sizeCommand&&s.sizeCommand!==sCmd){
   sCmd=s.sizeCommand;
   const m=/^ S\d+,(\d+),(\d+),([01])(?: I(\d+))?$/.exec(sCmd);
   if(m){
    width=clamp(+m[1],700,12000);height=clamp(+m[2],540,10000);inset=m[4]?+m[4]:null;
    if(m[3]==='1'){Object.assign(pref,{width,height,inset});save=true}
   }
  }
  if(save)replace(file,JSON.stringify(pref));
  target=s.mode==='E'?1:0;
  if(s.reduced)progress=target;
  draw();
  if(progress!==target&&!frame){last=performance.now();frame=setTimeout(tick,8)}
 }
 screen.on('display-metrics-changed',draw);
 draw();
 return {layout,hash};
}
module.exports={controller};
