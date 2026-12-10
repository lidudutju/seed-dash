const fs=require('fs'),path=require('path');
process.chdir(path.join(__dirname,'..'));
const modules=path.resolve(fs.existsSync('node_modules/esbuild')?'node_modules':'../opengame/node_modules');
const es=require(modules+'/esbuild');
const rounded=fs.readFileSync(modules+'/three/examples/jsm/geometries/RoundedBoxGeometry.js','utf8')
 .replace(/import[^;]+from 'three';/, "import { BoxGeometry } from 'three/src/geometries/BoxGeometry.js'; import { Vector3 } from 'three/src/math/Vector3.js';");
const geometry=fs.readFileSync('src/geometry.js','utf8').replace(/export .RoundedBoxGeometry[^;]+;/,rounded);
const lib=es.buildSync({stdin:{contents:geometry,resolveDir:process.cwd()},nodePaths:[modules],bundle:true,minify:true,write:false,globalName:'MeshKit',format:'iife',target:'es2018',legalComments:'none'}).outputFiles[0].text;
for(const wx of [false,true]){
 const folder=wx?'wechat-minigame/':'web/';
 const body=['core','renderer','worlds','landmarks','guards','models','controls'].map(n=>fs.readFileSync('src/'+n+'.js','utf8')).join('\n');
 const code=es.transformSync(body,{define:{WX:wx?'true':'false'},minifySyntax:true,target:'es2018',charset:'utf8',legalComments:'none'}).code;
 fs.writeFileSync(folder+'game.js',"'use strict';\n"+lib+'\n'+code);
 fs.copyFileSync(modules+'/three/LICENSE',folder+'THREE-LICENSE.txt')
}
