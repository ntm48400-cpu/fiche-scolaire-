
// ==========================================
// EDUGEN AI — CORE ENGINE
// SQLite + Education Engine
// ==========================================

let db;
let quizIndex = 0;
let quizScore = 0;
let currentQuiz = [];
let cards = [];
let cardIndex = 0;
let exercise = null;
let currentLesson = null;

const courses = [
{
 subject:"Mathématiques", title:"Les fractions",
 levels:["Primaire","Collège"],
 description:"Comprendre, comparer et calculer avec les fractions.",
 content:`Une fraction représente une partie d'un tout.
Elle comporte un numérateur (en haut) et un dénominateur (en bas).
Exemple : 3/4 signifie trois parts sur quatre.
Pour additionner deux fractions de même dénominateur, on additionne les numérateurs.
Exemple : 1/5 + 2/5 = 3/5.
Pour comparer deux fractions de même dénominateur, on compare les numérateurs.`,
 summary:"Numérateur en haut, dénominateur en bas. Avec le même dénominateur, on additionne les numérateurs.",
 questions:[
 ["Que représente 1/2 ?","Une moitié","Un tiers","Un quart",0],
 ["Combien vaut 1/4 + 2/4 ?","1/4","3/4","3/8",1],
 ["Dans 3/5, quel est le dénominateur ?","3","5","8",1]
 ],
 cards:[
 ["Qu'est-ce qu'un numérateur ?","Le nombre situé au-dessus de la barre de fraction."],
 ["Qu'est-ce qu'un dénominateur ?","Le nombre situé sous la barre de fraction."],
 ["Combien font 2/6 + 3/6 ?","5/6"]
 ]
},
{
 subject:"Français",title:"Les classes grammaticales",
 levels:["Primaire","Collège"],
 description:"Identifier les différentes natures de mots.",
 content:`Les mots appartiennent à différentes classes grammaticales.
Le nom désigne une personne, un animal ou une chose.
Le verbe exprime une action ou un état.
L'adjectif donne une précision sur un nom.
Le déterminant accompagne un nom.
Le pronom remplace un nom ou un groupe nominal.
L'adverbe précise le sens d'un verbe, d'un adjectif ou d'un autre adverbe.`,
 summary:"Nom : désigne. Verbe : action ou état. Adjectif : précise. Déterminant : accompagne.",
 questions:[
 ["Quel mot est un verbe ?","Maison","Courir","Bleu",1],
 ["Quelle est la nature de 'rapidement' ?","Adverbe","Nom","Déterminant",0],
 ["Quel mot accompagne le nom ?","Déterminant","Verbe","Adjectif",0]
 ],
 cards:[
 ["Qu'est-ce qu'un nom ?","Un mot qui désigne une personne, un animal, un lieu ou une chose."],
 ["Qu'est-ce qu'un verbe ?","Un mot qui exprime une action ou un état."],
 ["À quoi sert un adjectif ?","À donner une précision sur un nom."]
 ]
},
{
 subject:"Histoire",title:"La Révolution française",
 levels:["Collège"],
 description:"Comprendre les grandes transformations de 1789.",
 content:`La Révolution française commence en 1789.
Elle transforme profondément la société française.
La Déclaration des droits de l'homme et du citoyen est adoptée en août 1789.
Elle affirme notamment les principes de liberté et d'égalité devant la loi.
La monarchie est abolie en 1792 et la République est proclamée.`,
 summary:"1789 : début de la Révolution. Août 1789 : Déclaration des droits. 1792 : République.",
 questions:[
 ["En quelle année commence la Révolution française ?","1789","1792","1815",0],
 ["Quel texte est adopté en août 1789 ?","Code civil","Déclaration des droits de l'homme et du citoyen","Constitution de 1958",1],
 ["Quand la République est-elle proclamée ?","1789","1792","1804",1]
 ],
 cards:[
 ["Début de la Révolution française ?","1789."],
 ["Quel texte est adopté en août 1789 ?","La Déclaration des droits de l'homme et du citoyen."],
 ["Quand la République est-elle proclamée ?","1792."]
 ]
},
{
 subject:"Sciences",title:"Le système solaire",
 levels:["Primaire","Collège"],
 description:"Découvrir le Soleil et les planètes.",
 content:`Le système solaire est constitué du Soleil et des objets qui gravitent autour de lui.
Il comprend huit planètes.
Dans l'ordre à partir du Soleil : Mercure, Vénus, Terre, Mars, Jupiter, Saturne, Uranus et Neptune.
La Terre possède un satellite naturel : la Lune.
Le Soleil est une étoile qui produit sa propre lumière.`,
 summary:"8 planètes : Mercure, Vénus, Terre, Mars, Jupiter, Saturne, Uranus, Neptune.",
 questions:[
 ["Combien existe-t-il de planètes dans le système solaire ?","7","8","9",1],
 ["Quelle est l'étoile du système solaire ?","La Lune","La Terre","Le Soleil",2],
 ["Quelle planète est notre planète ?","Mars","Terre","Vénus",1]
 ],
 cards:[
 ["Combien de planètes ?","Huit."],
 ["Quelle est l'étoile du système solaire ?","Le Soleil."],
 ["Quel est l'ordre des planètes ?","Mercure, Vénus, Terre, Mars, Jupiter, Saturne, Uranus, Neptune."]
 ]
},
{
 subject:"Anglais",title:"Les bases de l'anglais",
 levels:["Primaire","Collège"],
 description:"Vocabulaire et phrases essentielles.",
 content:`Les pronoms personnels sujets sont :
I : je
You : tu ou vous
He : il
She : elle
It : il ou elle pour une chose ou un animal
We : nous
They : ils ou elles.
Le verbe TO BE signifie être.
I am, you are, he is, she is, we are, they are.`,
 summary:"I am = je suis. You are = tu es. He is = il est. We are = nous sommes.",
 questions:[
 ["Comment traduire 'I am' ?","Je suis","Tu es","Il est",0],
 ["Que signifie 'They' ?","Nous","Ils ou elles","Vous",1],
 ["Comment traduire 'She is' ?","Elle est","Il est","Je suis",0]
 ],
 cards:[
 ["I am","Je suis."],
 ["You are","Tu es / Vous êtes."],
 ["They","Ils ou elles."]
 ]
}
];

