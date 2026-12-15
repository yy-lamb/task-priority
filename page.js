'use strict';
const fs=require('node:fs'),crypto=require('node:crypto');
function revision(text){return 'v'+crypto.createHash('sha256').update(text).digest('hex').slice(0,16)}
// Adapt only the platform hooks. All page features stay in the user's original HTML.
function adapt(text){
 const id=revision(text);
 if(!text.includes('TASKCOORDINATE-DROP-DOWN-V3')||!text.includes('const dockRevision='))throw Error('incompatible page');
 const html=text.replace(/const dockRevision='[^']*'/,"const dockRevision='"+id+"'")
  .replaceAll('localStorage.', 'window.desktopDock.')
  .replace("if(e.pointerType==='mouse'){","if(false){")
  .replace('if(document.title!==title)document.title=title;',`if(document.title!==title){
   document.title=title;
   window.desktopDock.layout({mode,anchor,inset:tabInset,positionCommand,sizeCommand,reduced:reduced.matches,barW:bar.offsetWidth,barH:bar.offsetHeight});
  }`)
;
 if(!html.includes('window.desktopDock.layout(')||html.includes('localStorage.'))throw Error('desktop bridge unavailable');
 new Function(html.split('<script>')[1].split('</script>')[0]);
 return html;
}
module.exports={adapt,revision};
