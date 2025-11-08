AOS.init({ duration:700, once:true, easing: 'ease-out-cubic' });
document.getElementById('year').textContent = new Date().getFullYear();

function toggleMenu(){
  const ul = document.getElementById('menu');
  if(window.getComputedStyle(ul).display === 'none' || ul.style.display === 'none'){
    ul.style.display = 'flex';
  } else {
    ul.style.display = 'none';
  }
}

document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', function(e){
    const target = document.querySelector(this.getAttribute('href'));
    if(target){
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      const ul = document.getElementById('menu');
      if(window.innerWidth < 880) ul.style.display = 'none';
    }
  });
});
