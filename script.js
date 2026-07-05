```javascript
/* ==========================
   TYPING ANIMATION
========================== */

var typed = new Typed("#typing", {
    strings: [
        "Web Developer",
        "Frontend Developer",
        "Data Analytics Enthusiast",
        "HTML | CSS | JavaScript"
    ],

    typeSpeed: 80,
    backSpeed: 50,
    backDelay: 1500,
    loop: true
});


/* ==========================
   NAVBAR COLOR CHANGE
========================== */

window.addEventListener("scroll", function () {

    const nav = document.querySelector("nav");

    if (window.scrollY > 50) {

        nav.style.background = "#1B3B6F";
        nav.style.boxShadow = "0 5px 20px rgba(0,0,0,0.2)";

    } else {

        nav.style.background = "rgba(27,59,111,.92)";
        nav.style.boxShadow = "none";

    }

});


/* ==========================
   SMOOTH SCROLL
========================== */

document.querySelectorAll('nav a').forEach(anchor => {

    anchor.addEventListener('click', function(e){

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if(target){

            target.scrollIntoView({
                behavior:"smooth"
            });

        }

    });

});


/* ==========================
   SCROLL REVEAL
========================== */

const revealElements = document.querySelectorAll(".hero-text, .hero-image");

function reveal(){

    revealElements.forEach(element=>{

        const windowHeight = window.innerHeight;

        const elementTop = element.getBoundingClientRect().top;

        const revealPoint = 120;

        if(elementTop < windowHeight - revealPoint){

            element.style.opacity = "1";
            element.style.transform = "translateY(0)";

        }

    });

}

window.addEventListener("scroll", reveal);

reveal();


/* ==========================
   BUTTON RIPPLE EFFECT
========================== */

document.querySelectorAll(".btn").forEach(button=>{

button.addEventListener("click",function(e){

const circle=document.createElement("span");

const diameter=Math.max(button.clientWidth,button.clientHeight);

const radius=diameter/2;

circle.style.width=circle.style.height=diameter+"px";

circle.style.left=e.clientX-button.offsetLeft-radius+"px";

circle.style.top=e.clientY-button.offsetTop-radius+"px";

circle.classList.add("ripple");

const ripple=button.getElementsByClassName("ripple")[0];

if(ripple){

ripple.remove();

}

button.appendChild(circle);

});

});


/* ==========================
   FLOATING PROFILE IMAGE
========================== */

const profile = document.querySelector(".hero-image img");

let angle = 0;

setInterval(() => {

    angle += 0.03;

    profile.style.transform =
        "translateY(" + Math.sin(angle) * 10 + "px)";

},30);
/*=========================
      DARK MODE
=========================*/

const themeBtn=document.querySelector(".theme-toggle");

themeBtn.onclick=()=>{

document.body.classList.toggle("dark");

const icon=themeBtn.querySelector("i");

if(document.body.classList.contains("dark")){

icon.classList.remove("fa-moon");

icon.classList.add("fa-sun");

}

else{

icon.classList.remove("fa-sun");

icon.classList.add("fa-moon");

}

}
```
