
const wavesurfer = WaveSurfer.create({
  container: '#waveform',
  height: 160,
  waveColor: '#90a4ae',
  progressColor: '#2962ff',
  backend: 'WebAudio'
});

const playlist = [{"title": "Leçon 6-Berceuse-Valse V2.mp3", "file": "assets/Leçon 6-Berceuse-Valse V2.mp3"}, {"title": "Leçon 12-Cuban disco V2.m4a", "file": "assets/Leçon 12-Cuban disco V2.m4a"}, {"title": "Leçon 3-Rock sur le do VCQ.m4a", "file": "assets/Leçon 3-Rock sur le do VCQ.m4a"}, {"title": "Leçon 4-Funky mix V2.m4a", "file": "assets/Leçon 4-Funky mix V2.m4a"}, {"title": "Leçon 13-Californie V2.m4a", "file": "assets/Leçon 13-Californie V2.m4a"}, {"title": "Leçon 5-Let's groove-Arnaud Martin.mp3", "file": "assets/Leçon 5-Let's groove-Arnaud Martin.mp3"}, {"title": "Leçon 2-Trois notes à deux VCQ.mp3", "file": "assets/Leçon 2-Trois notes à deux VCQ.mp3"}, {"title": "Leçon 6-Zouk cuivré VCQ.mp3", "file": "assets/Leçon 6-Zouk cuivré VCQ.mp3"}, {"title": "Leçon 7-Dis sonnes duos croches .mp3", "file": "assets/Leçon 7-Dis sonnes duos croches .mp3"}, {"title": "Leçon 19–Triolets cosmiques V2.m4a", "file": "assets/Leçon 19–Triolets cosmiques V2.m4a"}, {"title": "Leçon 2-Mon premier concert VCQ.m4a", "file": "assets/Leçon 2-Mon premier concert VCQ.m4a"}, {"title": "Leçon 5-Récap VCQ.mp3", "file": "assets/Leçon 5-Récap VCQ.mp3"}, {"title": "Leçon 14-Cumbia.m4a", "file": "assets/Leçon 14-Cumbia.m4a"}, {"title": "Leçon 3-Sur la ligne de départ duo V2.mp3", "file": "assets/Leçon 3-Sur la ligne de départ duo V2.mp3"}, {"title": "Leçon 23-Désert V2.m4a", "file": "assets/Leçon 23-Désert V2.m4a"}];
const playlistDiv = document.getElementById("playlist");
const currentTitle = document.getElementById("currentTitle");

let pitchNode = null;
let currentIndex = -1;

function setupPitchNode() {
  const ac = wavesurfer.backend.ac;
  Tone.setContext(ac);

  pitchNode = new Tone.PitchShift({
    pitch: 0,
    windowSize: 0.12
  });

  const gain = wavesurfer.backend.gainNode;
  try { gain.disconnect(); } catch(e) {}

  gain.connect(pitchNode);
  pitchNode.toDestination();
}

function updateTitle() {
  if (currentIndex < 0) currentTitle.textContent = "Aucune piste en lecture";
  else currentTitle.textContent = "🎵 " + playlist[currentIndex].title;
}

playlist.forEach((track, i) => {
  const row = document.createElement("div");
  row.className = "playlist-item";

  const title = document.createElement("span");
  title.textContent = track.title;

  const btn = document.createElement("button");
  btn.className = "btn small";
  btn.textContent = "▶️";

  btn.onclick = (e) => {
    e.stopPropagation();
    loadTrack(i, true);
  };

  row.appendChild(title);
  row.appendChild(btn);
  playlistDiv.appendChild(row);
});

function loadTrack(i, autoplay=false) {
  currentIndex = i;
  updateTitle();
  wavesurfer.load(playlist[i].file);
  wavesurfer.once("ready", () => {
    setupPitchNode();
    if (autoplay) wavesurfer.play();
  });
}

if (playlist.length>0) loadTrack(0,false);

document.getElementById("playBtn").onclick = ()=>wavesurfer.play();
document.getElementById("pauseBtn").onclick = ()=>wavesurfer.pause();
document.getElementById("stopBtn").onclick = ()=>wavesurfer.stop();

speedSlider.oninput = ()=>{
  const v=parseFloat(speedSlider.value);
  speedVal.textContent=v.toFixed(2)+"×";
  wavesurfer.setPlaybackRate(v,false);
};

pitchSlider.oninput = ()=>{
  const p=parseFloat(pitchSlider.value);
  pitchVal.textContent=p;
  if(pitchNode) pitchNode.pitch=p;
};
