// script.js - logic: login, manifest load, UI build
const hashedPassword = "6d6064849a5ec0eca7b51d3eae40141bdad1673d6621fff763ba5b8c65cf9937"; // SHA-256 of "infermieri2025"
const phrases = [
  "La cura comincia dall'ascolto.",
  "Con conoscenza e cuore: sei infermiere.",
  "Ogni piccolo gesto salva una giornata.",
  "Studia oggi, cura domani."
];

const defaultManifest = "manifest.json";

async function sha256hex(msg){
  const enc = new TextEncoder().encode(msg);
  const buf = await crypto.subtle.digest('SHA-256', enc);
  return Array.from(new Uint8Array(buf)).map(b=>b.toString(16).padStart(2,'0')).join('');
}

function setPhrasesRotation(){
  const el = document.getElementById('phrases');
  let i=0;
  el.textContent = phrases[i];
  setInterval(()=>{ i=(i+1)%phrases.length; el.textContent = phrases[i]; }, 3500);
}

async function checkLogin(){
  const pw = document.getElementById('password').value || "";
  const h = await sha256hex(pw);
  return h === hashedPassword;
}

document.getElementById('loginBtn').addEventListener('click', async ()=>{
  const ok = await checkLogin();
  if(!ok){ alert('Password errata'); return; }
  unlock();
});

async function unlock(){
  document.getElementById('login-section').classList.add('hidden');
  document.getElementById('app').classList.remove('hidden');
  loadManifest();
}

document.getElementById('logoutBtn').addEventListener('click', ()=>{
  document.getElementById('app').classList.add('hidden');
  document.getElementById('login-section').classList.remove('hidden');
  document.getElementById('password').value = "";
});

async function loadManifest(){
  try{
    const res = await fetch(defaultManifest + '?v=' + Date.now());
    const data = await res.json();
    renderSubjects(data.subjects || []);
  }catch(e){
    console.error(e);
    document.getElementById('subjects').innerHTML = '<div class="card">Impossibile caricare manifest.json. Apri README per istruzioni.</div>';
  }
}

function renderSubjects(subjects){
  const container = document.getElementById('subjects');
  container.innerHTML = '';
  subjects.forEach(sub=>{
    const s = document.createElement('div');
    s.className='subject';
    s.innerHTML = `<h3>${sub.name}</h3>`;
    if(sub.docs && sub.docs.length){
      sub.docs.forEach(d=>{
        const a = document.createElement('div');
        a.className='doc';
        a.innerHTML = `<strong>${d.title}</strong><div><a href="${d.url}" target="_blank" rel="noopener noreferrer">Apri dispensa</a></div>`;
        s.appendChild(a);
      });
    } else {
      s.innerHTML += '<div class="doc">Nessuna dispensa per questa materia.</div>';
    }
    container.appendChild(s);
  });
}

document.getElementById('search').addEventListener('input', (e)=>{
  const q = e.target.value.toLowerCase().trim();
  const cards = document.querySelectorAll('.subject');
  cards.forEach(c=>{
    const text = c.textContent.toLowerCase();
    c.style.display = text.includes(q) ? '' : 'none';
  });
});

// inizializzazione
setPhrasesRotation();
