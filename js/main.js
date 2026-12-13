// Menu na mobilu
const menuBtn = document.querySelector('.menu-btn');
const nav = document.getElementById('nav');
menuBtn.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open);
});
nav.addEventListener('click', e => {
  if (e.target.closest('a')) { nav.classList.remove('open'); menuBtn.setAttribute('aria-expanded', false); }
});

// Písničky: Spotify se načte až po kliknutí (do té doby žádné spojení na Spotify)
const list = document.querySelector('.tracks');
if (list) list.querySelectorAll('.track').forEach(li => {
  const cover = list.dataset.cover;
  const { id, name, info } = li.dataset;
  li.innerHTML = `<img src="${cover}" alt="" width="56" height="56" loading="lazy">
    <div class="t"><b>${name}</b><span>${info}</span></div>
    <button class="play" type="button" aria-label="Přehrát ${name} (načte přehrávač Spotify)">
      <svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l13-7.5z"/></svg>
    </button>`;
  li.querySelector('.play').addEventListener('click', () => {
    li.classList.add('loaded');
    li.innerHTML = `<iframe src="https://open.spotify.com/embed/track/${id}?utm_source=generator&autoplay=1" title="${name} – Spotify" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>`;
  });
});
