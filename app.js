const moods = {
  old:{label:'Purani Yaadein',hindi:'पुरानी यादें',short:'पुरानी',scene:'Golden-era songs, chai steam, and a slow evening.',theme:['#71421f','#2b1a12'],tracks:[
    ['Lag Ja Gale','Lata Mangeshkar','audio/old/01-lag-ja-gale.mp3'],
    ['Chaudhvin Ka Chand Ho','Mohammed Rafi','audio/old/02-chaudhvin-ka-chand-ho.mp3'],
    ['Mere Sapno Ki Rani','Kishore Kumar','audio/old/03-mere-sapno-ki-rani.mp3'],
    ['Awara Hoon','Mukesh','audio/old/04-awara-hoon.mp3'],
    ['Ajeeb Dastan Hai Yeh','Lata Mangeshkar','audio/old/05-ajeeb-dastan-hai-yeh.mp3'],
    ['Ye Shaam Mastani','Kishore Kumar','audio/old/06-ye-shaam-mastani.mp3'],
    ['Kya Yehi Pyar Hai','S. P. Balasubrahmanyam & Anuradha Paudwal','audio/old/07-kya-yehi-pyar-hai.mp3'],
    ['Roop Tera Mastana','Kishore Kumar','audio/old/08-roop-tera-mastana.mp3'],
    ['Rimjhim Gire Sawan','Kishore Kumar & Lata Mangeshkar','audio/old/09-rimjhim-gire-sawan.mp3'],
    ['Gulabi Aankhen','Mohammed Rafi','audio/old/10-gulabi-aankhen.mp3']
  ]},
  nineties:{label:'90s Tapri Hits',hindi:'नब्बे के दशक',short:'90s',scene:'Cassette-era romance with roadside-speaker energy.',theme:['#69305b','#251229'],tracks:[
    ['Ek Ladki Ko Dekha Toh Aisa Laga','Kumar Sanu','audio/nineties/01-ek-ladki-ko-dekha.mp3'],
    ['Chura Ke Dil Mera','Abhijeet & Alka Yagnik','audio/nineties/02-chura-ke-dil-mera.mp3'],
    ['Pehla Nasha','Udit Narayan & Sadhana Sargam','audio/nineties/03-pehla-nasha.mp3'],
    ['Tip Tip Barsa Paani','Udit Narayan & Alka Yagnik','audio/nineties/04-tip-tip-barsa-paani.mp3'],
    ['Tum To Thehre Pardesi','Altaf Raja','audio/nineties/05-tum-to-thehre-pardesi.mp3'],
    ['Saajan Dekha Hai Pehli Baar','Abhijeet','audio/nineties/06-saajan-dekha-hai-pehli-baar.mp3'],
    ['O O Jaane Jaana','Kamaal Khan','audio/nineties/07-o-o-jaane-jaana.mp3'],
    ['Dil Hai Ki Manta Nahin','Anuradha Paudwal','audio/nineties/08-dil-hai-ki-manta-nahin.mp3'],
    ['Chand Taare','Alka Yagnik & Abhijeet','audio/nineties/09-chand-taare.mp3'],
    ['Woh Meri Neend Mera Chain','Sadhana Sargam','audio/nineties/10-woh-meri-neend-mera-chain.mp3']
  ]},
  newbolly:{label:'New Bollywood',hindi:'नई बॉलीवुड',short:'नया',scene:'Fresh Bollywood favourites under city lights.',theme:['#245a78','#101f36'],tracks:[
    ['Kesariya','Arijit Singh','audio/newbolly/01-kesariya.mp3'],
    ['Apna Bana Le','Arijit Singh','audio/newbolly/02-apna-bana-le.mp3'],
    ['Tum Kya Mile','Arijit Singh & Shreya Ghoshal','audio/newbolly/03-tum-kya-mile.mp3'],
    ['Heeriye','Jasleen Royal & Arijit Singh','audio/newbolly/04-heeriye.mp3'],
    ['Maan Meri Jaan','King','audio/newbolly/05-maan-meri-jaan.mp3'],
    ['Chaleya','Arijit Singh & Shilpa Rao','audio/newbolly/06-chaleya.mp3'],
    ['Ranjha','B Praak & Jasleen Royal','audio/newbolly/07-ranjha.mp3'],
    ['Ve Kamleya','Arijit Singh & Shreya Ghoshal','audio/newbolly/08-ve-kamleya.mp3'],
    ['Pehle Bhi Main','Vishal Mishra','audio/newbolly/09-pehle-bhi-main.mp3'],
    ['Doobey','Anuv Jain & Abhay Jodhpurkar','audio/newbolly/10-doobey.mp3']
  ]},
  bhakti:{label:'Bhakti Sagar',hindi:'भक्ति सागर',short:'भक्ति',scene:'A quiet morning, temple bells, and devotional calm.',theme:['#9b5a13','#3c2209'],tracks:[
    ['Om Jai Jagdish Hare','Anuradha Paudwal','audio/bhakti/01-om-jai-jagdish-hare.mp3'],
    ['Hanuman Chalisa','Hariharan','audio/bhakti/02-hanuman-chalisa.mp3'],
    ['Shri Ganesh Vandana','Anuradha Paudwal','audio/bhakti/03-shri-ganesh-vandana.mp3'],
    ['Gayatri Mantra','Anuradha Paudwal','audio/bhakti/04-gayatri-mantra.mp3'],
    ['Jai Ganesh Jai Ganesh Deva','Traditional Aarti','audio/bhakti/05-jai-ganesh-deva.mp3'],
    ['Achyutam Keshavam','Anup Jalota','audio/bhakti/06-achyutam-keshavam.mp3'],
    ['Mahamrityunjay Mantra','Traditional Chant','audio/bhakti/07-mahamrityunjay-mantra.mp3'],
    ['Shiv Tandav Stotram','Shankar Mahadevan','audio/bhakti/08-shiv-tandav-stotram.mp3'],
    ['Vaishno Devi Bhajan','Narendra Chanchal','audio/bhakti/09-vaishno-devi-bhajan.mp3'],
    ['Om Namah Shivaya','Traditional Chant','audio/bhakti/10-om-namah-shivaya.mp3']
  ]},
  bhojpuri:{label:'Bhojpuri Beats',hindi:'भोजपुरी',short:'भोजपुरी',scene:'Village-road energy, loud speakers, and full-volume fun.',theme:['#4f6423','#1c2c12'],tracks:[
    ['Piya Chhod Dihin Na','Pawan Singh','audio/bhojpuri/01-piya-chhod-dihin-na.mp3'],
    ['Lollypop Lagelu','Pawan Singh','audio/bhojpuri/02-lollypop-lagelu.mp3'],
    ['Patna Se Pakistan','Khesari Lal Yadav & Kajal Raghwani','audio/bhojpuri/03-patna-se-pakistan.mp3']
  ]},
  trending:{label:'Trending Now',hindi:'सबसे ज़्यादा सुना गया',short:'ट्रेंडिंग',scene:'The songs everybody seems to be humming right now.',theme:['#8a276e','#32133d'],tracks:[
    ['Kala Chashma','Amar Arshi, Badshah, Neha Kakkar','audio/trending/01-kala-chashma.mp3'],
    ['Naach Meri Rani','Guru Randhawa & Nora Fatehi','audio/trending/02-naach-meri-rani.mp3'],
    ['Manike','Yohani & Jubin Nautiyal','audio/trending/03-manike.mp3'],
    ['Jai Jai Shivshankar','Vishal-Shekhar','audio/trending/04-jai-jai-shivshankar.mp3'],
    ['Bijlee Bijlee','Harrdy Sandhu','audio/trending/05-bijlee-bijlee.mp3'],
    ['Vaaste','Dhvani Bhanushali & Nikhil D\'Souza','audio/trending/06-vaaste.mp3'],
    ['Genda Phool','Badshah & Payal Dev','audio/trending/07-genda-phool.mp3']
  ]},
  holi:{label:'Holi Special',hindi:'होली स्पेशल',short:'होली',scene:'Colour in the air and dance songs on the speakers.',theme:['#b63062','#784414'],tracks:[
    ['Balam Pichkari','Vishal Dadlani & Shalmali Kholgade','audio/holi/01-balam-pichkari.mp3'],
    ['Sunny Sunny','Yo Yo Honey Singh & Neha Kakkar','audio/holi/02-sunny-sunny.mp3'],
    ['Hori Khele Raghuveera','Kailash Kher','audio/holi/03-hori-khele-raghuveera.mp3'],
    ['Fevicol Se','Mamta Sharma & Wajid','audio/holi/04-fevicol-se.mp3'],
    ['Ooh La La','Shreya Ghoshal & Kalpana Patowary','audio/holi/05-ooh-la-la.mp3'],
    ['Afghan Jalebi (Film Version)','Vishal Dadlani','audio/holi/06-afghan-jalebi.mp3']
  ]},
  wedding:{label:'Wedding & Sangeet',hindi:'शादी और संगीत',short:'शादी',scene:'Marigolds, dance practice, baraat energy, and happy chaos.',theme:['#8f4d25','#3e1f14'],tracks:[
    ['Kala Chashma','Amar Arshi, Badshah, Neha Kakkar','audio/wedding/01-kala-chashma.mp3'],
    ['Nachde Ne Saare','Jasleen Royal & Parampara Thakur','audio/wedding/02-nachde-ne-saare.mp3'],
    ['London Thumakda','Labh Janjua, Sonu Kakkar, Neha Kakkar','audio/wedding/03-london-thumakda.mp3'],
    ['Chunari Chunari','Sonu Nigam & Jaspinder Narula','audio/wedding/04-chunari-chunari.mp3'],
    ['Mehendi Laga Ke Rakhna','Lata Mangeshkar & Udit Narayan','audio/wedding/05-mehendi-laga-ke-rakhna.mp3'],
    ['Dilbaro','Harshdeep Kaur, Vaishali Mhade & Jyoti Nooran','audio/wedding/06-dilbaro.mp3'],
    ['Banno','Divya Kumar','audio/wedding/07-banno.mp3']
  ]},
  party:{label:'Party & Dance',hindi:'पार्टी और डांस',short:'पार्टी',scene:'Bass up, lights low, and no sitting down.',theme:['#5c247a','#14152f'],tracks:[
    ['Taras','Guru Randhawa','audio/party/01-taras.mp3'],
    ['Kala Chashma','Amar Arshi, Badshah, Neha Kakkar','audio/party/02-kala-chashma.mp3'],
    ['Tareefan','QARAN & Badshah','audio/party/03-tareefan.mp3'],
    ['Aaj Ki Party','Mika Singh','audio/party/04-aaj-ki-party.mp3'],
    ['Chittiyaan Kalaiyaan','Kanika Kapoor','audio/party/05-chittiyaan-kalaiyaan.mp3']
  ]}
};

