/* Sur Tapri — app.js
   Real playback: each mood loads an official, publicly embeddable YouTube
   jukebox via the YouTube IFrame Player API, playing inline on this page.
   No song files are hosted here — audio comes straight from YouTube's
   own licensed player, the same way embedding a YouTube video anywhere works. */

// ---- Live IST clock ----
function tick(){
  const now = new Date();
  const ist = new Date(now.toLocaleString('en-US', {timeZone:'Asia/Kolkata'}));
  let h = ist.getHours(), m = ist.getMinutes();
  const ampm = h >= 12 ? 'pm' : 'am';
  h = h % 12; if(h===0) h = 12;
  const el = document.getElementById('clock');
  if(el) el.textContent = `${h}:${String(m).padStart(2,'0')} ${ampm} IST`;
}
tick(); setInterval(tick, 15000);

// ---- Playlists ----
// videoId: a real, official, publicly embeddable YouTube jukebox for that mood.
// Swap these for your own licensed/verified video IDs any time.
const playlists = {
  old: {
    label: "Purani Yaadein",
    hindi: "पुरानी यादें",
    videoId: "XFRioUwcB0E",
    mixTitle: "Top 30 Golden Hits — 60s & 70s Old Is Gold Jukebox",
    tracks: [
      {t:"Lag Ja Gale", a:"Lata Mangeshkar"},
      {t:"Chaudhvin Ka Chand Ho", a:"Mohammed Rafi"},
      {t:"Mere Sapno Ki Rani", a:"Kishore Kumar"},
      {t:"Awara Hoon", a:"Mukesh"},
      {t:"Ajeeb Dastan Hai Yeh", a:"Lata Mangeshkar"},
      {t:"Ye Shaam Mastani", a:"Kishore Kumar"},
      {t:"Kya Yehi Pyar Hai", a:"S. P. Balasubrahmanyam & Anuradha Paudwal"},
      {t:"Roop Tera Mastana", a:"Kishore Kumar"},
      {t:"Rimjhim Gire Sawan", a:"Kishore Kumar & Lata Mangeshkar"},
      {t:"Gulabi Aankhen", a:"Mohammed Rafi"}
    ]
  },
  nineties: {
    label: "90s Tapri Hits",
    hindi: "नब्बे के दशक",
    videoId: "xiAwf7MOAPc",
    mixTitle: "90's Old Is Gold Songs — Evergreen Bollywood Jukebox",
    tracks: [
      {t:"Ek Ladki Ko Dekha Toh Aisa Laga", a:"Kumar Sanu"},
      {t:"Chura Ke Dil Mera", a:"Abhijeet & Alka Yagnik"},
      {t:"Pehla Nasha", a:"Udit Narayan & Sadhana Sargam"},
      {t:"Tip Tip Barsa Paani", a:"Udit Narayan & Alka Yagnik"},
      {t:"Tum To Thehre Pardesi", a:"Altaf Raja"},
      {t:"Saajan Dekha Hai Pehli Baar", a:"Abhijeet"},
      {t:"O O Jaane Jaana", a:"Kamaal Khan"},
      {t:"Dil Hai Ki Manta Nahin", a:"Anuradha Paudwal"},
      {t:"Chand Taare", a:"Alka Yagnik & Abhijeet"},
      {t:"Woh Meri Neend Mera Chain", a:"Sadhana Sargam"}
    ]
  },
  newbolly: {
    label: "New Bollywood",
    hindi: "नई बॉलीवुड",
    videoId: "XZoR18vWFCM",
    mixTitle: "Gen-Z Bollywood Hits — Trending Songs Jukebox",
    tracks: [
      {t:"Kesariya", a:"Arijit Singh"},
      {t:"Apna Bana Le", a:"Arijit Singh"},
      {t:"Tum Kya Mile", a:"Arijit Singh & Shreya Ghoshal"},
      {t:"Heeriye", a:"Jasleen Royal & Arijit Singh"},
      {t:"Maan Meri Jaan", a:"King"},
      {t:"Chaleya", a:"Arijit Singh & Shilpa Rao"},
      {t:"Ranjha", a:"B Praak & Jasleen Royal"},
      {t:"Ve Kamleya", a:"Arijit Singh & Shreya Ghoshal"},
      {t:"Pehle Bhi Main", a:"Vishal Mishra"},
      {t:"Doobey", a:"Anuv Jain & Abhay Jodhpurkar"}
    ]
  },
  bhakti: {
    label: "Bhakti Sagar",
    hindi: "भक्ति सागर",
    videoId: "0XavcJI26Qg",
    mixTitle: "Best Aarti Sangrah — Hariharan & Vipin Sachdeva, T-Series Bhakti",
    tracks: [
      {t:"Om Jai Jagdish Hare", a:"Anuradha Paudwal"},
      {t:"Hanuman Chalisa", a:"Hariharan"},
      {t:"Shri Ganesh Vandana", a:"Anuradha Paudwal"},
      {t:"Gayatri Mantra", a:"Anuradha Paudwal"},
      {t:"Jai Ganesh Jai Ganesh Deva", a:"Traditional Aarti"},
      {t:"Achyutam Keshavam", a:"Anup Jalota"},
      {t:"Mahamrityunjay Mantra", a:"Traditional Chant"},
      {t:"Shiv Tandav Stotram", a:"Shankar Mahadevan"},
      {t:"Vaishno Devi Bhajan", a:"Narendra Chanchal"},
      {t:"Om Namah Shivaya", a:"Traditional Chant"}
    ]
  },
  bhojpuri: {
    label: "Bhojpuri Beats",
    hindi: "भोजपुरी",
    videoId: "uQXIkEH2qG4",
    mixTitle: "Bhojpuri Love Hits — Audio Jukebox, T-Series",
    tracks: [
      {t:"Piya Chhod Dihin Na", a:"Pawan Singh"},
      {t:"Lollypop Lagelu", a:"Pawan Singh"},
      {t:"Patna Se Pakistan", a:"Khesari Lal Yadav & Kajal Raghwani"}
    ]
  },
  trending: {
    label: "Trending Now",
    hindi: "सबसे ज़्यादा सुना गया",
    videoId: "B-tDLCrIISg",
    mixTitle: "Bollywood Trending Songs — Most Played Right Now, Jukebox",
    tracks: [
      {t:"Kala Chashma", a:"Amar Arshi, Badshah, Neha Kakkar"},
      {t:"Naach Meri Rani", a:"Guru Randhawa & Nora Fatehi"},
      {t:"Manike", a:"Yohani & Jubin Nautiyal"},
      {t:"Jai Jai Shivshankar", a:"Vishal-Shekhar"},
      {t:"Bijlee Bijlee", a:"Harrdy Sandhu"},
      {t:"Vaaste", a:"Dhvani Bhanushali & Nikhil D'Souza"},
      {t:"Genda Phool", a:"Badshah & Payal Dev"}
    ]
  },
  holi: {
    label: "Holi Special",
    hindi: "होली स्पेशल",
    videoId: "Xg-r7CS9VYI",
    mixTitle: "Balam Pichkari — Holi Special Songs, Dance Jukebox",
    tracks: [
      {t:"Balam Pichkari", a:"Vishal Dadlani & Shalmali Kholgade"},
      {t:"Sunny Sunny", a:"Yo Yo Honey Singh & Neha Kakkar"},
      {t:"Hori Khele Raghuveera", a:"Kailash Kher"},
      {t:"Fevicol Se", a:"Mamta Sharma & Wajid"},
      {t:"Ooh La La", a:"Shreya Ghoshal & Kalpana Patowary"},
      {t:"Afghan Jalebi (Film Version)", a:"Vishal Dadlani"}
    ]
  },
  wedding: {
    label: "Wedding & Sangeet",
    hindi: "शादी और संगीत",
    videoId: "qVcxKszwJKU",
    mixTitle: "Best Bollywood Wedding Songs — Sangeet Dance Jukebox, Zee Music",
    tracks: [
      {t:"Kala Chashma", a:"Amar Arshi, Badshah, Neha Kakkar"},
      {t:"Nachde Ne Saare", a:"Jasleen Royal & Parampara Thakur"},
      {t:"London Thumakda", a:"Labh Janjua, Sonu Kakkar, Neha Kakkar"},
      {t:"Chunari Chunari", a:"Sonu Nigam & Jaspinder Narula"},
      {t:"Mehendi Laga Ke Rakhna", a:"Lata Mangeshkar & Udit Narayan"},
      {t:"Dilbaro", a:"Harshdeep Kaur, Vaishali Mhade & Jyoti Nooran"},
      {t:"Banno", a:"Divya Kumar"}
    ]
  },
  party: {
    label: "Party & Dance",
    hindi: "पार्टी और डांस",
    videoId: "ZcQ9oU2fSaY",
    mixTitle: "Bollywood Party Hits — Nonstop Dance Jukebox",
    tracks: [
      {t:"Taras", a:"Guru Randhawa"},
      {t:"Kala Chashma", a:"Amar Arshi, Badshah, Neha Kakkar"},
      {t:"Tareefan", a:"QARAN & Badshah"},
      {t:"Aaj Ki Party", a:"Mika Singh"},
      {t:"Chittiyaan Kalaiyaan", a:"Kanika Kapoor"}
    ]
  }
};
const order = ["old","nineties","newbolly","bhakti","bhojpuri","trending","holi","wedding","party"];
let currentKey = "old";

