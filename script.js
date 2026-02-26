const quotes = [
  {text: "The only limit to our realization of tomorrow is our doubts of today.", author: "Franklin D. Roosevelt"},
  {text: "Do what you can, with what you have, where you are.", author: "Theodore Roosevelt"},
  {text: "You miss 100% of the shots you don't take.", author: "Wayne Gretzky"},
  {text: "Whether you think you can or you think you can't, you're right.", author: "Henry Ford"},
  {text: "Act as if what you do makes a difference. It does.", author: "William James"},
  {text: "Success usually comes to those who are too busy to be looking for it.", author: "Henry David Thoreau"}
];

const el = {
  card: document.getElementById('quoteCard'),
  text: document.getElementById('quoteText'),
  author: document.getElementById('quoteAuthor'),
  newBtn: document.getElementById('newQuote'),
  copyBtn: document.getElementById('copyBtn'),
  tweetBtn: document.getElementById('tweetBtn')
};

function chooseLocal(){
  return quotes[Math.floor(Math.random()*quotes.length)];
}

async function fetchRemote(){
  try{
    const res = await fetch('https://api.quotable.io/random');
    if(!res.ok) throw new Error('bad');
    const data = await res.json();
    return {text: data.content, author: data.author};
  }catch(e){
    return null;
  }
}

async function showQuote(){
  el.card.classList.remove('pop');
  const remote = await fetchRemote();
  const q = remote || chooseLocal();

  // subtle pop and fade
  el.text.classList.remove('visible');
  el.author.textContent = '';
  setTimeout(()=>{
    el.text.textContent = q.text;
    el.author.textContent = q.author ? `— ${q.author}` : '';
    el.text.classList.add('visible');
    el.card.classList.add('pop');
    // update tweet link
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent('"'+q.text+'" — '+(q.author||'Unknown'))}`;
    el.tweetBtn.href = url;
  }, 140);
}

el.newBtn.addEventListener('click', ()=>{ showQuote(); });
el.copyBtn.addEventListener('click', async ()=>{
  try{
    await navigator.clipboard.writeText(el.text.textContent + (el.author.textContent ? ' ' + el.author.textContent : ''));
    el.copyBtn.textContent = 'Copied!';
    setTimeout(()=> el.copyBtn.textContent = 'Copy', 1400);
  }catch(e){
    el.copyBtn.textContent = 'Fail';
    setTimeout(()=> el.copyBtn.textContent = 'Copy', 1200);
  }
});

// 3D tilt effect
el.card.addEventListener('mousemove', (e)=>{
  const r = el.card.getBoundingClientRect();
  const cx = r.left + r.width/2;
  const cy = r.top + r.height/2;
  const dx = (e.clientX - cx) / r.width;
  const dy = (e.clientY - cy) / r.height;
  const rotX = (-dy * 7).toFixed(2);
  const rotY = (dx * 12).toFixed(2);
  el.card.style.transform = `perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
});
el.card.addEventListener('mouseleave', ()=>{
  el.card.style.transform = '';
});

// initial load
window.addEventListener('load', ()=>{
  showQuote();
});
