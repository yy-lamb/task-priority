'use strict';
const fs=require('node:fs'),crypto=require('node:crypto');
function revision(text){return 'v'+crypto.createHash('sha256').update(text).digest('hex').slice(0,16)}
// Adapt only the platform hooks. All page features stay in the user's original HTML.
function adapt(text){
 const id=revision(text);
 // Git on Windows can check out the HTML with CRLF line endings.
 text=text.replace(/\r\n/g,'\n');
 if(!text.includes('TASKCOORDINATE-DROP-DOWN-V3')||!text.includes('const dockRevision=')||!text.includes('function idleForUpdate()'))throw Error('incompatible page');
 const html=text.replace(/const dockRevision='[^']*'/,"const dockRevision='"+id+"'")
  .replaceAll('localStorage.', 'window.desktopDock.')
  .replace("if(e.pointerType==='mouse'){","if(false){")
  .replace('if(document.title!==title)document.title=title;',`if(document.title!==title){
   document.title=title;
   window.desktopDock.layout({mode,anchor,inset:tabInset,positionCommand,sizeCommand,drawerExtra,reduced:reduced.matches,barW:bar.offsetWidth,barH:bar.offsetHeight});
  }`)
  .replace("if(fixedView&&location.protocol==='file:'){","if(fixedView){")
  .replace(/  const link=document.createElement\('link'\);[^]*?link.remove\(\);checking=false;\n   if\(!\/\^v/,`  window.desktopDock.revision().then(revision=>{
   checking=false;
   if(!/^v`)
  .replace('  };\n  document.head.append(link);','  }).catch(()=>{checking=false});');
 if(!html.includes('window.desktopDock.layout(')||!html.includes('window.desktopDock.revision().then')||html.includes('localStorage.'))throw Error('desktop bridge unavailable');
 new Function(html.split('<script>')[1].split('</script>')[0]);
 return html;
}
module.exports={adapt,revision};
