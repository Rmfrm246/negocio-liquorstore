document.addEventListener('DOMContentLoaded', () => {
  const asideBtn = document.getElementById('btn-aside');
  const navBtn   = document.getElementById('btn-nav');
  const aside    = document.querySelector('.aside');
  const nav      = document.querySelector('.nav');

  asideBtn?.addEventListener('click', () => aside.classList.toggle('open'));
  navBtn?.addEventListener('click',   () => nav.classList.toggle('open'));
});