// ---- Generated backgrounds (original art, not real photos) ----
const moodThemes = {
  old: { sky:['#3a1f10','#7a4420','#c9843c'], accent:'#f2a63d', silhouette:'hills', particle:{shape:'note', color:'#f6dcae', count:14}, label:'sepia dusk over old radio hills' },
  nineties: { sky:['#1c0f2b','#5a1f52','#c14a7e'], accent:'#ff7ab0', silhouette:'skyline', particle:{shape:'dot', color:'#ffb3d9', count:18}, label:'neon tapri skyline at night' },
  newbolly: { sky:['#07142f','#123b73','#3f8fd1'], accent:'#ffd166', silhouette:'skyline-bright', particle:{shape:'spark', color:'#ffe9a8', count:20}, label:'city lights, wide open sky' },
  bhakti: { sky:['#1c1004','#4a2a06','#c97a1a'], accent:'#ffb347', silhouette:'temple', particle:{shape:'flame', color:'#ffcf7a', count:12}, label:'temple dome at first light' },
  bhojpuri: { sky:['#152008','#3d5c1e','#8fae3f'], accent:'#c8e06a', silhouette:'hills', particle:{shape:'leaf', color:'#d9f0a3', count:14}, label:'riverside fields at golden hour' },
  trending: { sky:['#170a2e','#5c1470','#e0409e'], accent:'#ff4fd8', silhouette:'skyline-bright', particle:{shape:'confetti', color:'#ff9de8', count:22}, label:'a chart climbing under city neon' },
  holi: { sky:['#2b0a10','#c23b6b','#f2b705'], accent:'#ff6b6b', silhouette:'skyline', particle:{shape:'petal', color:'#ffd23f', count:24}, label:'colour hanging in the afternoon air' },
  wedding: { sky:['#2a1208','#7a3a1e','#e0a458'], accent:'#ffcf8a', silhouette:'temple', particle:{shape:'bell', color:'#ffe3b0', count:12}, label:'marigold light over the mandap' },
  party: { sky:['#0a0a1a','#3d0a5c','#ff2fb0'], accent:'#00e5ff', silhouette:'skyline-bright', particle:{shape:'spark', color:'#7af8ff', count:24}, label:'strobe-lit floor, bass in the walls' }
};

