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
  '        <div class="esc-cafe-branch esc-cafe-branch-tl" aria-hidden="true"><svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg" focusable="false"><g class="esc-branch-sway"><path d="M-12 22 C44 28, 96 42, 152 64 C202 84, 248 90, 294 84" stroke="#182219" stroke-width="6.5" stroke-linecap="round"/><path d="M-10 22 C44 28, 96 42, 152 64 C202 84, 248 90, 294 84" stroke="#473b2c" stroke-width="3.2" stroke-linecap="round"/><path d="M74 39 C104 18, 140 12, 182 22" stroke="#182219" stroke-width="3.6" stroke-linecap="round"/><path d="M74 39 C104 18, 140 12, 182 22" stroke="#534634" stroke-width="1.6" stroke-linecap="round"/><path d="M122 54 C96 86, 78 118, 62 154" stroke="#182219" stroke-width="3.4" stroke-linecap="round"/><path d="M122 54 C96 86, 78 118, 62 154" stroke="#4f4332" stroke-width="1.5" stroke-linecap="round"/><path d="M188 76 C214 58, 246 48, 282 50" stroke="#182219" stroke-width="2.6" stroke-linecap="round"/><path d="M22 30 C10 58, 22 92, 48 98 C64 78, 56 44, 22 30 Z" fill="#293d2c" stroke="#141e16" stroke-width="1.4"/><path d="M25 36 C36 58, 42 74, 46 93" stroke="#567252" stroke-width="0.9" opacity="0.65"/><path d="M56 34 C72 8, 108 4, 122 22 C102 42, 74 44, 56 34 Z" fill="#3a5338" stroke="#141e16" stroke-width="1.3"/><path d="M62 32 C82 24, 100 20, 117 22" stroke="#76936c" stroke-width="0.9" opacity="0.7"/><path d="M114 20 C138 0, 174 2, 188 22 C164 36, 134 34, 114 20 Z" fill="#4b6845" stroke="#141e16" stroke-width="1.25"/><path d="M120 20 C142 15, 162 16, 182 21" stroke="#8aa57c" stroke-width="0.85" opacity="0.72"/><path d="M168 18 C192 6, 222 14, 232 30 C210 38, 184 32, 168 18 Z" fill="#334b33" stroke="#141e16" stroke-width="1.2"/><path d="M98 48 C68 54, 48 76, 56 96 C78 96, 102 74, 98 48 Z" fill="#3e593b" stroke="#141e16" stroke-width="1.3"/><path d="M94 53 C80 68, 70 80, 59 92" stroke="#7a976f" stroke-width="0.85" opacity="0.68"/><path d="M84 96 C54 102, 34 126, 40 148 C64 146, 86 122, 84 96 Z" fill="#2d432f" stroke="#141e16" stroke-width="1.25"/><path d="M72 132 C88 148, 86 176, 66 188 C52 170, 56 146, 72 132 Z" fill="#466242" stroke="#141e16" stroke-width="1.2"/><path d="M48 118 C22 126, 4 150, 12 174 C36 168, 52 144, 48 118 Z" fill="#364f36" stroke="#141e16" stroke-width="1.2"/><path d="M138 60 C166 44, 202 48, 214 68 C190 80, 158 76, 138 60 Z" fill="#375137" stroke="#141e16" stroke-width="1.25"/><path d="M150 66 C136 92, 144 122, 168 128 C184 108, 178 80, 150 66 Z" fill="#2c412d" stroke="#141e16" stroke-width="1.25"/><path d="M154 71 C162 90, 165 106, 167 122" stroke="#627e5b" stroke-width="0.85" opacity="0.62"/><path d="M206 76 C228 56, 260 56, 274 72 C252 86, 224 86, 206 76 Z" fill="#4d6b46" stroke="#141e16" stroke-width="1.2"/><path d="M254 84 C276 70, 308 74, 320 90 C298 100, 270 96, 254 84 Z" fill="#3b5639" stroke="#141e16" stroke-width="1.15"/><path d="M214 82 C208 106, 224 128, 246 128 C254 106, 240 86, 214 82 Z" fill="#304831" stroke="#141e16" stroke-width="1.15"/><circle cx="192" cy="40" r="3.4" fill="#d9c698" stroke="#1c271d" stroke-width="0.9"/><circle cx="198" cy="45" r="2.7" fill="#c98e7a" stroke="#1c271d" stroke-width="0.85"/><circle cx="286" cy="64" r="3.1" fill="#dfd0a6" stroke="#1c271d" stroke-width="0.85"/><circle cx="88" cy="144" r="2.8" fill="#d6c292" stroke="#1c271d" stroke-width="0.85"/></g></svg></div>',
  '        <div class="esc-cafe-branch esc-cafe-branch-bl" aria-hidden="true"><svg viewBox="0 0 240 160" fill="none" xmlns="http://www.w3.org/2000/svg" focusable="false"><g class="esc-branch-sway-alt"><path d="M-10 156 C38 134, 86 116, 146 106" stroke="#162017" stroke-width="5.2" stroke-linecap="round"/><path d="M-10 156 C38 134, 86 116, 146 106" stroke="#463a2c" stroke-width="2.4" stroke-linecap="round"/><path d="M52 130 C64 100, 86 78, 118 68" stroke="#162017" stroke-width="2.8" stroke-linecap="round"/><path d="M26 138 C8 112, 18 82, 42 78 C58 96, 52 124, 26 138 Z" fill="#283c2b" stroke="#141e16" stroke-width="1.25"/><path d="M64 114 C72 86, 102 72, 122 86 C108 108, 84 118, 64 114 Z" fill="#3c573a" stroke="#141e16" stroke-width="1.2"/><path d="M98 112 C124 94, 158 96, 174 112 C152 126, 120 124, 98 112 Z" fill="#4a6644" stroke="#141e16" stroke-width="1.15"/><path d="M78 88 C94 64, 126 56, 144 70 C128 88, 100 94, 78 88 Z" fill="#344e34" stroke="#141e16" stroke-width="1.15"/><path d="M138 114 C162 118, 188 134, 194 150 C170 152, 148 136, 138 114 Z" fill="#2c422e" stroke="#141e16" stroke-width="1.15"/><circle cx="132" cy="84" r="2.8" fill="#d9c698" stroke="#1c271d" stroke-width="0.85"/></g></svg></div>',
  '        <div class="esc-cafe-caption" title="Casa Velha da Ponte (Cidade de Goiás, GO) — Onde nasceu Cora Coralina em 1889, às margens do Rio Vermelho, escrevendo poesia entre a ponte e a cozinha dos doces cristalizados."><strong>&#10022; Casa Velha da Ponte &middot; Cidade de Goi&aacute;s (GO)</strong><span>Casa natal de Cora Coralina (1889), &agrave;s margens do Rio Vermelho.</span></div>'
].join('\n');
function render(portable){
 let s=template.replace('{{ASSET_VERSION}}',release.assetVersion)
 .replace('{{DISTRIBUTION_MODE}}',portable?'portable':'site')
 .replace('{{SCRIPT_POLICY}}',portable?"'self' 'unsafe-inline'":"'self'")
 .replace('{{IMG_POLICY}}',portable?"'self' data:":"'self' data: https://escrevaral.goatcounter.com")
 .replace('{{ESTANTE_DIORAMA_IMGS}}',portable?'':dioramaImgs)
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
 for(const p of ['manifest.webmanifest','icons','jornada','academia','resources/pt-BR/lexico-ptbr','assets/typewriter','assets/study','assets/library','404.html','CNAME','robots.txt','sitemap.xml','.nojekyll'])if(fs.existsSync(path.join(root,p)))fs.cpSync(path.join(root,p),path.join(dist,'site',p),{recursive:true});
 fs.mkdirSync(path.join(root,'packages/cofre/dist'),{recursive:true});fs.writeFileSync(path.join(root,'packages/cofre/dist/cofre.cjs'),cofre);
 console.log('Build: index '+Buffer.byteLength(site)+' bytes; portátil '+Buffer.byteLength(portable)+'; cofre independente '+Buffer.byteLength(cofre)+'.');
}
module.exports={manifest,release};
