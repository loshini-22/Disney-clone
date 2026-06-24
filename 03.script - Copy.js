// ================= THEME TOGGLE =================
const toggleBtn = document.getElementById("themeToggle");
if(localStorage.getItem("theme")==="light"){
  document.body.classList.add("light");
  toggleBtn.textContent="🌞";
}
toggleBtn.onclick=()=>{
  const isLight=document.body.classList.toggle("light");
  toggleBtn.textContent=isLight?"🌞":"🌙";
  localStorage.setItem("theme",isLight?"light":"dark");
};

// ================= BANNER SLIDER =================
const banner=document.getElementById("banner");
const bannerImages=[
  "hotstar-image/images/slider 1.PNG",
  "hotstar-image/images/slider 2.PNG",
  "hotstar-image/images/slider 3.PNG"
];
let bannerIndex=0;

window.onload=()=>{
  banner.style.backgroundImage=`url(${bannerImages[0]})`;
  setInterval(()=>{
    bannerIndex=(bannerIndex+1)%bannerImages.length;
    banner.style.backgroundImage=`url(${bannerImages[bannerIndex]})`;
  },4000);
};

// ================= MOVIE DATA =================
const movies1=[
  {title:"Avengers",img:"hotstar-image/images/poster 1.png",desc:"Earth's mightiest heroes.",video:"hotstar-image/videos/avengers.mp4"},
  {title:"Frozen",img:"hotstar-image/images/poster 2.png",desc:"Magical icy adventure.",video:"hotstar-image/videos/frozen.mp4"},
  {title:"Thor",img:"hotstar-image/images/poster 3.png",desc:"God of thunder.",video:"hotstar-image/videos/thor.mp4"},
  {title:"Iron Man",img:"hotstar-image/images/poster 4.png",desc:"Genius billionaire hero.",video:"hotstar-image/videos/ironman.mp4"},
  {title:"Moana",img:"hotstar-image/images/poster 5.png",desc:"Island explorer.",video:"hotstar-image/videos/moana.mp4"},
  {title:"Luca",img:"hotstar-image/images/poster 6.png",desc:"Summer friendship.",video:"hotstar-image/videos/luca.mp4"},
  {title:"Star Wars",img:"hotstar-image/images/poster 7.png",desc:"Galactic battles.",video:"hotstar-image/videos/starwars.mp4"}
];
const movies2=[
  {title:"Loki",img:"hotstar-image/images/poster 8.png",desc:"Time bending mischief.",video:"hotstar-image/videos/loki.mp4"},
  {title:"Mandalorian",img:"hotstar-image/images/poster 9.png",desc:"Bounty hunter story.",video:"hotstar-image/videos/mandalorian.mp4"},
  {title:"WandaVision",img:"hotstar-image/images/poster 10.png",desc:"Reality bending love.",video:"hotstar-image/videos/wandavision.mp4"},
  {title:"Hawkeye",img:"hotstar-image/images/poster 11.png",desc:"Master archer hero.",video:"hotstar-image/videos/hawkeye.mp4"},
  {title:"What If",img:"hotstar-image/images/poster 12.png",desc:"Alternate Marvel worlds.",video:"hotstar-image/videos/whatif.mp4"},
  {title:"Frozen",img:"hotstar-image/images/poster 2.png",desc:"Snow magic.",video:"hotstar-image/videos/frozen.mp4"},
  {title:"Iron Man",img:"hotstar-image/images/poster 4.png",desc:"Suit powered hero.",video:"hotstar-image/videos/ironman.mp4"}
];

// ================= LOAD MOVIES =================
function loadMovies(rowId,data){
  const row=document.getElementById(rowId);
  data.forEach(movie=>{
    const card=document.createElement("div");
    card.className="poster-card";
    card.innerHTML=`<img src="${movie.img}" alt="${movie.title} Poster" data-title="${movie.title}">
    <div class="overlay" aria-label="Play ${movie.title}">▶</div>`;
    card.addEventListener("click",()=>{
      banner.style.backgroundImage=`url(${movie.img})`;
      document.getElementById("bannerTitle").textContent=movie.title;
      document.getElementById("bannerDesc").textContent=movie.desc;
      playBtn.dataset.video=movie.video;
    });
    row.appendChild(card);
  });
}
loadMovies("row1",movies1);
loadMovies("row2",movies2);

// ================= CAROUSEL SCROLL =================
document.querySelectorAll(".carousel").forEach(carousel=>{
  const row=carousel.querySelector(".poster-row");
  carousel.querySelector(".left").onclick=()=>row.scrollLeft-=300;
  carousel.querySelector(".right").onclick=()=>row.scrollLeft+=300;
});

// ================= SEARCH FILTER =================
const searchInput=document.getElementById("searchInput");
searchInput.addEventListener("input",()=>{
  const value=searchInput.value.toLowerCase().trim();
  document.querySelectorAll(".poster-card").forEach(card=>{
    const title=card.querySelector("img").dataset.title.toLowerCase();
    if(value==="" || title.includes(value)){
      card.style.opacity="1";
      card.style.pointerEvents="auto";
    }else{
      card.style.opacity="0.25";
      card.style.pointerEvents="none";
    }
  });
});

// ================= BRAND VIDEO HOVER =================
document.querySelectorAll(".brand-card").forEach(card=>{
  const video=card.querySelector("video");
  card.addEventListener("mouseenter",()=>video.play());
  card.addEventListener("mouseleave",()=>video.pause());
});

// ================= BANNER PLAY BUTTON MODAL =================
const modalHTML=`
<div id="videoModal" class="modal" style="display:none;position:fixed;inset:0;background:rgba(0,0,0,0.85);justify-content:center;align-items:center;z-index:1000;">
  <div style="position:relative;width:80%;max-width:800px;">
    <span id="modalClose" style="position:absolute;top:-25px;right:0;font-size:40px;color:white;cursor:pointer;">&times;</span>
    <video id="modalVideo" controls autoplay style="width:100%;border-radius:10px;"></video>
  </div>
</div>`;
document.body.insertAdjacentHTML("beforeend",modalHTML);

const modal=document.getElementById("videoModal");
const modalVideo=document.getElementById("modalVideo");
const modalClose=document.getElementById("modalClose");
const playBtn=document.querySelector(".play-btn");

playBtn.addEventListener("click",()=>{
  const videoSrc=playBtn.dataset.video||"";
  modalVideo.src=videoSrc;
  modal.style.display="flex";
});

modalClose.addEventListener("click",()=>{
  modalVideo.pause();
  modal.style.display="none";
});
