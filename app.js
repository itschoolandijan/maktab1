const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const LS={g:k=>{try{return localStorage.getItem(k)}catch(e){return null}},s:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
const LG=['uz','ru','en'];let li=Math.max(0,LG.indexOf(LS.g('lang')));
const T={
n1:['Bosh sahifa','Главная','Home'],n2:['Maktab haqida','О школе','About'],n3:['Ma’muriyat','Администрация','Administration'],n4:['O‘qituvchilar','Учителя','Teachers'],
n5:['Sinflar','Классы','Classes'],n6:['Yangiliklar','Новости','News'],n7:['Galereya','Галерея','Gallery'],n8:['Aloqa','Контакты','Contact'],
h1:['Kelajak shu yerdan boshlanadi','Будущее начинается здесь','The future starts here'],
h2:['14-maktab — sifatli ta’lim, zamonaviy sharoit va g‘amxo‘r jamoa.','Школа №14 — качественное образование, современные условия и заботливый коллектив.','School No. 14 — quality education, modern facilities and a caring team.'],
cta:['Maktab haqida','Узнать больше','Learn more'],
s_a:['Maktab haqida','О школе','About the school'],s_ad:['Ma’muriyat','Администрация','Administration'],s_t:['O‘qituvchilar','Наши учителя','Our teachers'],
s_c:['Sinflar va fanlar','Классы и предметы','Classes & subjects'],s_n:['Yangiliklar','Новости','News'],s_g:['Galereya','Галерея','Gallery'],s_co:['Aloqa','Контакты','Contact'],
st1:['O‘quvchilar','Учеников','Students'],st2:['O‘qituvchilar','Учителей','Teachers'],st3:['Sinfxonalar','Классов','Classrooms'],st4:['Ta’lim yo‘nalishlari','Направлений','Study areas'],
f_name:['Ismingiz','Ваше имя','Your name'],f_mail:['Elektron pochta','Электронная почта','Email'],f_msg:['Xabaringiz','Ваше сообщение','Your message'],send:['Yuborish','Отправить','Send'],
e1:['Ism kamida 2 ta harf','Имя минимум 2 символа','Name: at least 2 characters'],e2:['Email noto‘g‘ri','Неверный email','Invalid email'],e3:['Xabar kamida 10 ta belgi','Сообщение минимум 10 символов','Message: at least 10 characters'],
ok:['Rahmat! Xabaringiz qabul qilindi.','Спасибо! Сообщение принято.','Thank you! Your message was received.'],
ph_s:['Qidiruv...','Поиск...','Search...'],nores:['Hech narsa topilmadi','Ничего не найдено','Nothing found'],
addr:['Toshkent, O‘zbekiston (manzilni kiriting)','Ташкент, Узбекистан (укажите адрес)','Tashkent, Uzbekistan (add address)'],
exp:['Tajriba','Стаж','Experience'],yrs:['yil','лет','years'],
bio:['{n} — {s} fani o‘qituvchisi. O‘quvchilarga bilim berish va ularning iqtidorini ochishga e’tibor qaratadi.','{n} — учитель предмета «{s}». Помогает ученикам раскрыть свои таланты.','{n} teaches {s}. Helps students gain knowledge and discover their talents.']};
const A=[['📜',['Maktab tarixi','История школы','School history'],['Maktab o‘n yillar davomida minglab o‘quvchilarni tarbiyalab kelmoqda.','Школа десятилетиями воспитывает тысячи учеников.','The school has educated thousands of students for decades.']],
['🎯',['Asosiy maqsad','Главная цель','Our mission'],['Bilimli, odobli va ijodkor yoshlarni tarbiyalash.','Воспитание образованной, нравственной и творческой молодёжи.','Raising educated, ethical and creative young people.']],
['⭐',['Ta’lim sifati','Качество обучения','Education quality'],['Malakali ustozlar va zamonaviy metodikalar.','Опытные учителя и современные методики.','Skilled teachers and modern methods.']],
['🏗️',['Sharoitlar','Условия','Facilities'],['Qulay, xavfsiz va yorug‘ muhit.','Удобная, безопасная и светлая среда.','A comfortable, safe and bright environment.']],
['🖥️',['Zamonaviy sinfxonalar','Современные классы','Modern classrooms'],['Proyektor va interaktiv texnikalar bilan jihozlangan.','Оснащены проекторами и интерактивной техникой.','Equipped with projectors and interactive tech.']],
['📖',['Kutubxona','Библиотека','Library'],['Minglab kitoblar va o‘qish zali.','Тысячи книг и читальный зал.','Thousands of books and a reading room.']],
['🏀',['Sport zali','Спортзал','Sports hall'],['Jismoniy tarbiya va musobaqalar uchun keng zal.','Просторный зал для спорта и соревнований.','A spacious hall for sports and contests.']],
['💻',['Kompyuter xonalari','Компьютерные классы','Computer rooms'],['Zamonaviy kompyuterlar va internet.','Современные компьютеры и интернет.','Modern computers and internet.']]];
const AD=[['Direktor','Директор','Principal','Alisher Karimov'],['O‘quv ishlari bo‘yicha o‘rinbosar','Зам. по учебной работе','Deputy for academics','Ruslan Rashidovich'],['Ma’naviyat bo‘yicha o‘rinbosar','Зам. по воспитательной работе','Deputy for student affairs','Ruslan Rashidovich']];
const S=[['➗',['Matematika🏫','Математика🏫','Mathematics🏫'],['Mantiqiy fikrlash va hisoblash ko‘nikmalari.','Логика и вычислительные навыки.','Logic and calculation skills.']],
['💻',['Informatika💻','Информатика💻','Computer Science💻'],['Dasturlash va raqamli savodxonlik.','Программирование и цифровая грамотность.','Programming and digital literacy.']],
['🇬🇧',['Ingliz tili GB','Английский язык GB','English GB'],['Gapirish, yozish va tinglash.','Речь, письмо и аудирование.','Speaking, writing and listening.']],
['📝',['Ona tili📖','Родной язык📖','Native language📖'],['Imlo, nutq va til madaniyati.','Орфография, речь и культура языка.','Spelling, speech and language culture.']],
['📚',['Adabiyot📕','Литература📕','Literature📕'],['Badiiy asarlar va ijodiy tahlil.','Художественные произведения и анализ.','Literary works and analysis.']],
['⚛️',['Fizika⚛️','Физика⚛️','Physics⚛️'],['Tabiat qonunlari va tajribalar.','Законы природы и опыты.','Laws of nature and experiments.']],
['🔬',['Kimyo🔬','Химия🔬','Chemistry🔬'],['Moddalar va ularning xossalari.','Вещества и их свойства.','Substances and their properties.']],
['🌱',['Biologiya🌱','Биология🌱','Biology🌱'],['Tirik tabiat va inson organizmi.','Живая природа и организм человека.','Living nature and the human body.']],
['🏛️',['Tarix🏛️','История🏛️','History🏛️'],['O‘tmish saboqlari va jahon tarixi.','Уроки прошлого и мировая история.','Lessons of the past and world history.']],
['🌍',['Geografiya🌍','География🌍','Geography🌍'],['Yer, iqlim va mamlakatlar.','Земля, климат и страны.','Earth, climate and countries.']],
['⚽',['Jismoniy tarbiya⚽','Физкультура⚽','Physical education⚽'],['Sog‘lom turmush va sport.','Здоровый образ жизни и спорт.','Healthy lifestyle and sport.']]];
const TC=[['Sherfiddinova Mayre',0,15],['Alijonova Gavxaroy',1,8],['Abdumajidova Dilobar',2,12],['Xo`jamberdiyeva Shaxloxon',3,20],['Mo`minova Barchinoy',5,10],['Raximova Xurshida',6,14],['Xolmirzayeva Turg`unoy',8,17],['Raximova Nargiza',7,9]];
const N=[['🏆','2026-11-20',['Matematika olimpiadasida g‘alaba','Победа на олимпиаде по математике','Victory at the Math Olympiad'],['Maktabimiz o‘quvchilari tuman olimpiadasida birinchi o‘rinni egalladi.','Ученики школы заняли первое место на районной олимпиаде.','Our students took first place at the district olympiad.']],
['🎉','2026-11-05',['Bilimlar bayrami','Праздник знаний','Knowledge Day'],['Yangi o‘quv yili tantanali tadbir bilan boshlandi.','Новый учебный год начался с торжественного мероприятия.','The new school year began with a festive event.']],
['⚽','2026-10-18',['Futbol musobaqasi','Футбольный турнир','Football tournament'],['Maktablararo futbol turnirida jamoamiz finalga chiqdi.','Наша команда вышла в финал межшкольного турнира.','Our team reached the inter-school final.']],
['🔬','2026-10-02',['Ilmiy loyihalar ko‘rgazmasi','Выставка научных проектов','Science fair'],['O‘quvchilar o‘zlarining ixtirolarini taqdim etishdi.','Ученики представили свои изобретения.','Students presented their inventions.']],
['💯','2026-09-15',['O‘quvchi yutug‘i','Достижение ученика','Student achievement'],['10-sinf o‘quvchisi ingliz tili tanlovida g‘olib bo‘ldi.','Ученик 10 класса победил в конкурсе по английскому.','A 10th grader won the English contest.']]];
const GL=[['Maktab','Школа','School'],['Sinfxona','Класс','Classroom'],['Tadbir','Мероприятие','Event'],['Sport','Спорт','Sport'],['Faoliyat','Занятия','Activities']];
const G=[['🏫',0],['🖥️',1],['🎭',2],['🏀',3],['🔬',4],['📖',1],['🏆',2],['⚽',3]];
const t=k=>T[k][li],L=a=>a[li],hue=i=>`style="--h:${(i*47)%360}"`;
function render(){
 document.documentElement.lang=LG[li];
 $$('[data-i]').forEach(e=>e.textContent=t(e.dataset.i));
 $$('[data-ph]').forEach(e=>e.placeholder=t(e.dataset.ph));
 const C=(i,c,h)=>`<div class="card glass rv" data-k="${i}" ${hue(i)}>${h}</div>`;
 $('#aboutG').innerHTML=A.map((a,i)=>C('a'+i,0,`<div class="em">${a[0]}</div><h3>${L(a[1])}</h3><p>${L(a[2])}</p>`)).join('');
 $('#stats').innerHTML=[[1000,'+','st1'],[50,'+','st2'],[30,'+','st3'],[10,'+','st4']].map(s=>`<div class="stat rv"><b data-n="${s[0]}">0</b><span>${t(s[2])}</span></div>`).join('');
 $('#adminG').innerHTML=AD.map((a,i)=>C('d'+i,0,`<div class="ph" ${hue(i+3)}>👤</div><h3>${a[3]}</h3><p>${L(a)}</p>`)).join('');
 $('#teachG').innerHTML=TC.map((a,i)=>C('t'+i,0,`<div class="ph" ${hue(i)}>${i%2?'👩':'👩'}</div><h3>${a[0]}</h3><p>${L(S[a[1]][1])}</p><p>${t('exp')}: ${a[2]} ${t('yrs')}</p>`)).join('');
 $('#subjG').innerHTML=S.map((a,i)=>C('s'+i,0,`<div class="em">${a[0]}</div><h3>${L(a[1])}</h3><p>${L(a[2])}</p>`)).join('');
 $('#newsG').innerHTML=N.map((a,i)=>C('n'+i,0,`<div class="ph" ${hue(i+5)}>${a[0]}</div><small style="color:inherit;opacity:.7">${a[1]}</small><h3>${L(a[2])}</h3><p>${L(a[3])}</p>`)).join('');
 $('#galG').innerHTML=G.map((a,i)=>C('g'+i,0,`<div class="ph" ${hue(i+9)}>${a[0]}</div><p>${L(GL[a[1]])}</p>`)).join('');
 $$('.card').forEach(e=>{e.onclick=()=>open(e.dataset.k);io.observe(e)});$$('.stat').forEach(e=>io.observe(e));
 $('#nores').hidden=true;search();
}
const mb=h=>{$('#mb').innerHTML=h;$('#modal').classList.add('on')};
function open(k){const i=+k.slice(1),c=k[0];
 if(c=='a')mb(`<div class="em" style="font-size:60px">${A[i][0]}</div><h2>${L(A[i][1])}</h2><p>${L(A[i][2])}</p>`);
 if(c=='d')mb(`<div class="ph">👤</div><h2>${AD[i][3]}</h2><p>${L(AD[i])}</p>`);
 if(c=='t'){const a=TC[i];mb(`<div class="ph" ${hue(i)}>${i%2?'👩‍🏫':'👨‍🏫'}</div><h2>${a[0]}</h2><p><b>${L(S[a[1]][1])}</b> · ${t('exp')}: ${a[2]} ${t('yrs')}</p><p>${t('bio').replace('{n}',a[0]).replace('{s}',L(S[a[1]][1]))}</p>`)}
 if(c=='s')mb(`<div class="em" style="font-size:60px">${S[i][0]}</div><h2>${L(S[i][1])}</h2><p>${L(S[i][2])}</p>`);
 if(c=='n')mb(`<div class="ph" ${hue(i+5)}>${N[i][0]}</div><small style="color:inherit">${N[i][1]}</small><h2>${L(N[i][2])}</h2><p>${L(N[i][3])}</p>`);
 if(c=='g')mb(`<div class="ph" ${hue(i+9)}>${G[i][0]}</div><p>${L(GL[G[i][1]])}</p>`);
}
$('#mx').onclick=()=>$('#modal').classList.remove('on');
$('#modal').onclick=e=>{if(e.target.id=='modal')e.target.classList.remove('on')};
addEventListener('keydown',e=>{if(e.key=='Escape')$('#modal').classList.remove('on')});
// scroll reveal + counters
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add('on');io.unobserve(e.target);
 const b=e.target.querySelector('[data-n]');if(b){const n=+b.dataset.n,s=performance.now();(function f(x){const p=Math.min((x-s)/1800,1);b.textContent=Math.floor(n*p)+(p==1?'+':'');if(p<1)requestAnimationFrame(f)})(s)}}),{threshold:.15});
