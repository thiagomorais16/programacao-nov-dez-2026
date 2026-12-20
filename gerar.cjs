// Execute com Node.js 18 ou superior. Não precisa instalar pacotes.
const fs = require('node:fs');
const vm = require('node:vm');
process.chdir(__dirname);
const ler = arquivo => fs.readFileSync(arquivo,'utf8');
const escalas = ler('programacao.js');
const config = ler('config.js');
const app = ler('app.js');
const contexto = vm.createContext({});
new vm.Script([escalas,config,app].join('\n'));
const [dados,docs] = vm.runInContext(escalas+'\n'+config+'\n;[programacao,documentos]',contexto);
for (const {data,tipo,titulo,partes} of dados) {
  const dia = new Date(data+'T12:00:00Z');
  if (isNaN(dia) || dia.toISOString().slice(0,10)!==data ||
      !['campo','reuniao','apoio','limpeza'].includes(tipo) ||
      typeof titulo !== 'string' || !titulo.trim() || !Array.isArray(partes) || !partes.length ||
      !partes.every(p=>Array.isArray(p) && p.length===2 && p.every(v=>typeof v==='string'))) {
    throw Error('Revise a atividade de '+data+' — '+titulo);
  }
}
const anexos = docs.map(([nome,arquivo]) => {
  if (!arquivo.startsWith('pdfs/') || arquivo.includes('..') || !/\.pdf$/i.test(arquivo)) throw Error(arquivo);
  const bytes = fs.readFileSync(arquivo);
  if (!bytes.toString('ascii',0,5).startsWith('%PDF-')) throw Error('Verifique '+arquivo);
  return [nome,'data:application/pdf;base64,'+bytes.toString('base64')];
});
let html = ler('index.html').replace('<link rel="stylesheet" href="estilo.css">',()=>'<style>'+ler('estilo.css')+'</style>');
html = html.replace(/<link rel="(manifest|apple-touch-icon)"[^>]*>/g,'');
const arquivos = {'programacao.js':escalas,'config.js':config+'\n;documentos.splice(0,documentos.length,...'+JSON.stringify(anexos)+');','app.js':app};
for (const [nome,codigo] of Object.entries(arquivos)) {
  html = html.replace('<script src="'+nome+'"></script>',()=>'<script>\n'+codigo.replace(/<\/script/gi,'<\\/script')+'\n</script>');
}
fs.writeFileSync('Programacao-SRP.html',html);
console.log('Programacao-SRP.html gerado com '+dados.length+' atividades e '+docs.length+' PDFs.');
