import {mkdir,copyFile,readFile,writeFile} from 'node:fs/promises';
await mkdir('www',{recursive:true});
for(const f of ['index.html','style.css','app.js','manifest.json','icon.svg','sw.js']) await copyFile(f,'www/'+f);
let html=await readFile('www/index.html','utf8');
html=html.replace('initial-scale=1','initial-scale=1, viewport-fit=cover').replace('<script src="app.js">','<script src="ios-bridge.js"></script><script src="app.js">');
await writeFile('www/index.html',html);
await copyFile('scripts/ios-bridge.js','www/ios-bridge.js');
await writeFile('www/style.css',await readFile('www/style.css','utf8')+'\nbody{padding-top:max(16px,env(safe-area-inset-top));padding-bottom:max(16px,env(safe-area-inset-bottom));padding-left:max(12px,env(safe-area-inset-left));padding-right:max(12px,env(safe-area-inset-right))}input,textarea,select{font-size:16px}\n');