const extraExercises = {
 "Mathématiques":[
  {q:"Combien font 7 × 8 ?",a:["54","56","64"],correct:1,explain:"7 × 8 = 56."},
  {q:"Combien font 45 + 27 ?",a:["62","72","82"],correct:1,explain:"45 + 27 = 72."},
  {q:"Combien font 100 ÷ 4 ?",a:["20","25","40"],correct:1,explain:"100 ÷ 4 = 25."}
 ],
 "Français":[
  {q:"Quel est le pluriel de cheval ?",a:["Chevals","Chevaux","Chevales"],correct:1,explain:"Le pluriel de cheval est chevaux."},
  {q:"Quelle est la nature de 'joli' ?",a:["Nom","Verbe","Adjectif"],correct:2,explain:"Joli est un adjectif qualificatif."}
 ],
 "Sciences":[
  {q:"Quelle planète est la plus proche du Soleil ?",a:["Mercure","Terre","Mars"],correct:0,explain:"Mercure est la première planète du système solaire."},
  {q:"Quel gaz les plantes absorbent-elles pour la photosynthèse ?",a:["Oxygène","Dioxyde de carbone","Azote"],correct:1,explain:"Les plantes absorbent du dioxyde de carbone."}
 ]
};

function escapeHTML(s){
 return String(s).replace(/[&<>"']/g,c=>({
 "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
 }[c]));
}

function record(type,detail,points=0){
 if(!db)return;
 db.run(
 "INSERT INTO activity(type,detail,points,date) VALUES(?,?,?,?)",
 [type,detail,points,new Date().toLocaleString("fr-FR")]
 );
 saveDB();
 updateDashboard();
}

function saveDB(){
 if(!db)return;
 try{
 localStorage.setItem("edugen_sqlite",
 JSON.stringify(Array.from(db.export())));
 }catch(e){
 console.warn("Stockage indisponible",e);
 }
}

async function initDatabase(){
 if(!window.initSqlJs){
 document.getElementById("dbInfo").textContent="SQLite indisponible. Vérifie ta connexion internet.";
 return;
 }
 try{
 const SQL=await initSqlJs({
 locateFile:file=>"https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.10.3/"+file
 });
 const saved=localStorage.getItem("edugen_sqlite");
 db=saved?new SQL.Database(new Uint8Array(JSON.parse(saved))):new SQL.Database();

 db.run(`CREATE TABLE IF NOT EXISTS activity(
 id INTEGER PRIMARY KEY AUTOINCREMENT,
 type TEXT, detail TEXT, points INTEGER, date TEXT
 )`);

 db.run(`CREATE TABLE IF NOT EXISTS notes(
 id INTEGER PRIMARY KEY AUTOINCREMENT,
 title TEXT, content TEXT, subject TEXT, date TEXT
 )`);

 db.run(`CREATE TABLE IF NOT EXISTS settings(
 key TEXT PRIMARY KEY, value TEXT
 )`);

 saveDB();
 updateDashboard();
 updateDBInfo();
 }catch(e){
 document.getElementById("dbInfo").textContent="Erreur SQLite : "+e.message;
 }
}