function seedFrom(str){
  let h = 2166136261;
  for(let i=0;i<str.length;i++){ h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
  return () => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return ((h >>> 0) / 4294967295); };
}
function hexRotate(hex, rand){
  const c = hex.replace('#','');
  const r = parseInt(c.substring(0,2),16), g = parseInt(c.substring(2,4),16), b = parseInt(c.substring(4,6),16);
  const mix = (v)=> Math.min(255, Math.max(0, Math.round(v + (rand()-0.5)*40)));
  return `rgb(${mix(r)},${mix(g)},${mix(b)})`;
}
function silhouettePath(kind){
  switch(kind){
    case 'hills': return 'M0,760 C120,700 220,730 320,690 C420,650 480,700 600,660 C720,620 800,680 1000,650 L1000,1000 L0,1000 Z';
    case 'skyline': return 'M0,1000 L0,780 L40,780 L40,700 L90,700 L90,760 L150,760 L150,660 L200,660 L200,740 L260,740 L260,650 L300,650 L300,730 L360,730 L360,600 L420,600 L420,720 L480,720 L480,680 L540,680 L540,760 L600,760 L600,640 L660,640 L660,730 L720,730 L720,670 L780,670 L780,750 L840,750 L840,690 L900,690 L900,760 L1000,760 L1000,1000 Z';
    case 'skyline-bright': return 'M0,1000 L0,800 L60,800 L60,660 L110,660 L110,740 L170,740 L170,600 L230,600 L230,720 L290,720 L290,560 L340,560 L340,700 L400,700 L400,640 L470,640 L470,760 L540,760 L540,620 L610,620 L610,730 L680,730 L680,580 L740,580 L740,710 L800,710 L800,650 L870,650 L870,760 L1000,760 L1000,1000 Z';
    case 'temple': return 'M0,1000 L0,820 L360,820 L360,760 L400,760 L400,700 L440,640 L460,560 L480,640 L520,700 L520,760 L560,760 L560,820 L640,820 L640,780 L700,780 L700,740 L740,700 L760,650 L780,700 L820,740 L820,780 L880,780 L880,820 L1000,820 L1000,1000 Z';
    default: return 'M0,1000 L1000,1000 L1000,800 L0,800 Z';
  }
}
function renderBackground(theme, rand){
  const svg = document.getElementById('bgSvg');
  if(!svg) return;
  const gid = 'g' + Math.floor(rand()*100000);
  const c0 = hexRotate(theme.sky[0], rand), c1 = hexRotate(theme.sky[1], rand), c2 = hexRotate(theme.sky[2], rand);
  const path = silhouettePath(theme.silhouette);
  const glowX = 250 + rand()*500, glowY = 150 + rand()*150;
  svg.innerHTML = `
    <defs>
      <linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${c0}"/><stop offset="55%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/>
      </linearGradient>
      <radialGradient id="${gid}-glow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="${theme.accent}" stop-opacity="0.55"/><stop offset="100%" stop-color="${theme.accent}" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect x="0" y="0" width="1000" height="1000" fill="url(#${gid})"/>
    <circle cx="${glowX}" cy="${glowY}" r="260" fill="url(#${gid}-glow)"/>
    <path d="${path}" fill="rgba(10,6,4,0.72)"/>
  `;
  const swatch = document.getElementById('glowSwatch');
  if(swatch) swatch.style.background = theme.accent;
}
function renderParticles(theme, rand){
  const wrap = document.getElementById('bgParticles');
  if(!wrap) return;
  wrap.innerHTML = '';
  const shapeGlyph = {note:'♪', dot:'', spark:'✦', flame:'🔥', leaf:'🌿', confetti:'✨', petal:'🌸', bell:'🔔'}[theme.particle.shape] || '';
  for(let i=0;i<theme.particle.count;i++){
    const el = document.createElement(shapeGlyph ? 'span' : 'div');
    const left = rand()*100, size = 4 + rand()*10, dur = 10 + rand()*14, delay = -rand()*dur, dx = (rand()-0.5)*80;
    el.className = 'particle';
    el.style.left = left + 'vw'; el.style.bottom = '-5vh';
    el.style.width = size + 'px'; el.style.height = size + 'px';
    el.style.setProperty('--dx', dx + 'px');
    el.style.animationDuration = dur + 's'; el.style.animationDelay = delay + 's';
    if(shapeGlyph){
      el.style.background = 'none'; el.style.fontSize = (size+6) + 'px';
      el.style.color = theme.particle.color; el.style.lineHeight = '1'; el.textContent = shapeGlyph;
    } else {
      el.style.background = theme.particle.color; el.style.boxShadow = `0 0 ${size}px ${theme.particle.color}`;
    }
    wrap.appendChild(el);
  }
}
function setScene(key, index, title){
  const theme = moodThemes[key];
  const rand = seedFrom(key + ':' + index);
  renderBackground(theme, rand);
  renderParticles(theme, rand);
  const glowText = document.getElementById('glowText');
  if(glowText) glowText.textContent = title ? `${title} — ${theme.label}` : `${playlists[key].label} — ${theme.label}`;
}