const moodOrder = Object.keys(moods);
const audio = document.getElementById('audioPlayer');
const playBtn = document.getElementById('playBtn');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const shuffleBtn = document.getElementById('shuffleBtn');
const muteBtn = document.getElementById('muteBtn');
const seekBar = document.getElementById('seekBar');
const volumeBar = document.getElementById('volumeBar');
const queue = document.getElementById('queue');
const tabs = document.getElementById('moodTabs');
const stage = document.getElementById('stage');

let currentMood = 'old';
let currentIndex = 0;
let shuffle = false;
let wasPlaying = false;

audio.volume = Number(volumeBar.value);

function tick(){
  const now = new Date();
  const text = now.toLocaleTimeString('en-IN',{timeZone:'Asia/Kolkata',hour:'numeric',minute:'2-digit'});
  document.getElementById('clock').textContent = `${text} IST`;
}
tick(); setInterval(tick,15000);

function currentTrack(){ return moods[currentMood].tracks[currentIndex]; }

function buildTabs(){
  tabs.innerHTML = '';
  moodOrder.forEach(key=>{
    const mood = moods[key];
    const btn = document.createElement('button');
    btn.className = `mood-tab${key===currentMood?' active':''}`;
    btn.type = 'button';
    btn.innerHTML = `<span>${mood.label}</span><small>${mood.hindi}</small>`;
    btn.addEventListener('click',()=>switchMood(key));
    tabs.appendChild(btn);
  });
}

