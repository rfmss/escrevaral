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
const estanteBush = [
  '        <div class="esc-cafe-bush" aria-hidden="true"><svg viewBox="0 0 480 154" fill="none" xmlns="http://www.w3.org/2000/svg" focusable="false">',
  '          <g opacity="0.34"><path d="M-8 14 C64 22, 134 30, 210 38 C288 46, 364 42, 434 26 C404 54, 344 74, 272 78 C196 82, 132 96, 86 126 C46 144, 10 148, -8 134 Z" fill="#070e09"/></g>',
  '          <path d="M-12 8 C54 14, 126 24, 206 34 C282 44, 354 38, 424 18" stroke="#141e15" stroke-width="6.5" stroke-linecap="round"/>',
  '          <path d="M-10 8 C54 14, 126 24, 206 34 C282 44, 354 38, 424 18" stroke="#4c3e2c" stroke-width="3" stroke-linecap="round"/>',
  '          <path d="M78 18 C62 52, 48 86, 26 124" stroke="#141e15" stroke-width="4.2" stroke-linecap="round"/>',
  '          <path d="M78 18 C62 52, 48 86, 26 124" stroke="#4a3c2b" stroke-width="1.8" stroke-linecap="round"/>',
  '          <path d="M188 32 C164 56, 134 74, 102 88" stroke="#141e15" stroke-width="3.2" stroke-linecap="round"/>',
  '          <path d="M276 38 C306 24, 344 16, 384 18" stroke="#141e15" stroke-width="2.6" stroke-linecap="round"/>',
  '          <path d="M-6 18 C16 4, 52 8, 66 28 C44 46, 12 44, -6 18 Z" fill="#253a28" stroke="#111a13" stroke-width="1.35"/>',
  '          <path d="M36 16 C64 -4, 108 -2, 126 20 C100 38, 62 38, 36 16 Z" fill="#355034" stroke="#111a13" stroke-width="1.3"/>',
  '          <path d="M44 16 C70 10, 96 10, 118 18" stroke="#6f8d65" stroke-width="0.9" opacity="0.68"/>',
  '          <path d="M104 20 C134 2, 176 4, 194 26 C166 44, 128 42, 104 20 Z" fill="#446240" stroke="#111a13" stroke-width="1.25"/>',
  '          <path d="M112 22 C138 16, 164 17, 186 24" stroke="#85a277" stroke-width="0.85" opacity="0.7"/>',
  '          <path d="M174 28 C206 10, 248 12, 268 34 C238 50, 198 48, 174 28 Z" fill="#314a31" stroke="#111a13" stroke-width="1.25"/>',
  '          <path d="M242 30 C272 10, 314 10, 336 28 C308 46, 268 46, 242 30 Z" fill="#466441" stroke="#111a13" stroke-width="1.2"/>',
  '          <path d="M250 30 C276 23, 304 22, 328 27" stroke="#89a67b" stroke-width="0.85" opacity="0.68"/>',
  '          <path d="M316 24 C346 6, 384 6, 404 22 C378 38, 342 38, 316 24 Z" fill="#385336" stroke="#111a13" stroke-width="1.15"/>',
  '          <path d="M378 16 C404 2, 438 6, 452 20 C428 32, 398 30, 378 16 Z" fill="#4b6a45" stroke="#111a13" stroke-width="1.1"/>',
  '          <path d="M18 36 C-2 60, 4 94, 30 104 C50 86, 46 54, 18 36 Z" fill="#2c432e" stroke="#111a13" stroke-width="1.3"/>',
  '          <path d="M62 28 C38 46, 34 78, 56 96 C78 86, 86 56, 62 28 Z" fill="#3c5839" stroke="#111a13" stroke-width="1.25"/>',
  '          <path d="M60 36 C56 56, 54 74, 56 90" stroke="#78966d" stroke-width="0.85" opacity="0.66"/>',
  '          <path d="M108 32 C84 52, 82 82, 106 94 C130 82, 134 52, 108 32 Z" fill="#2a402c" stroke="#111a13" stroke-width="1.25"/>',
  '          <path d="M148 36 C128 58, 134 86, 160 92 C180 76, 176 48, 148 36 Z" fill="#3e5b3b" stroke="#111a13" stroke-width="1.2"/>',
  '          <path d="M204 40 C190 64, 202 88, 228 88 C244 70, 234 46, 204 40 Z" fill="#2e4630" stroke="#111a13" stroke-width="1.2"/>',
  '          <path d="M262 42 C254 64, 272 82, 296 78 C306 60, 290 42, 262 42 Z" fill="#395537" stroke="#111a13" stroke-width="1.15"/>',
  '          <path d="M326 36 C324 56, 342 68, 364 62 C368 46, 350 34, 326 36 Z" fill="#2d442e" stroke="#111a13" stroke-width="1.1"/>',
  '          <path d="M14 96 C-4 114, 2 140, 24 146 C42 132, 38 108, 14 96 Z" fill="#354f34" stroke="#111a13" stroke-width="1.2"/>',
  '          <path d="M48 92 C36 112, 46 136, 68 138 C82 120, 74 98, 48 92 Z" fill="#476642" stroke="#111a13" stroke-width="1.15"/>',
  '          <circle cx="138" cy="48" r="3.1" fill="#e1cc94" stroke="#1b261c" stroke-width="0.85"/>',
  '          <circle cx="145" cy="53" r="2.4" fill="#cc8f79" stroke="#1b261c" stroke-width="0.8"/>',
  '          <circle cx="292" cy="46" r="2.9" fill="#e1cc94" stroke="#1b261c" stroke-width="0.85"/>',
  '          <circle cx="48" cy="108" r="2.7" fill="#d9c38d" stroke="#1b261c" stroke-width="0.8"/>',
  '        </svg></div>'
].join('\n');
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
 for(const p of ['manifest.webmanifest','icons','jornada','academia','resources/pt-BR/lexico-ptbr','assets/typewriter','assets/study','assets/library','404.html','CNAME','robots.txt','sitemap.xml','.nojekyll'])if(fs.existsSync(path.join(root,p)))fs.cpSync(path.join(root,p),path.join(dist,'site',p),{recursive:true});
 fs.mkdirSync(path.join(root,'packages/cofre/dist'),{recursive:true});fs.writeFileSync(path.join(root,'packages/cofre/dist/cofre.cjs'),cofre);
 console.log('Build: index '+Buffer.byteLength(site)+' bytes; portátil '+Buffer.byteLength(portable)+'; cofre independente '+Buffer.byteLength(cofre)+'.');
}
module.exports={manifest,release};