function query(sql){
 if(!db)return [];
 const result=db.exec(sql);
 if(!result.length)return [];
 return result[0].values.map(row=>{
  const obj={};
  result[0].columns.forEach((key,i)=>obj[key]=row[i]);
  return obj;
 });
}

// NAVIGATION
function navigate(page){
 document.querySelectorAll(".page").forEach(p=>p.classList.remove("active"));
 document.querySelectorAll(".nav").forEach(n=>n.classList.remove("active"));
 const target=document.getElementById(page);
 if(!target)return;
 target.classList.add("active");
 const nav=document.querySelector(`[data-page="${page}"]`);
 if(nav)nav.classList.add("active");
 document.getElementById("currentPage").textContent=nav?nav.textContent.trim():page;
 document.getElementById("sidebar").classList.remove("open");
 if(page==="courses")renderCourses();
 if(page==="progress")renderProgress();
 if(page==="exercises")newExercise();
}

document.querySelectorAll("[data-page]").forEach(b=>{
 b.addEventListener("click",()=>navigate(b.dataset.page));
});
document.querySelectorAll("[data-go]").forEach(b=>{
 b.addEventListener("click",()=>navigate(b.dataset.go));
});
document.getElementById("menu").onclick=()=>{
 document.getElementById("sidebar").classList.toggle("open");
};

// COURSES
function renderCourses(){
 const level=document.getElementById("level").value;
 const subject=document.getElementById("subject").value;
 const search=document.getElementById("courseSearch").value.toLowerCase();
 const filtered=courses.filter(c=>
 (c.levels.includes(level)) &&
 (subject==="Tous"||c.subject===subject) &&
 (c.title.toLowerCase().includes(search)||c.subject.toLowerCase().includes(search))
 );
 document.getElementById("courseList").innerHTML=filtered.map(c=>`
 <article class="course-card">
 <span class="tag">${escapeHTML(c.subject.toUpperCase())}</span>
 <h3>${escapeHTML(c.title)}</h3>
 <p>${escapeHTML(c.description)}</p>
 <button data-lesson="${escapeHTML(c.title)}">Consulter le cours →</button>
 </article>`).join("")||"<p>Aucun cours trouvé.</p>";

 document.querySelectorAll("[data-lesson]").forEach(b=>{
 b.onclick=()=>openLesson(b.dataset.lesson);
 });
 document.getElementById("lesson").classList.add("hidden");
}

function openLesson(title){
 const c=courses.find(x=>x.title===title);
 if(!c)return;
 currentLesson=c;
 const box=document.getElementById("lesson");
 box.classList.remove("hidden");
 box.innerHTML=`
 <span class="tag">${escapeHTML(c.subject)}</span>
 <h2>${escapeHTML(c.title)}</h2>
 <p>${escapeHTML(c.content).replace(/\n/g,"<br>")}</p>
 <h3>À retenir</h3>
 <p>${escapeHTML(c.summary)}</p>
 <button class="primary" id="lessonQuiz">Réviser avec un quiz</button>
 <button class="secondary" id="lessonPrint">Imprimer le cours</button>`;
 box.scrollIntoView({behavior:"smooth"});
 document.getElementById("lessonQuiz").onclick=()=>{
  document.getElementById("quizSubject").value=c.subject;
  navigate("quiz");
  startQuiz(c);
 };
 document.getElementById("lessonPrint").onclick=()=>window.print();
 record("Cours",c.title);
}

document.getElementById("subject").onchange=renderCourses;
document.getElementById("courseSearch").oninput=renderCourses;
document.getElementById("level").onchange=()=>{
 renderCourses();
 document.getElementById("genLevel").value=document.getElementById("level").value;
};

