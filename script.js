// Typing Effect
const words=["Full Stack Developer","Java Developer","ML Enthusiast"];
let i=0,j=0,isDeleting=false;
const typing=document.querySelector(".typing");

function type(){
    const current=words[i];
    if(!isDeleting){
        typing.textContent=current.substring(0,j++);
        if(j>current.length){
            isDeleting=true;
            setTimeout(type,1000);
            return;
        }
    }else{
        typing.textContent=current.substring(0,j--);
        if(j<0){
            isDeleting=false;
            i=(i+1)%words.length;
        }
    }
    setTimeout(type,100);
}
type();

// Scroll Reveal
const sections=document.querySelectorAll(".section");

window.addEventListener("scroll",()=>{
    sections.forEach(sec=>{
        if(sec.getBoundingClientRect().top<window.innerHeight-100){
            sec.style.opacity="1";
            sec.style.transform="translateY(0)";
        }
    });
});

// Navbar Glow
window.addEventListener("scroll",function(){
    const header=document.querySelector("header");
    header.classList.toggle("sticky",window.scrollY>50);
});

// Mobile Menu
const menuToggle=document.getElementById("menu-toggle");
const nav=document.getElementById("nav");

menuToggle.addEventListener("click",()=>{
    nav.classList.toggle("active");
});
