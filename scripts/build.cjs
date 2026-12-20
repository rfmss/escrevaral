'use strict';
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const root=path.resolve(__dirname,'..');
const manifest=require('../build/modules.json'),release=require('../build/release.json');
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
const hash=s=>crypto.createHash('sha256').update(s).digest('hex');
const check=process.argv.includes('--check'),outputs=new Map();
function emit(p,s){outputs.set(p,s);}
function source(p){if(!/^(src|ptbr|packages|resources)\/[a-zA-Z0-9/_.-]+$/.test(p)||p.includes('..'))throw Error('Caminho inválido: '+p);return read(p);}
function join(paths){return paths.map(p=>'/* Fonte: '+p+' */\n'+source(p)).join('\n;\n');}
if(new Set(manifest.sourceOrder).size!==manifest.sourceOrder.length)throw Error('Módulo duplicado');
if(manifest.sourceOrder.some(p=>manifest.cofre.includes(p)===manifest.app.includes(p)))throw Error('Cada módulo deve pertencer ao cofre ou aplicativo');
const partition=manifest.cofre.concat(manifest.app);
if(partition.length!==manifest.sourceOrder.length||new Set(partition).size!==partition.length||partition.some(p=>!manifest.sourceOrder.includes(p)))throw Error('Partição de módulos incompleta ou duplicada');
if(new Set(manifest.styles).size!==manifest.styles.length)throw Error('Estilo duplicado');
const cofre=`/* Gerado por scripts/build.cjs. Editar fontes em build/modules.json. */
(function(host,factory){
  if(typeof module==='object'&&module.exports){module.exports=factory();}
  else{host.EscrCofre=factory();}
}(typeof self!=='undefined'?self:this,function(){
  'use strict';
  function createRuntime(){
    /* Namespace privado de cada instância; não é a janela do navegador. */
    var window={};
${join(manifest.cofre)}
    window.Escr.knowledge.version=${JSON.stringify(release.knowledgeVersion)};
    return window.Escr;
  }
  return {version:'1.0.0',locale:'pt-BR',createRuntime:createRuntime,
    create:function(options){var E=createRuntime();return E.createVault(E.knowledge,options);}
  };
}));
`;
const app="/* Gerado; fontes em src/, ptbr/ e build/modules.json. */\n(function(root){'use strict';root.Escr=root.EscrCofre.createRuntime();}(window));\n"+join(manifest.app);
const css=manifest.styles.map(p=>'/* Fonte: '+p+' */\n'+source(p)).join('\n');
const dir='assets/'+release.assetVersion;
const assets=[['cofre',cofre,'js'],['app',app,'js'],['styles',css,'css']].map(([id,content,ext])=>({id,path:dir+'/'+id+'.'+hash(content).slice(0,16)+'.'+ext,sha256:hash(content),bytes:Buffer.byteLength(content),content}));
const template=read('src/index.template.html');
const dioramaImgs = [
  '        <img class="esc-cafe-stage-bg" src="assets/library/estante-casa-cora-stage.webp" alt="" decoding="async">',
  '        <div class="esc-cafe-scrim" aria-hidden="true"></div>',
  '        <div class="esc-cafe-caption" data-esc-tip="Casa Velha da Ponte (Cidade de Goiás, GO) — Onde nasceu Cora Coralina em 1889, às margens do Rio Vermelho, escrevendo poesia entre a ponte e a cozinha dos doces cristalizados."><strong>&#10022; Casa Velha da Ponte &middot; Cidade de Goi&aacute;s (GO)</strong><span>Casa natal de Cora Coralina (1889), &agrave;s margens do Rio Vermelho.</span></div>'
].join('\n');
const estanteBush = '        <div class="esc-cafe-bush" aria-hidden="true"><img class="esc-cafe-bush-img" src="assets/library/estante-arbusto-topo.webp" alt="" decoding="async"></div>';
function render(portable){
 let s=template.replace('{{ASSET_VERSION}}',release.assetVersion)
 .replace('{{DISTRIBUTION_MODE}}',portable?'portable':'site')
 .replace('{{SCRIPT_POLICY}}',portable?"'self' 'unsafe-inline'":"'self'")
 .replace('{{IMG_POLICY}}',portable?"'self' data:":"'self' data: https://escrevaral.goatcounter.com")
 .replace('{{ESTANTE_DIORAMA_IMGS}}',portable?'':dioramaImgs)
 .replace('{{ESTANTE_BUSH}}',portable?'':estanteBush)
 .replace('{{STYLES}}',()=>portable?'<style>\n'+css+'\n</style>':'<link rel="stylesheet" href="'+assets[2].path+'">')
 .replace('{{SCRIPTS}}',()=>portable?'<script>\n'+cofre+'\n</script>\n<script>\n'+app+'\n</script>':assets.slice(0,2).map(a=>'<script src="'+a.path+'"></script>').join('\n'));
 if(/{{[A-Z_]+}}/.test(s))throw Error('Marcador de build não resolvido');
 return '<!-- Gerado por npm run build; editar src/index.template.html. -->\n'+s;
}
const site=render(false),portable=render(true);
emit('index.html',site);emit('escrevaral.html',portable);
assets.forEach(a=>emit(a.path,a.content));
emit('build/assets.json',JSON.stringify({schemaVersion:1,version:release.assetVersion,assets:assets.map(({content,...a})=>a)},null,2)+'\n');
const bunkerDirs = ['academia', 'assets/library', 'assets/typewriter'];
const bunkerAssets = [];
const bunkerHashes = [];
for (const bDir of bunkerDirs) {
  const abs = path.join(root, bDir);
  if (!fs.existsSync(abs)) continue;
  for (const f of fs.readdirSync(abs).sort()) {
    if (!/\.(html|css|webp|png|svg)$/i.test(f)) continue;
    const rel = bDir + '/' + f;
    bunkerHashes.push(hash(fs.readFileSync(path.join(root, rel))));
    if (bDir === 'assets/typewriter' && !/\.webp$/i.test(f)) continue;
    bunkerAssets.push('./' + rel);
  }
}
const generation=hash(assets.map(a=>a.sha256).join('')+site+bunkerHashes.join('')).slice(0,12);
const sw=read('src/app/service-worker.template.js')
 .replace('{{CACHE_NAME}}',release.cacheName+'-'+generation)
 .replace('{{GENERATION}}',generation)
 .replace('{{ASSET_VERSION}}',release.assetVersion)
 .replace('{{INDEX_SHA256}}',hash(site))
 .replace('{{ASSETS}}',JSON.stringify(assets.map(a=>({url:'./'+a.path,sha256:a.sha256})),null,2))
 .replace('{{BUNKER_ASSETS}}',JSON.stringify(bunkerAssets,null,2));