// GENERATOR
function generateSheet(){
 const topic=document.getElementById("genTopic").value.trim();
 const subject=document.getElementById("genSubject").value;
 const level=document.getElementById("genLevel").value;
 if(!topic){alert("Entre un thème.");return;}

 const match=courses.find(c=>
 c.subject===subject &&
 (c.title.toLowerCase().includes(topic.toLowerCase())||
 topic.toLowerCase().includes(c.title.toLowerCase()))
 );

 const title=match?match.title:topic;
 const content=match?match.content:
 `Thème : ${topic}\nMatière : ${subject}\nNiveau : ${level}\n\nCette fiche est un modèle de révision. Consulte les cours de la bibliothèque pour retrouver les notions détaillées de cette matière.`;

 const summary=match?match.summary:
 "À compléter avec les notions essentielles du cours.";

 const box=document.getElementById("sheet");
 box.classList.remove("hidden");
 box.innerHTML=`
 <span class="tag">FICHE DE RÉVISION · ${escapeHTML(level)}</span>
 <h2>${escapeHTML(title)}</h2>
 <p>${escapeHTML(content).replace(/\n/g,"<br>")}</p>
 <h3>Résumé essentiel</h3>
 <p>${escapeHTML(summary)}</p>
 <button class="primary" id="printSheet">Exporter en PDF</button>
 <button class="secondary" id="saveSheet">Sauvegarder dans SQL</button>`;
 document.getElementById("printSheet").onclick=()=>window.print();
 document.getElementById("saveSheet").onclick=()=>{
  db.run("INSERT INTO notes(title,content,subject,date) VALUES(?,?,?,?)",
  [title,content,subject,new Date().toLocaleString("fr-FR")]);
  saveDB();
  updateDBInfo();
  alert("Fiche sauvegardée !");
 };
 record("Fiche",title);
 box.scrollIntoView({behavior:"smooth"});
}
document.getElementById("generate").onclick=generateSheet;

// QUIZ
function startQuiz(course=null){
 const subject=document.getElementById("quizSubject").value;
 const selected=course||courses.find(c=>c.subject===subject);
 if(!selected)return;
 currentQuiz=selected.questions;
 quizIndex=0;
 quizScore=0;
 showQuestion();
}

function showQuestion(){
 const area=document.getElementById("quizArea");
 if(quizIndex>=currentQuiz.length){
 const score=quizScore;
 area.innerHTML=`
 <h2>Quiz terminé ! 🎉</h2>
 <h1>${score} / ${currentQuiz.length}</h1>
 <p>${Math.round(score/currentQuiz.length*100)}% de réussite</p>
 <button class="primary" id="restart">Recommencer</button>`;
 record("Quiz",document.getElementById("quizSubject").value,score*10);
 document.getElementById("restart").onclick=()=>startQuiz();
 return;
 }
 const q=currentQuiz[quizIndex];
 area.innerHTML=`
 <p>Question ${quizIndex+1} / ${currentQuiz.length}</p>
 <div class="question">${escapeHTML(q[0])}</div>
 ${q.slice(1,4).map((a,i)=>`
 <button class="answer" data-answer="${i}">${escapeHTML(a)}</button>
 `).join("")}
 <div id="feedback"></div>`;
 document.querySelectorAll("[data-answer]").forEach(b=>{
 b.onclick=()=>{
  const selected=Number(b.dataset.answer);
  const correct=selected===q[4];
  if(correct)quizScore++;
  document.querySelectorAll("[data-answer]").forEach(x=>x.disabled=true);
  document.getElementById("feedback").innerHTML=`
   <div class="feedback">${correct?"✓ Bonne réponse !":"✗ Mauvaise réponse."}
   <br>Bonne réponse : ${escapeHTML(q[q[4]+1])}</div>
   <button class="primary" id="continue">Continuer →</button>`;
  document.getElementById("continue").onclick=()=>{
   quizIndex++;
   showQuestion();
  };
 };
 });
}
document.getElementById("startQuiz").onclick=()=>startQuiz();

// FLASHCARDS
function loadCards(){
 const subject=document.getElementById("cardSubject").value;
 const c=courses.find(x=>x.subject===subject);
 cards=c?c.cards:[];
 cardIndex=0;
 showCard();
}
function showCard(){
 const el=document.getElementById("flashcard");
 if(!cards.length){el.textContent="Aucune carte disponible.";return;}
 const card=cards[cardIndex];
 el.dataset.answer="false";
 el.innerHTML=`
 <div><small>${cardIndex+1} / ${cards.length}</small>
 <p>${escapeHTML(card[0])}</p>
 <small>Appuie pour retourner</small></div>`;
}
document.getElementById("flashcard").onclick=()=>{
 if(!cards.length)return;
 const el=document.getElementById("flashcard");
 const answer=el.dataset.answer!=="true";
 el.dataset.answer=String(answer);
 el.innerHTML=`<div>${answer?"Réponse":"Question"}<p>${escapeHTML(cards[cardIndex][answer?1:0])}</p></div>`;
};
document.getElementById("nextCard").onclick=()=>{
 if(!cards.length)return;
 cardIndex=(cardIndex+1)%cards.length;
 showCard();
};
document.getElementById("prevCard").onclick=()=>{
 if(!cards.length)return;
 cardIndex=(cardIndex-1+cards.length)%cards.length;
 showCard();
};
document.getElementById("cardSubject").onchange=loadCards;

