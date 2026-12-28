import fs from 'node:fs';
import {validate} from './validate.mjs';
const reviews=[];
for(const repo of ['Raptor-Hub','Raptor-Bot','Raptor-Luncher','Raptor-Status','Raptor-ToolBox','Smart-Folder']){
 const response=await fetch('https://api.github.com/repos/raptorzenith/'+repo+'/releases?per_page=5',{headers:{Accept:'application/vnd.github+json','User-Agent':'Raptor-Catalog'}});
 if(!response.ok) throw Error(repo+' '+response.status);
 for(const release of await response.json()){
  if(release.draft)continue;
  const asset=release.assets.find(a=>a.name==='raptor.json');
  if(!asset||asset.size>65536)continue;
  const download=await fetch('https://api.github.com/repos/raptorzenith/'+repo+'/releases/assets/'+asset.id,{headers:{Accept:'application/octet-stream'}});
  if(!download.ok)throw Error('Asset error');
  const m=await download.json();
  validate(m);
  if(m.repository!=='raptorzenith/'+repo||'v'+m.version!==release.tag_name||release.prerelease&&m.channel==='stable')throw Error('Identity mismatch');
  reviews.push({release:release.html_url,manifest:m});
 }
}
fs.writeFileSync('review.json',JSON.stringify(reviews,null,2));