$$('.rv').forEach(e=>io.observe(e));
// 3D tilt
document.addEventListener('mousemove',e=>{const c=e.target.closest&&e.target.closest('.card');$$('.card').forEach(x=>{if(x!==c)x.style.transform=''});
 if(!c)return;const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
 c.style.transform=`perspective(700px) rotateY(${x*14}deg) rotateX(${-y*14}deg) translateY(-6px)`});
// search
function search(){const q=$('#q').value.trim().toLowerCase();let first=null,n=0;
 $$('.card').forEach(c=>{const m=!q||c.textContent.toLowerCase().includes(q);c.style.display=m?'':'none';if(m&&q){n++;first=first||c}});
 $('#nores').hidden=!(q&&!n);if(first)first.scrollIntoView({behavior:'smooth',block:'center'})}
$('#q').oninput=search;
// language, theme, menu
$('#lang').value=LG[li];$('#lang').onchange=e=>{li=LG.indexOf(e.target.value);LS.s('lang',LG[li]);render()};
function theme(m){document.documentElement.dataset.theme=m;$('#th').textContent=m=='dark'?'☀️':'🌙';LS.s('theme',m)}
theme(LS.g('theme')||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'));
$('#th').onclick=()=>theme(document.documentElement.dataset.theme=='dark'?'light':'dark');
$('#bg').onclick=()=>$('#nav').classList.toggle('on');
$$('#nav a').forEach(a=>a.onclick=()=>$('#nav').classList.remove('on'));
// top button + preloader
addEventListener('scroll',()=>$('#top').classList.toggle('on',scrollY>500));
$('#top').onclick=()=>scrollTo({top:0,behavior:'smooth'});
addEventListener('load',()=>setTimeout(()=>$('#pre').classList.add('off'),500));
// form validation
$('#form').onsubmit=e=>{e.preventDefault();
 const v=[$('#fn').value.trim().length>=2,/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test($('#fe').value.trim()),$('#fm').value.trim().length>=10];
 v.forEach((o,i)=>$('#e'+(i+1)).textContent=o?'':t('e'+(i+1)));
 $('#ok').textContent=v.every(Boolean)?t('ok'):'';if(v.every(Boolean))e.target.reset()};
render();
