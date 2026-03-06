let slides=document.querySelectorAll('.slide');
let index=0;

function showSlide(){
    slides.forEach(s=>s.classList.remove('active'));
    index++;
    if(index>slides.length) index=1;
    slides[index-1].classList.add('active');
}

setInterval(showSlide,3000);