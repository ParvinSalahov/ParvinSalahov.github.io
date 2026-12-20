const $=s=>document.querySelector(s), icons={up:'M5 19 19 5M6 5h13v13',down:'M12 4v16m-7-7 7 7 7-7',left:'M20 12H4m7-7-7 7 7 7',right:'M4 12h16m-7-7 7 7-7 7',download:'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',menu:'M4 8h16M4 16h16',mail:'M2 5h20v14H2zM2 6l10 8 10-8',pin:'M20 10q0 5-8 12-8-7-8-12a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',in:'M3 8h4v13H3zM3 4a2 2 0 1 0 4 0 2 2 0 1 0-4 0M10 8h4v2c2-4 8-3 8 3v8h-4v-7c0-4-4-4-4 0v7h-4z',git:'M9 22v-4c-4 1-4-2-6-2m12 6v-4q0-1-.8-2c4-.5 6.8-2 6.8-7q0-2-2-4 .5-2 0-3-2 0-4 1a16 16 0 0 0-6 0Q7 2 5 2q-.5 1 0 3-2 2-2 4c0 5 2.8 6.5 6.8 7q-.8 1-.8 2'}
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+icons[k]+'"/></svg>'
document.querySelectorAll('[data-i]').forEach(i=>i.outerHTML=icon(i.dataset.i))
try{document.documentElement.classList.toggle('dark',localStorage.theme==='dark')}catch{}
$('#theme').onclick=()=>{let dark=document.documentElement.classList.toggle('dark');try{localStorage.theme=dark?'dark':'light'}catch{}}
$('.menu').onclick=()=>$('.menu').setAttribute('aria-expanded',$('nav').classList.toggle('open'))
$('header').addEventListener('click',e=>{if(e.target.closest('a')){$('nav').classList.remove('open');$('.menu').setAttribute('aria-expanded','false')}})
function active(){let links=[...document.querySelectorAll('nav a')],a=links.filter(l=>$(l.hash).getBoundingClientRect().top<160).pop();links.forEach(l=>l.classList.toggle('active',l===a))}
addEventListener('scroll',active);active()
$('#copy').onclick=async function(){try{await navigator.clipboard.writeText('salahovprvin9@gmail.com');this.textContent='Email copied';setTimeout(()=>this.textContent='Copy email',2000)}catch{prompt('Copy email address','salahovprvin9@gmail.com')}}
const tags=s=>s.split('|').map(t=>'<span>'+t+'</span>').join('')
$('#skills').innerHTML=tags('Python|SQL|Java|C|PHP|JavaScript|Pandas|NumPy|scikit-learn|LangChain|MySQL|SQL Server|Oracle SQL|MongoDB|Git|Jupyter|Tableau')
const categories=['All','AI / ML','Data Science','Software']
const work=[
[1,'Fashion Recommender','Deep learning · Personalization','deep-learning-final-project','Our team studied how to recommend clothing to both new and returning shoppers. We retrieve 200 candidates with FAISS and rank them to select 12. When a shopper has no history or preferences, the system falls back to trending items. We used H&M data for academic experiments and a synthetic catalog for the public demo.','Two-tower model|FAISS|Ranking','https://wearelan.store/lab'],
[1,'Smart Feedback Analyzer','Natural language processing · Analytics','smart-feedback-analyzer','I built a dashboard that classifies customer feedback in Azerbaijani and English. Character patterns help the model handle spelling variations and Azerbaijani suffixes. Bilingual keyword rules flag topics like price and delivery. The prototype trains on 54 hand-written examples.','Python|Streamlit|TF-IDF|Logistic regression','https://smart-feedback-analyzer-onke3rsmbqglwx4texiboo.streamlit.app/'],
[2,'Baku Bus Forecast','Time series · Public transport','bus_data_random_forest','Could a Random Forest predict daily passengers by route more accurately than last week’s count? On the test set, the model missed by 766.5 passengers on average. Using the same weekday from the previous week reduced that error to 674.9. For this dataset, the simpler forecast won.','Random Forest|Python|MAE'],
[3,'Smart Lost & Found','Software engineering · Computer vision','SWE-final-proj','Our team built a service to match lost items with found ones. It validates images, extracts descriptions with a vision-language model and compares embeddings. The batch pipeline limits how many requests can run at once.','Python|Docker|Embeddings|Async I/O'],
[1,'RAG Document Assistant','Generative AI · Search','rag-document-assistant','I built a document question-answering tool during my DevJoint internship. It retrieves relevant text from a vector database and supplies those passages to a language model as context for its answer.','LangChain|ChromaDB|GPT-4o mini'],
[2,'Population of Azerbaijan','Data visualization · Demographics','population-analysis','I used official population data to explore how Azerbaijan’s population has grown, how the urban share has changed and how the population is distributed by gender. The notebook combines charts with statistical forecasts.','Jupyter|Python|Statistics']]
function cover(canvas,i){
canvas.width=840;canvas.height=510;let c=canvas.getContext('2d');c.fillStyle=['#22221f','#ff572e','#dddcd3','#cbdaec','#302847','#c9e4d5'][i];c.fillRect(0,0,840,510);c.translate(420,255)
for(let j=0;j<90;j++){c.save();c.strokeStyle=['#eedfc4','#ffe4c9','#20201f','#123f6c','#cec2ff','#15645a'][i];c.lineWidth=2;c.beginPath()
if(i===0){c.rotate(j*.024);c.ellipse(0,0,340-j*1.5,75+j*.72,0,0,7)}
if(i===1||i===5){for(let x=-430;x<440;x+=5)c.lineTo(x,(j-45)*4+Math.sin(x*.009+j*.048)*130+Math.cos(x*.017-j*.025)*58)}
if(i===2){c.rotate(-.45);c.lineWidth=6;c.strokeStyle=j%4?'#282825':'#f44821';c.moveTo(-600,j*22-990);c.bezierCurveTo(190,j*22-990,-190,j*22-650,600,j*22-650)}
if(i===3){c.rotate(j*.025);c.rect(-220+j,-220+j,440-j*2,440-j*2)}
if(i===4){c.rotate(j*.07);c.ellipse(130,0,120,50,0,0,7)}
c.stroke();c.restore()}}
function render(n){
$('.filter').innerHTML=categories.map((k,i)=>'<button class="'+(n===i?'on':'')+'" aria-pressed="'+(n===i)+'">'+k+'</button>').join('')
document.querySelectorAll('.filter button').forEach((b,i)=>b.onclick=()=>{render(i);$('.filter .on').focus({preventScroll:true})})
$('.cards').replaceChildren()
work.forEach(([cat,title,sub,repo,desc,stack,demo],i)=>{
if(n&&n!==cat)return
let b=document.createElement('button');b.className='card';b.innerHTML='<canvas aria-hidden="true"></canvas><h3>'+title+icon('up')+'</h3><p>'+sub+'</p>';cover(b.firstChild,i);$('.cards').append(b)
b.onclick=()=>{$('#detail').innerHTML='<div class="eyebrow">'+categories[cat]+'</div><h2>'+title+'</h2><p>'+desc+'</p><div class="tags">'+tags(stack)+'</div><div class="actions"><a class="pill black" href="https://github.com/ParvinSalahov/'+repo+'">GitHub '+icon('up')+'</a>'+(demo?'<a class="pill primary" href="'+demo+'">Live demo '+icon('up')+'</a>':'')+'</div>';$('dialog').showModal()}})
}
render(0)
$('dialog').onclick=e=>{if(e.target===$('dialog')&&!e.target.matches(':hover'))e.target.close()}
document.querySelectorAll('a[href^="https"]').forEach(a=>{a.target='_blank';a.rel='noopener'})