// EXERCISES
function newExercise(){
 const subject=document.getElementById("exerciseSubject").value;
 const list=extraExercises[subject]||extraExercises["Mathématiques"];
 exercise=list[Math.floor(Math.random()*list.length)];
 const area=document.getElementById("exerciseArea");
 area.innerHTML=`
 <div class="question">${escapeHTML(exercise.q)}</div>
 ${exercise.a.map((a,i)=>`
 <button class="answer" data-exanswer="${i}">${escapeHTML(a)}</button>`).join("")}
 <div id="exerciseFeedback"></div>`;
 document.querySelectorAll("[data-exanswer]").forEach(b=>{
 b.onclick=()=>{
  document.querySelectorAll("[data-exanswer]").forEach(x=>x.disabled=true);
  const good=Number(b.dataset.exanswer)===exercise.correct;
  document.getElementById("exerciseFeedback").innerHTML=`
  <div class="feedback">${good?"✓ Correct !":"✗ Pas tout à fait."}
  <br>${escapeHTML(exercise.explain)}</div>`;
  record("Exercice",subject,good?5:0);
 };
 });
}
document.getElementById("newExercise").onclick=newExercise;
document.getElementById("exerciseSubject").onchange=newExercise;

// DASHBOARD
function updateDashboard(){
 if(!db)return;
 const activities=query("SELECT * FROM activity ORDER BY id DESC");
 const quiz=activities.filter(a=>a.type==="Quiz").length;
 const points=activities.reduce((sum,a)=>sum+(Number(a.points)||0),0);
 document.getElementById("courseCount").textContent=courses.length;
 document.getElementById("quizCount").textContent=quiz;
 document.getElementById("points").textContent=points;
 document.getElementById("pQuiz").textContent=quiz;
 document.getElementById("pPoints").textContent=points;
 document.getElementById("recent").innerHTML=activities.length?
 activities.slice(0,4).map(a=>`<p>✦ ${escapeHTML(a.type)} — ${escapeHTML(a.detail)}</p>`).join(""):
 "Aucune activité pour le moment.";
}
function renderProgress(){
 const activities=query("SELECT * FROM activity ORDER BY id DESC");
 document.getElementById("history").innerHTML=activities.length?
 activities.map(a=>`<p>✦ ${escapeHTML(a.date)} — ${escapeHTML(a.type)} : ${escapeHTML(a.detail)} (+${a.points} points)</p>`).join(""):
 "Aucune activité enregistrée.";
 updateDashboard();
}

// DATABASE
function updateDBInfo(){
 if(!db)return;
 const info=query("SELECT name FROM sqlite_master WHERE type='table'");
 document.getElementById("dbInfo").textContent=
 info.map(x=>"TABLE : "+x.name).join("\n")+
 "\n\nActivités : "+query("SELECT * FROM activity").length+
 "\nFiches : "+query("SELECT * FROM notes").length;
}

document.getElementById("exportDB").onclick=()=>{
 if(!db)return;
 const blob=new Blob([db.export()],{type:"application/x-sqlite3"});
 const url=URL.createObjectURL(blob);
 const a=document.createElement("a");
 a.href=url;
 a.download="edugen-database.db";
 a.click();
 URL.revokeObjectURL(url);
};

document.getElementById("importDB").onchange=async e=>{
 const file=e.target.files[0];
 if(!file||!db)return;
 if(!confirm("Remplacer la base de données actuelle ?"))return;
 try{
 const SQL=await initSqlJs({
 locateFile:f=>"https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.10.3/"+f
 });
 db.close();
 db=new SQL.Database(new Uint8Array(await file.arrayBuffer()));
 saveDB();
 updateDashboard();
 updateDBInfo();
 alert("Base importée !");
 }catch(err){
 alert("Fichier SQLite invalide : "+err.message);
 }
};

document.getElementById("exportPDF").onclick=()=>window.print();

// START
initDatabase().then(()=>{
 renderCourses();
 loadCards();
 newExercise();
});
