const $=s=>document.querySelector(s);
const tr=(pt,eng)=>en?eng:pt;
if(en){
  document.title='Rafael Balchuna · Data Analyst · São Paulo';
  $('meta[name=description]').content='Data analytics, process automation and web development by Rafael Balchuna. Explore SQL, Power BI and Python projects.';
  document.querySelectorAll('[data-en]').forEach(el=>el.textContent=el.dataset.en);
  document.querySelectorAll('[data-label]').forEach(el=>el.setAttribute('aria-label',el.dataset.label));
  $('#query').placeholder='Search projects or technologies';
}
const tech=hash=>'technical.html'+(en?'?lang=en':'')+hash;
$('#verificacao').href=tech('#verificacao');
const dark=()=>document.documentElement.dataset.theme==='dark';
const chart=$('canvas'),caption=$('#week'),captionText=caption.textContent;
let week=-1,frame=0;
$('#figure-source').href='/painel-ecommerce-macro-br/'+(en?'?lang=en':'');
function showWeek(next){
  const last=DELIVERIES.rows.length-1;
  next=next<0||next>last?-1:next;
  if(next===week)return;
  week=next;
  if(week<0)caption.textContent=captionText;
  else{
    const day=new Date(DELIVERIES.start+'T12:00:00');day.setDate(day.getDate()+7*week);
    const locale=en?'en-GB':'pt-BR',total=DELIVERIES.total[week];
    const date=day.toLocaleDateString(locale,{day:'2-digit',month:'short',year:'numeric'});
    const late=(100*DELIVERIES.late[week]/total).toLocaleString(locale,{maximumFractionDigits:1});
    caption.textContent=tr(`Semana de ${date}: ${total.toLocaleString(locale)} pedidos, ${late}% com atraso`,`Week of ${date}: ${total.toLocaleString(locale)} orders, ${late}% late`);
  }
  cancelAnimationFrame(frame);frame=requestAnimationFrame(paint);
}
chart.onpointermove=chart.onpointerdown=e=>{const box=chart.getBoundingClientRect();showWeek(weekAt((e.clientY-box.top)/box.height))};
chart.onpointerleave=()=>showWeek(-1);
let shownWidth=0;
new ResizeObserver(()=>{if(chart.clientWidth!==shownWidth){shownWidth=chart.clientWidth;paint()}}).observe(chart);
function paint(){
  $('#theme').setAttribute('aria-pressed',String(dark()));
  drawDeliveries(chart,{dark:dark(),en,active:week});
}
paint();
$('#theme').onclick=()=>{
  const value=dark()?'light':'dark';
  document.documentElement.dataset.theme=value;
  try{localStorage.setItem('balchuna_theme',value)}catch{}
  if(params.has('theme')||params.has('tema')){
    params.delete('tema');params.set('theme',value);
    history.replaceState(null,'','?'+params+location.hash);
  }
  paint();
};
const repo='https://github.com/Balchuna/';
const panel=tr('Abrir painel','Live dashboard');
const source=tr('Código','Source');
const demo=tr('Ver site','Visit site');
const details=tr('Arquitetura','Architecture');
const projects=[
  {id:'ecommerce',cat:'data',area:'E-commerce',title:tr('Olist: atraso e avaliação','Olist: late delivery and ratings'),
   copy:tr('Em uma base de 99.441 pedidos, as entregas no prazo receberam nota média de 4,29/5. Nas atrasadas, a média foi 2,27. Comparei regiões e conferi os indicadores em SQL.','Across a dataset of 99,441 orders, on-time deliveries averaged 4.29/5 against 2.27 for late deliveries. I compared regions and checked the metrics in SQL.'),
   stack:'Power BI · SQL · Python',img:tr('painel-ecommerce.png','olist-en.png'),tone:'#e9c9af',links:[[panel,'/painel-ecommerce-macro-br/'+(en?'?lang=en':'')],[tr('Prioridades','Priorities'),'/painel-ecommerce-macro-br/'+(en?'?lang=en':'')+'#p5'],[source,repo+'painel-ecommerce-macro-br']]},
  {id:'nyc311',cat:'data',area:tr('Serviço público','Public service'),title:tr('Quanto a cidade demora','How long the city takes'),
   copy:tr('Em 1 milhão de chamados de Nova York, a conta comum diz que uma árvore morta leva 20 dias. Contando os que continuam abertos, são 45. Fiz a análise de sobrevivência em SQL e você compara 83 tipos de reclamação.','Across 1 million New York 311 requests, the usual count says a dead tree takes 20 days. Counting the ones still open, it is 45. I wrote the survival analysis in SQL, and you can compare 83 complaint types.'),
   stack:'PostgreSQL · SQL · Python',img:'espera-311.png',tone:'#ecd0c4',links:[[tr('Explorar as curvas','Explore the curves'),'/311/'+(en?'?lang=en':'')]]},
  {id:'radar-vagas',cat:'data',area:tr('Mercado de trabalho','Labor market'),title:tr('Radar de vagas de dados','Data jobs radar'),
   copy:tr('Comparo as habilidades pedidas por 31 empresas em três plataformas. Um teste estatístico mostra que nenhuma habilidade separa com segurança as vagas de entrada das demais. Marque o que você sabe e veja quais vagas cabem.','I compare skills across 31 companies using three job boards. A statistical test shows that no skill reliably separates entry-level postings from the rest. Tick the skills you have to see which postings fit.'),
   stack:'Python · SQLite · ETL',img:'radar-vagas.png',tone:'#c4d4db',links:[[tr('Abrir painel','Live dashboard (PT)'),'/radar-vagas-dados/'],[source,repo+'radar-vagas-dados']]},
  {id:'idea-sst',cat:'auto',area:tr('Projeto profissional','Client work'),title:'IDEA Central',
   copy:tr('Para uma construtora, criei um sistema que valida dados de planilhas antes de gerar certificados e fichas de EPI. A verificação inicial bloqueou 12 de 172 cadastros para revisão.','I built a tool for a construction company to check spreadsheet records before generating safety documents. The first validation flagged 12 of 172 records for review.'),
   stack:'Python · SQLite · Node.js',tone:'#d3d4b9',diagram:['IDEA Central','Excel → Python → SQLite → PDF'],links:[[details,tech('#idea-sst')]]},
  {id:'sales-intelligence',cat:'data',area:tr('Vendas','Sales analytics'),title:'Sales Intelligence',
   copy:tr('Qual canal de prospecção rende mais por hora? Criei um organizador de vendas que acompanha propostas, pagamentos e tempo de trabalho. A demonstração compara os primeiros 30 dias de cada empresa com dados fictícios.','Which sales channel brings in the most cash per hour? I built a tool to track quotes, payments and time. The demo uses synthetic data to compare the first 30 days after outreach.'),
   stack:'Python · SQLite · SQL',img:'linha-vendas.png',tone:'#e0e5dc',links:[[tr('Explorar painel','Dashboard (PT)'),'/sales-intelligence/#resultados'],[source,repo+'sales-intelligence']]},
  {id:'webhook-sync',cat:'auto',area:tr('Integração','Integration'),title:'Webhook Order Sync',
   copy:tr('Uma loja e um ERP simulados trocam 451 mensagens repetidas, perdidas ou fora de ordem, e só 1 de 200 pedidos termina errado. Desligue uma proteção e veja o que quebra.','A simulated store and ERP exchange 451 repeated, lost or out-of-order messages, and only 1 of 200 orders ends up wrong. Switch off a safeguard and see what breaks.'),
   stack:'Python · FastAPI · PostgreSQL',img:'webhook-pedidos.png',tone:'#d5dccb',links:[[tr('Quebrar a integração','Break the integration'),'/webhook/'+(en?'?lang=en':'')]]},
  {id:'painel-sst',cat:'data',area:tr('Operações','Operations'),title:tr('Certificações de segurança','Safety certifications'),
   copy:tr('Com dados sintéticos de 150 funcionários, modelei o controle de treinamentos para distinguir registros ausentes e vencidos. Na versão web, arraste a data e veja 648 itens vencerem ao longo de um ano.','Using synthetic records for 150 employees, I built a dashboard to tell missing training records from expired ones. In the web version, drag the date and watch 648 items expire over a year.'),
   stack:'Power BI · DAX · SQL',img:'matriz-sst.png',tone:'#ccdaca',links:[[tr('Abrir matriz interativa','Interactive matrix'),'/sst/'+(en?'?lang=en':'')],[source,repo+'painel-certificacoes-sst']]},
  {id:'estresse-jss',cat:'data',area:'People Analytics',title:tr('Estresse no trabalho','Workplace stress'),
   copy:tr('Usei respostas sintéticas de 130 pessoas para comparar duas unidades com a Job Stress Scale. Agrupei setores pequenos para reduzir o risco de identificação.','I compared two sites using 130 synthetic Job Stress Scale responses, pooling small departments to limit identification risks.'),
   stack:'Python · pandas · SciPy',img:'quadrante-jss.png',tone:'#d5cfdf',links:[[tr('Mover o corte','Move the cut-off'),'/people/'+(en?'?lang=en':'')],[tr('Relatório','Report (PT)'),'/people/relatorio.html'],[source,repo+'estresse-trabalho-jss']]},
  {id:'eva-flights',cat:'web',area:tr('Viagens','Travel'),title:'Eva Flights',
   copy:tr('Um buscador local de passagens que reúne quatro fontes e mostra a idade das tarifas quando disponível. A demonstração funciona sem chaves de API.','A local flight search tool combining four sources and showing the age of fares when available. The demo works without API keys.'),
   stack:'React · Node.js · APIs',img:'juncao-eva.png',tone:'#c8d8e0',links:[[tr('Ver a junção','Try the merge'),'/eva/'+(en?'?lang=en':'')],[tr('Vídeo de 45 s','45s demo (PT)'),'/assets/eva-demo.mp4'],[source,repo+'eva-flights']]},
  {id:'dungeon-alchemist-mcp',cat:'auto',area:tr('Ferramentas','Tooling'),title:'Dungeon Alchemist MCP',
   copy:tr('Integrei comandos em linguagem natural a um editor de mapas. O sistema relê o arquivo depois de salvar e verifica se a cena corresponde ao pedido.','I connected natural-language commands to a map editor. After saving, the tool reads the file back and checks the scene against the request.'),
   stack:'Python · C# · MCP',tone:'#e9c9af',diagram:['MCP Server','Prompt → Python → C# → Map'],links:[[tr('Vídeo de 68 s','68s demo'),'https://drive.google.com/file/d/1XWy5Qg8_aGuIpLukzWZnooe488D5ud2G/view'],[details,tech('#dungeon-alchemist-mcp')]]},
  {id:'hope-alivios',cat:'web',area:tr('Saúde','Healthcare'),title:'Hope Fisioterapia',
   copy:tr('Organizei os tratamentos, as informações de atendimento e o caminho até o agendamento em um site pensado para quem busca fisioterapia pelo celular.','A mobile-friendly physiotherapy site where visitors can compare treatments, find practice information and request an appointment.'),
   stack:'Next.js · TypeScript',img:'hope.jpg',tone:'#dad3c9',links:[[demo,'https://hopefisioterapia.netlify.app/']]},
  {id:'wilton-bjj',cat:'web',area:tr('Esportes','Sports'),title:'Wilton BJJ',
   copy:tr('Uma página bilíngue apresenta a trajetória de um professor de jiu-jítsu e facilita o contato de alunos interessados em aulas.','A bilingual website that introduces a jiu-jitsu instructor and helps prospective students get in touch about classes.'),
   stack:'Web · PT / EN',img:'wilton.jpg',tone:'#cfcabc',links:[[demo,'https://portfolio-wilton.netlify.app/']]}
];
const dialog=$('dialog');
const enlargedImage=new Image();
const cards=projects.map((p,i)=>{
  const card=document.createElement('article');
  card.id=p.id;
  const preview=p.img?
    `<button class="art" aria-label="${tr('Ampliar','Enlarge')} ${p.title}"><img src="assets/img/${p.img}" alt="${p.title}" loading="lazy"><span class="zoom" aria-hidden="true">⤢</span></button>`:
    `<div class="art"><div class="diagram"><i>RB / ${String(i+1).padStart(2,'0')}</i><br><strong>${p.diagram[0]}</strong><br>${p.diagram[1]}</div></div>`;
  card.style.setProperty('--tone',p.tone);
  card.innerHTML=preview+`<div class="meta"><span>${p.area}</span><span>${p.stack}</span></div><h3>${p.title}</h3><p>${p.copy}</p><div class="links">${p.links.map(([name,url])=>`<a href="${url}">${name} ↗</a>`).join('')}</div>`;
  if(p.img)card.querySelector('button').onclick=()=>{
    const image=enlargedImage;
    image.alt=p.title;image.src=card.querySelector('img').src;
    dialog.append(image);dialog.setAttribute('aria-label',p.title);dialog.showModal();dialog.scrollTop=0;
  };
  $('#projects-grid').append(card);
  return card;
});
dialog.onclick=e=>{if(e.target.tagName!=='IMG')dialog.close()};
let filter='all',expanded=false;
const normalize=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
function render(){
  const query=normalize($('#query').value.trim());
  let count=0;
  document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(filter===b.dataset.filter)));
  cards.forEach((el,i)=>{
    const match=(filter==='all'||projects[i].cat===filter)&&normalize(el.textContent).includes(query);
    if(match)count++;
    el.hidden=!match||(!expanded&&!query&&filter==='all'&&i>=4);
  });
  $('#empty').hidden=count!==0;
  $('#more').hidden=count<=4||!!query||filter!=='all';
  $('#more').textContent=expanded?tr('Mostrar menos ↑','Show less ↑'):tr('Mostrar os '+projects.length+' projetos ↓','Show all '+projects.length+' projects ↓');
}
document.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{filter=b.dataset.filter;render()});
$('#more').onclick=()=>{expanded=!expanded;render();if(!expanded)$('#projetos').scrollIntoView()};
$('#query').oninput=render;
$('#search').onclick=()=>{
  const field=$('#query');field.hidden=!field.hidden;
  $('#search').setAttribute('aria-expanded',String(!field.hidden));
  if(field.hidden){field.value='';render()}else field.focus();
};
function deepLink(){
  const i=projects.findIndex(p=>'#'+p.id===location.hash);
  if(i>=0){
    expanded=true;filter='all';$('#query').value='';render();cards[i].scrollIntoView();
  }
}
render();deepLink();
window.addEventListener('hashchange',deepLink);
function languageLinks(){
  document.querySelectorAll('.lang a').forEach(a=>{
    const url=new URL(location.href);
    const code=a.lang.slice(0,2);
    url.searchParams.set('lang',code);
    a.href=url.href;
    if(code===(en?'en':'pt'))a.setAttribute('aria-current','page');
  });
}
languageLinks();window.addEventListener('hashchange',languageLinks);
$('#theme').addEventListener('click',languageLinks);
$('#copy').onclick=async()=>{
  try{
    await navigator.clipboard.writeText($('.mail').textContent);
    $('#copy').textContent=tr('Copiado!','Copied!');
    setTimeout(()=>$('#copy').textContent=tr('Copiar e-mail','Copy email'),2200);
  }catch{
    window.getSelection().selectAllChildren($('.mail'));
    $('#copy').textContent=tr('Selecione e copie','Select and copy');
  }
};
