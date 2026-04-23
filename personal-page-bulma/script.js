document.addEventListener('DOMContentLoaded', () => {

  const burger = document.querySelector('.navbar-burger');
  const navMenu = document.getElementById('navMenu');
  
  if (burger && navMenu) {
    burger.addEventListener('click', () => {
      burger.classList.toggle('is-active');
      navMenu.classList.toggle('is-active');
    });
    
    document.querySelectorAll('#navMenu .navbar-item[href]').forEach(link => {
      link.addEventListener('click', () => {
        burger.classList.remove('is-active');
        navMenu.classList.remove('is-active');
      });
    });
  }
  
  const themeBtn = document.getElementById('toggle-btn');
  const html = document.documentElement;
  let isDark = localStorage.getItem('theme') === 'dark';
  
  function applyTheme() {
    html.setAttribute('data-theme', isDark ? 'dark' : 'light');
    themeBtn.textContent = isDark ? 'Claro' : 'Escuro';
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  }
  
  applyTheme();
  
  themeBtn.addEventListener('click', () => {
    isDark = !isDark;
    applyTheme();
  });
});