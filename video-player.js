document.addEventListener('DOMContentLoaded', () => {
  const modal = document.querySelector('#novaVideoModal');
  const player = modal?.querySelector('video');
  const title = modal?.querySelector('[data-player-title]');
  const close = () => {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    if (player) { player.pause(); player.removeAttribute('src'); player.load(); }
    document.body.classList.remove('nova-modal-lock');
  };
  document.querySelectorAll('[data-play-video]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (!modal || !player) return;
      const src = btn.dataset.videoSrc;
      if (!src) return;
      title.textContent = btn.dataset.videoTitle || 'Featured lesson';
      player.src = src;
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('nova-modal-lock');
      player.play().catch(() => {});
    });
  });
  modal?.querySelectorAll('[data-close-player]').forEach(el => el.addEventListener('click', close));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  document.querySelectorAll('.vh-card video').forEach(video => {
    video.addEventListener('error', () => { video.closest('.vh-card')?.classList.add('video-unavailable'); });
  });
});