// ---- YouTube IFrame Player ----
let ytPlayer = null;
let ytReady = false;

window.onYouTubeIframeAPIReady = function(){
  ytPlayer = new YT.Player('ytPlayer', {
    height: '100%', width: '100%',
    videoId: playlists[currentKey].videoId,
    playerVars: { rel: 0, modestbranding: 1, playsinline: 1 },
    events: {
      onReady: () => { ytReady = true; setLoading(false); },
      onError: () => { showFallback(true); }
    }
  });
};

function setLoading(isLoading){
  const el = document.getElementById('playerLoading');
  if(el) el.classList.toggle('hidden', !isLoading);
}
function showFallback(broken){
  const fb = document.getElementById('playerFallback');
  if(!fb) return;
  fb.style.display = broken ? 'inline' : 'none';
}
function loadMood(key){
  const pl = playlists[key];
  document.getElementById('playerTitle').textContent = pl.mixTitle;
  document.getElementById('playerFallback').href = `https://www.youtube.com/watch?v=${pl.videoId}`;
  showFallback(false);
  setLoading(true);
  if(ytReady && ytPlayer && ytPlayer.loadVideoById){
    ytPlayer.loadVideoById(pl.videoId);
    // hide loading shortly after — YT fires its own state changes,
    // this just avoids the overlay sticking if events are slow
    setTimeout(()=> setLoading(false), 1800);
  }
}

