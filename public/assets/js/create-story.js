// Create page hero: plays the OBS story 30 paper pop-up once when it comes into view,
// then rests on the last picture. The button pauses, resumes, or plays it again.
// Skipped entirely with reduced motion; the static arrival scene shows instead.
(function(){
  const story = document.getElementById('story');
  if (!story || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const imgs = [...story.querySelectorAll('img[data-src]')];
  imgs.forEach(i => { i.src = i.dataset.src; i.removeAttribute('data-src'); });
  const ready = Promise.all([...story.querySelectorAll('img')].map(i => i.decode().catch(() => {})));
  const btn = story.querySelector('.story-ctl');
  const last = story.querySelector('.s3 .t');
  function setState(s){ btn.dataset.state = s; btn.setAttribute('aria-label', btn.dataset['label' + s[0].toUpperCase() + s.slice(1)]); }
  function onEnd(e){
    if (e.target !== last || e.animationName !== last.style.animationName) return;
    story.classList.add('paused'); setState('ended');                    // rest on the last picture
  }
  function start(){
    story.classList.remove('play', 'paused'); void story.offsetWidth; story.classList.add('play'); setState('playing');
    btn.hidden = false;                                                  // the button appears only once there is motion to control
  }
  last.addEventListener('animationend', onEnd);
  btn.addEventListener('click', () => {
    const s = btn.dataset.state;
    if (s === 'ended') return start();
    story.classList.toggle('paused', s === 'playing');
    setState(s === 'playing' ? 'paused' : 'playing');
  });
  const io = new IntersectionObserver(es => { if (es[0].isIntersecting) { io.disconnect(); ready.then(start); } }, {threshold: .4});
  io.observe(story);
})();
