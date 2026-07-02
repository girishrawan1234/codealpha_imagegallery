const photos = [
  { seed: "ridge-1",   title: "North Ridge, Dawn",        cat: "landscape" },
  { seed: "block-9",   title: "Fifth & Vine",              cat: "urban" },
  { seed: "fox-2",     title: "Red Fox, Treeline",         cat: "wildlife" },
  { seed: "maren",     title: "Maren, Window Light",       cat: "portrait" },
  { seed: "coast-4",   title: "Low Tide Basalt",           cat: "landscape" },
  { seed: "alley-3",   title: "Wet Alley, Neon",           cat: "urban" },
  { seed: "heron-1",   title: "Heron at Rest",             cat: "wildlife" },
  { seed: "sami",      title: "Sami, Backlit",             cat: "portrait" },
  { seed: "valley-7",  title: "Valley Fog Break",          cat: "landscape" },
  { seed: "rooftop-2", title: "Rooftop Water Tanks",       cat: "urban" },
  { seed: "deer-5",    title: "Doe, Half-Light",           cat: "wildlife" },
  { seed: "theo",      title: "Theo, Workshop",            cat: "portrait" },
  { seed: "dune-1",    title: "Dune Line, Noon",           cat: "landscape" },
  { seed: "subway-6",  title: "Platform 4, Waiting",       cat: "urban" },
  { seed: "owl-3",     title: "Barn Owl, Dusk Flight",     cat: "wildlife" },
  { seed: "irene",     title: "Irene, Doorway",            cat: "portrait" },
];

const gallery = document.getElementById('gallery');
const filters = document.getElementById('filters');

function imgUrl(seed, w, h){
  return `https://picsum.photos/seed/${seed}/${w}/${h}`;
}

// ---------- Build gallery ----------
photos.forEach((p, i) => {
  const fig = document.createElement('figure');
  fig.dataset.cat = p.cat;
  fig.dataset.index = i;
  fig.innerHTML = `
    <img src="${imgUrl(p.seed, 700, 875)}" alt="${p.title}" loading="lazy">
    <figcaption>
      <div class="cap-num">No. ${String(i+1).padStart(2,'0')}</div>
      <div class="cap-title">${p.title}</div>
      <div class="cap-tag">${p.cat}</div>
    </figcaption>
  `;
  fig.addEventListener('click', () => openLightbox(i));
  gallery.appendChild(fig);
});

// ---------- Filtering ----------
filters.addEventListener('click', (e) => {
  const btn = e.target.closest('.filter-btn');
  if(!btn) return;
  filters.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  const filter = btn.dataset.filter;
  document.querySelectorAll('#gallery figure').forEach(fig => {
    const match = filter === 'all' || fig.dataset.cat === filter;
    fig.classList.toggle('hidden-item', !match);
  });
});

// ---------- Lightbox ----------
const lightbox = document.getElementById('lightbox');
const lbImg = document.getElementById('lbImg');
const lbNum = document.getElementById('lbNum');
const lbTitle = document.getElementById('lbTitle');
const lbCount = document.getElementById('lbCount');
let current = 0;

function visibleIndices(){
  return Array.from(document.querySelectorAll('#gallery figure'))
    .filter(f => !f.classList.contains('hidden-item'))
    .map(f => parseInt(f.dataset.index));
}

function openLightbox(index){
  current = index;
  render();
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox(){
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
}

function render(){
  const p = photos[current];
  lbImg.src = imgUrl(p.seed, 1400, 1000);
  lbImg.alt = p.title;
  lbNum.textContent = `No. ${String(current+1).padStart(2,'0')} · ${p.cat}`;
  lbTitle.textContent = p.title;
  const vis = visibleIndices();
  const pos = vis.indexOf(current) + 1;
  lbCount.textContent = `${pos || 1} / ${vis.length || photos.length}`;
}

function step(dir){
  const vis = visibleIndices();
  if(vis.length === 0) return;
  let pos = vis.indexOf(current);
  if(pos === -1) pos = 0;
  pos = (pos + dir + vis.length) % vis.length;
  current = vis[pos];
  render();
}

document.getElementById('lbClose').addEventListener('click', closeLightbox);
document.getElementById('lbPrev').addEventListener('click', () => step(-1));
document.getElementById('lbNext').addEventListener('click', () => step(1));
lightbox.addEventListener('click', (e) => { if(e.target === lightbox) closeLightbox(); });

document.addEventListener('keydown', (e) => {
  if(!lightbox.classList.contains('open')) return;
  if(e.key === 'Escape') closeLightbox();
  if(e.key === 'ArrowLeft') step(-1);
  if(e.key === 'ArrowRight') step(1);
});
