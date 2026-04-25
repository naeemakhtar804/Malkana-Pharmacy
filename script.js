// Navbar burger toggle
const burger = document.querySelector('.burger');
const nav = document.querySelector('nav ul.nav-links');
burger.addEventListener('click',()=>{nav.classList.toggle('nav-active');});

// Hero slider
let slides = document.querySelectorAll('.slide');
let index = 0;
setInterval(()=>{
    slides[index].classList.remove('active');
    index=(index+1)%slides.length;
    slides[index].classList.add('active');
},5000);

// Contact form submit
const contactForm=document.getElementById('contactForm');
if(contactForm){
contactForm.addEventListener('submit',e=>{
    e.preventDefault();
    alert('Message Sent Successfully!');
    contactForm.reset();
});
}

// Signup validation
const signupForm=document.getElementById('signupForm');
if(signupForm){
signupForm.addEventListener('submit',e=>{
    e.preventDefault();
    const pwd=document.getElementById('password').value;
    const cpwd=document.getElementById('confirmPassword').value;
    if(pwd!==cpwd){alert('Passwords do not match');return;}
    alert('Signup Successful!');
    signupForm.reset();
});
}

// AOS initialization
AOS.init();