// ---- Mood dial + track list ----
const dial = document.getElementById('dial');
order.forEach(key=>{
  const btn = document.createElement('button');
  btn.dataset.key = key;
  btn.innerHTML = `${playlists[key].label}<span class="hi">${playlists[key].hindi}</span>`;
  btn.addEventListener('click', ()=> render(key));
  dial.appendChild(btn);
});

function ytSearchUrl(query){ return "https://www.youtube.com/results?search_query=" + encodeURIComponent(query); }

function render(key){
  currentKey = key;
  const pl = playlists[key];
  [...dial.children].forEach(b => b.classList.toggle('active', b.dataset.key === key));

  document.getElementById('panelTitle').textContent = pl.label + " — " + pl.hindi;
  document.getElementById('panelCount').textContent = pl.tracks.length + " tracks in this mix";

  const list = document.getElementById('trackList');
  list.innerHTML = "";
  pl.tracks.forEach((tr, i)=>{
    const row = document.createElement('div');
    row.className = 'track';
    row.tabIndex = 0;
    row.innerHTML = `
      <div class="num">${String(i+1).padStart(2,'0')}</div>
      <div class="meta">
        <div class="title">${tr.t}</div>
        <div class="artist">${tr.a}</div>
      </div>
      <a class="play" target="_blank" rel="noopener" href="${ytSearchUrl(tr.t + ' ' + tr.a + ' song')}" title="Search this exact song on YouTube">🔍 Exact song</a>
    `;
    row.addEventListener('click', (e)=>{
      if(e.target.closest('.play')) return; // let the small search link behave normally
      setScene(key, i, tr.t);
    });
    row.addEventListener('keypress', (e)=>{ if(e.key === 'Enter') setScene(key, i, tr.t); });
    list.appendChild(row);
  });

  setScene(key, 0);
  loadMood(key);
}

render('old');
