const openBtn = document.getElementById('open');
const closeBtn = document.getElementById('close');
const nav = document.querySelector('nav');
const headBtn = document.querySelector('.head-btn');

openBtn.addEventListener('click', function(e) {
  e.preventDefault();
  nav.classList.add('active');
  headBtn.classList.add('hide');
  document.body.classList.add('nav-open'); // 👈 Add class to body when nav is open
});

closeBtn.addEventListener('click', function(e) {
  e.preventDefault();
  nav.classList.remove('active');
  headBtn.classList.remove('hide');
  document.body.classList.remove('nav-open'); // 👈 Remove class when nav is closed
});
