let current = 1;

/* SCREEN SWITCH */
function changeScreen(n){
  document.getElementById("screen"+current).classList.remove("active");
  document.getElementById("screen"+n).classList.add("active");
  current = n;
}

/* START */
function start(){
  document.getElementById("music")?.play().catch(()=>{});
  changeScreen(2);
  showStory();
  startParticles();
}

/* STORY */
let story = [
  "It started with random conversations…",
  "Didn’t think much of it…",
  "But then I started waiting for your messages…",
  "And you became important ❤️"
];

let s = 0;

function showStory(){
  document.getElementById("storyText").innerText = story[s];
}

function nextStory(){
  s++;
  if(s < story.length){
    document.getElementById("storyText").innerText = story[s];
  } else {
    changeScreen(3);
    startTyping();
  }
}

/* CONFESSION (SLOW + STACKED + CINEMATIC) */
let lines = [
"I still remember the first day I saw you… ✨",
"Out of everything going on… you just stood out.",
"There was something about you… a kind of calm in all the chaos 🌿",
"And I didn’t even realise when that started pulling me towards you…",
"I think I found you… when I wasn’t even looking for love ❤️",
"Those practice sessions… I still remember how badly I wanted to talk to you 😅",
"And then finally… 25th happened.",
"What started as a normal college conversation…",
"Slowly became something I started looking forward to… 💬",
"Your messages became a part of my day.",
"I’d type something cheesy… then overthink and lock my phone 😂",
"Never thought one day I’d be writing this for you…",
"After those few events… you became special ❤️",
"From that first unintentional touch…",
"To the point where hugs just felt normal 🫶",
"From watching you smile like everyone does…",
"To that moment… when you rested your head on me… and everything just felt right 🌙",
"And somewhere in all of this…",
"I didn’t just like talking to you…",
"I started liking you ❤️",
"So… I just wanted to ask you…"
];

function startTyping(){
  const container = document.getElementById("typeText");
  container.innerHTML = "";
  let i = 0;

  function addLine(){
    if(i < lines.length){
      let div = document.createElement("div");
      div.className = "line";

      if(i > 16) div.classList.add("highlight");

      container.appendChild(div);

      let text = lines[i];
      let j = 0;

      function typeChar(){
        if(j < text.length){
          div.innerHTML += text[j];
          j++;
          setTimeout(typeChar, 55); // slower typing
        }
      }

      typeChar();

      i++;
      setTimeout(addLine, i > 16 ? 3800 : 2500); // slower gap
    } else {
      setTimeout(() => changeScreen(4), 1500);
    }
  }

  addLine();
}

/* BUTTON CONNECTION (IMPORTANT FIX) */
document.addEventListener("DOMContentLoaded", () => {

  document.getElementById("openBtn").onclick = start;
  document.getElementById("tapBtn").onclick = nextStory;
  document.getElementById("yesBtn").onclick = yesClicked;

  let noBtn = document.getElementById("noBtn");

  noBtn.onmouseover = () => {
    noBtn.style.position = "absolute";
    noBtn.style.top = Math.random()*80 + "%";
    noBtn.style.left = Math.random()*80 + "%";
  };

});

/* YES CLICK */
function yesClicked(){
  changeScreen(5);
  startConfetti();
  startSlideshow(); // 🔥 THIS FIXES YOUR ISSUE
}

/* SLIDESHOW (WORKING) */
function startSlideshow(){
  let slides = document.querySelectorAll(".slide");
  let i = 0;

  if(slides.length === 0) return;

  setInterval(() => {
    slides[i].classList.remove("active");
    i = (i + 1) % slides.length;
    slides[i].classList.add("active");
  }, 3000);
}

/* CONFETTI */
function startConfetti(){
  const c = document.getElementById("confetti");
  const ctx = c.getContext("2d");
  c.width = window.innerWidth;
  c.height = window.innerHeight;

  let p = Array.from({length:100}, () => ({
    x: Math.random()*c.width,
    y: Math.random()*c.height,
    s: Math.random()*5+2
  }));

  function draw(){
    ctx.clearRect(0,0,c.width,c.height);
    p.forEach(a=>{
      ctx.fillRect(a.x,a.y,a.s,a.s);
      a.y += 2;
      if(a.y > c.height) a.y = 0;
    });
    requestAnimationFrame(draw);
  }

  draw();
}

/* PARTICLES */
function startParticles(){
  const c = document.getElementById("particles");
  const ctx = c.getContext("2d");
  c.width = window.innerWidth;
  c.height = window.innerHeight;

  let p = Array.from({length:50}, () => ({
    x: Math.random()*c.width,
    y: Math.random()*c.height,
    r: Math.random()*2
  }));

  function draw(){
    ctx.clearRect(0,0,c.width,c.height);
    p.forEach(a=>{
      ctx.beginPath();
      ctx.arc(a.x,a.y,a.r,0,Math.PI*2);
      ctx.fillStyle="white";
      ctx.fill();
      a.y -= 0.2;
      if(a.y < 0) a.y = c.height;
    });
    requestAnimationFrame(draw);
  }

  draw();
}