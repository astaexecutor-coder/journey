// ===============================
// DIGITAL JOURNEY
// SCRIPT PART 1
// ===============================

const loading = document.getElementById("loadingScreen");
const loadingText = document.getElementById("loadingText");

const intro = document.getElementById("intro");
const menu = document.getElementById("menu");
const hobbies = document.getElementById("hobbies");
const memories = document.getElementById("memories");
const ending = document.getElementById("ending");

const startButton = document.getElementById("startButton");

const hobbyCard = document.getElementById("hobbyCard");
const memoryCard = document.getElementById("memoryCard");

const portal = document.getElementById("portal");

const particleContainer = document.getElementById("particles");

const backButtons = document.querySelectorAll(".back");


// ===============================
// LOADING SCREEN
// ===============================

const terminalMessages=[

"System Ready",

"Opening Digital Portal",

"Synchronizing Journey",

"Preparing Experience",

"Complete"

];

const typing = document.querySelector(".typing");

let current = 0;

function typeMessage(){

    if(current >= terminalMessages.length){

        setTimeout(()=>{

            loading.style.opacity="0";

            setTimeout(()=>{

                loading.remove();

            },1000);

        },800);

        return;

    }

    typing.innerHTML = "> " + terminalMessages[current];

    current++;

    setTimeout(typeMessage,1200);

}

setTimeout(typeMessage,1500);


// ===============================
// PORTAL
// ===============================

function openPortal(nextPage){

portal.style.display="flex";

portal.animate([

{

transform:"translate(-50%,-50%) scale(.2)",

opacity:0

},

{

transform:"translate(-50%,-50%) scale(1)",

opacity:1

}

],{

duration:900,

fill:"forwards"

});

setTimeout(()=>{

intro.style.display="none";

menu.style.display="none";

hobbies.style.display="none";

memories.style.display="none";

ending.style.display="none";

nextPage.style.display="block";

nextPage.classList.remove("hidden");

portal.style.display="none";

},900);

}


// ===============================
// START BUTTON
// ===============================

startButton.onclick=()=>{

openPortal(menu);

};


// ===============================
// MENU
// ===============================

hobbyCard.onclick=()=>{

openPortal(hobbies);

};

memoryCard.onclick=()=>{

openPortal(memories);

};


// ===============================
// BACK BUTTONS
// ===============================

backButtons.forEach(btn=>{

btn.onclick=()=>{

openPortal(menu);

};

});

// ===============================
// IMAGE CLICK EFFECT
// ===============================

const hobbyImages = document.querySelectorAll(".imageCard img");
const memoryImages = document.querySelectorAll("#memories img");

function flashTransition(){

    document.body.animate([

        {
            filter:"brightness(1)"
        },

        {
            filter:"brightness(2)"
        },

        {
            filter:"brightness(1)"
        }

    ],{

        duration:500

    });

}

hobbyImages.forEach(img=>{

    img.onclick=()=>{

        flashTransition();

        img.animate([

            {

                transform:"scale(1)"

            },

            {

                transform:"scale(1.2)"

            }

        ],{

            duration:600,

            fill:"forwards"

        });

    };

});

memoryImages.forEach(img=>{

    img.onclick=()=>{

        flashTransition();

        img.animate([

            {

                transform:"scale(1)"

            },

            {

                transform:"scale(1.15)"

            }

        ],{

            duration:500,

            fill:"forwards"

        });

    };

});


// ===============================
// CURSOR GLOW
// ===============================

const glow=document.createElement("div");

glow.style.position="fixed";

glow.style.width="30px";

glow.style.height="30px";

glow.style.borderRadius="50%";

glow.style.pointerEvents="none";

glow.style.background="rgba(79,195,255,.4)";

glow.style.filter="blur(12px)";

glow.style.zIndex="9999";

document.body.appendChild(glow);

document.addEventListener("mousemove",(e)=>{

glow.style.left=e.clientX-15+"px";

glow.style.top=e.clientY-15+"px";

});


// ===============================
// RIPPLE EFFECT
// ===============================

document.querySelectorAll("button,.card").forEach(btn=>{

btn.addEventListener("click",function(e){

const ripple=document.createElement("span");

ripple.style.position="absolute";

ripple.style.width="20px";

ripple.style.height="20px";

ripple.style.background="rgba(255,255,255,.5)";

ripple.style.borderRadius="50%";

ripple.style.left=e.offsetX+"px";

ripple.style.top=e.offsetY+"px";

ripple.style.transform="translate(-50%,-50%)";

ripple.style.animation="ripple .7s ease-out";

this.appendChild(ripple);

setTimeout(()=>{

ripple.remove();

},700);

});

});


// ===============================
// ENDING
// ===============================

function showEnding(){

openPortal(ending);

}

setTimeout(()=>{

console.log("Digital Journey Ready");

},500);


// ===============================
// CONSOLE MESSAGE
// ===============================

console.log("%cWelcome to My Journey","font-size:25px;color:#4fc3ff;font-weight:bold;");

const scrollDown=document.getElementById("scrollDown");

scrollDown.onclick=()=>{

window.scrollTo({

top:window.innerHeight,

behavior:"smooth"

});

};

window.addEventListener("scroll",()=>{

let scroll=

document.documentElement.scrollTop;

let height=

document.documentElement.scrollHeight-

document.documentElement.clientHeight;

document.getElementById("progressBar").style.width=

(scroll/height)*100+"%";

});