function switchMood(key){
  if(key===currentMood) return;
  wasPlaying = !audio.paused;
  audio.pause();
  currentMood = key;
  currentIndex = 0;
  loadTrack(wasPlaying);
  buildTabs();
}

function loadTrack(autoPlay=false){
  const mood = moods[currentMood];
  const [title,artist,file] = currentTrack();
  audio.src = file;
  audio.load();
  document.getElementById('songTitle').textContent = title;
  document.getElementById('songArtist').textContent = artist;
  document.getElementById('songMood').textContent = mood.label;
  document.getElementById('sceneTitle').textContent = mood.label;
  document.getElementById('sceneText').textContent = mood.scene;
  document.getElementById('coverMark').textContent = mood.short;
  document.getElementById('trackPosition').textContent = `Track ${currentIndex+1} of ${mood.tracks.length}`;
  document.getElementById('queueCount').textContent = `${mood.tracks.length} songs in this mood`;
  document.getElementById('currentTime').textContent = '0:00';
  document.getElementById('duration').textContent = '0:00';
  seekBar.value = 0;
  playBtn.textContent = '▶';
  playBtn.setAttribute('aria-label','Play current song');
  stage.style.background = `linear-gradient(135deg,${mood.theme[0]},${mood.theme[1]} 58%,#0d0a09)`;
  document.getElementById('coverArt').style.background = `radial-gradient(circle at 30% 30%,#f6c16f,${mood.theme[0]} 50%,${mood.theme[1]} 100%)`;
  document.getElementById('audioNote').innerHTML = `MP3 path: <code>${file}</code>`;
  renderQueue();
  if(autoPlay) safePlay();
}