emit('service-worker.js',sw);
if(check){
 const bad=[];for(const[p,s]of outputs){if(!fs.existsSync(path.join(root,p))||read(p)!==s)bad.push(p);}
 if(bad.length)throw Error('Distribuição desatualizada: '+bad.join(', '));
 console.log('Build reproduzível: '+outputs.size+' arquivos conferidos.');
}else{
 const assetDirAbs=path.join(root,dir);if(fs.existsSync(assetDirAbs)){const keep=new Set(assets.map(a=>path.basename(a.path)));for(const f of fs.readdirSync(assetDirAbs))if(!keep.has(f))fs.rmSync(path.join(assetDirAbs,f),{force:true});}
 for(const[p,s]of outputs){fs.mkdirSync(path.dirname(path.join(root,p)),{recursive:true});fs.writeFileSync(path.join(root,p),s);}
 // dist é exclusivamente gerado. A publicação na raiz preserva o GitHub Pages atual.
 const dist=path.join(root,'dist');fs.rmSync(dist,{recursive:true,force:true});
 for(const[p,s]of outputs){if(p.startsWith('build/'))continue;const target=path.join(dist,'site',p);fs.mkdirSync(path.dirname(target),{recursive:true});fs.writeFileSync(target,s);}
 for(const p of ['manifest.webmanifest','icons','jornada','academia','oficineiros','resources/pt-BR/lexico-ptbr','assets/typewriter','assets/study','assets/library','404.html','CNAME','robots.txt','sitemap.xml','.nojekyll'])if(fs.existsSync(path.join(root,p)))fs.cpSync(path.join(root,p),path.join(dist,'site',p),{recursive:true});
 fs.mkdirSync(path.join(root,'packages/cofre/dist'),{recursive:true});fs.writeFileSync(path.join(root,'packages/cofre/dist/cofre.cjs'),cofre);
 console.log('Build: index '+Buffer.byteLength(site)+' bytes; portátil '+Buffer.byteLength(portable)+'; cofre independente '+Buffer.byteLength(cofre)+'.');
}
module.exports={manifest,release};