function safePlay(){
  audio.play().then(()=>{
    playBtn.textContent = '❚❚';
    playBtn.setAttribute('aria-label','Pause current song');
    document.getElementById('statusText').textContent = 'Playing';
  }).catch(()=>{
    document.getElementById('statusText').textContent = 'Add MP3 file';
    document.getElementById('audioNote').innerHTML = `This track is ready, but the MP3 file is missing. Add it at <code>${currentTrack()[2]}</code>.`;
  });
}

function togglePlay(){
  if(audio.paused) safePlay(); else audio.pause();
}

function nextTrack(autoPlay=true){
  const list = moods[currentMood].tracks;
  if(shuffle && list.length>1){
    let next = currentIndex;
    while(next===currentIndex) next = Math.floor(Math.random()*list.length);
    currentIndex = next;
  } else {
    currentIndex = (currentIndex + 1) % list.length;
  }
  loadTrack(autoPlay);
}

function prevTrack(){
  if(audio.currentTime > 4){ audio.currentTime = 0; return; }
  const list = moods[currentMood].tracks;
  currentIndex = (currentIndex - 1 + list.length) % list.length;
  loadTrack(true);
}

function renderQueue(){
  const list = moods[currentMood].tracks;
  queue.innerHTML = '';
  const upcoming = [];
  for(let offset=1;offset<=Math.min(5,list.length-1);offset++){
    const idx = (currentIndex + offset) % list.length;
    upcoming.push({idx,track:list[idx]});
  }
  if(!upcoming.length){ queue.innerHTML = '<div class="queue-empty">No more songs in this mood yet.</div>'; return; }
  upcoming.forEach(({idx,track},i)=>{
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'queue-item';
    btn.innerHTML = `<span class="number">${String(i+1).padStart(2,'0')}</span><strong>${track[0]}</strong><small>${track[1]}</small>`;
    btn.addEventListener('click',()=>{ currentIndex = idx; loadTrack(true); });
    queue.appendChild(btn);
  });
}

function formatTime(seconds){
  if(!Number.isFinite(seconds)) return '0:00';
  const m = Math.floor(seconds/60);
  const s = Math.floor(seconds%60);
  return `${m}:${String(s).padStart(2,'0')}`;
}

playBtn.addEventListener('click',togglePlay);
nextBtn.addEventListener('click',()=>nextTrack(true));
prevBtn.addEventListener('click',prevTrack);
shuffleBtn.addEventListener('click',()=>{
  shuffle = !shuffle;
  shuffleBtn.classList.toggle('active',shuffle);
  shuffleBtn.setAttribute('aria-pressed',String(shuffle));
});
muteBtn.addEventListener('click',()=>{
  audio.muted = !audio.muted;
  muteBtn.textContent = audio.muted ? '🔇' : '🔊';
});
volumeBar.addEventListener('input',()=>{
  audio.volume = Number(volumeBar.value);
  if(audio.volume>0) audio.muted = false;
  muteBtn.textContent = audio.muted ? '🔇' : '🔊';
});
seekBar.addEventListener('input',()=>{
  if(Number.isFinite(audio.duration)) audio.currentTime = (Number(seekBar.value)/100)*audio.duration;
});
audio.addEventListener('loadedmetadata',()=>{
  document.getElementById('duration').textContent = formatTime(audio.duration);
});
audio.addEventListener('timeupdate',()=>{
  document.getElementById('currentTime').textContent = formatTime(audio.currentTime);
  if(Number.isFinite(audio.duration) && audio.duration>0) seekBar.value = (audio.currentTime/audio.duration)*100;
});
audio.addEventListener('play',()=>{
  playBtn.textContent = '❚❚';
  document.getElementById('statusText').textContent = 'Playing';
});
audio.addEventListener('pause',()=>{
  playBtn.textContent = '▶';
  if(!audio.ended) document.getElementById('statusText').textContent = 'Paused';
});
audio.addEventListener('ended',()=>nextTrack(true));
audio.addEventListener('error',()=>{
  document.getElementById('statusText').textContent = 'MP3 missing';
  document.getElementById('audioNote').innerHTML = `Add your licensed audio file at <code>${currentTrack()[2]}</code>.`;
});

buildTabs();
loadTrack(false);
