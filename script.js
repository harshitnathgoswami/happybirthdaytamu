const targetDate = new Date("2026-07-05T00:00:00+05:30");
const previewMode = new URLSearchParams(window.location.search).get("preview") === "true";
const slideDuration = 11500;
const letterDuration = 33000;
const lastScreenDuration = 10000;
const finaleDuration = 7600;
const isMobile = window.matchMedia("(max-width: 680px)").matches;
const perf = { sparkles: isMobile ? 12 : 32, hearts: isMobile ? 8 : 22, petals: isMobile ? 6 : 16, balloons: isMobile ? 5 : 10, finale: isMobile ? 44 : 96 };
const slides = [
  { image: "assets/images/photo1", fallback: "linear-gradient(135deg, rgba(255,79,139,.95), rgba(255,212,121,.74)), radial-gradient(circle at 50% 25%, rgba(255,255,255,.55), transparent 28%)", quote: "The day you came into my life, everything became more beautiful. <span class=\"quote-emoji quote-heart\">&#10084;</span>" },
  { image: "assets/images/photo2", fallback: "linear-gradient(135deg, rgba(185,20,70,.94), rgba(255,145,175,.78)), radial-gradient(circle at 25% 30%, rgba(255,255,255,.45), transparent 30%)", quote: "Every smile of yours makes my heart skip a beat. <span class=\"quote-emoji quote-heart\">&#10084;</span>" },
  { image: "assets/images/photo3", fallback: "linear-gradient(135deg, rgba(255,202,219,.88), rgba(105,9,48,.86)), radial-gradient(circle at 72% 25%, rgba(255,212,121,.48), transparent 32%)", quote: "You are my favorite place, my safest home, and my happiest memory. <span class=\"quote-emoji quote-heart\">&#10084;</span>" },
  { image: "assets/images/photo4", fallback: "linear-gradient(135deg, rgba(75,10,42,.92), rgba(255,97,145,.86)), radial-gradient(circle at 50% 48%, rgba(255,255,255,.32), transparent 28%)", quote: "No matter where life takes us, my heart will always find you. <span class=\"quote-emoji quote-heart\">&#10084;</span>" },
  { image: "assets/images/photo5", fallback: "linear-gradient(135deg, rgba(255,212,121,.82), rgba(255,79,139,.9)), radial-gradient(circle at 38% 22%, rgba(255,255,255,.5), transparent 30%)", quote: "Every moment with you is my favorite chapter of life. <span class=\"quote-emoji\">&#10024;</span>" },
  { image: "assets/images/photo6", fallback: "linear-gradient(135deg, rgba(120,14,62,.94), rgba(255,189,203,.82)), radial-gradient(circle at 70% 30%, rgba(255,255,255,.44), transparent 30%)", quote: "You make ordinary days feel magical just by being with me. <span class=\"quote-emoji\">&#127801;</span>" },
  { image: "assets/images/photo7", fallback: "linear-gradient(135deg, rgba(255,109,154,.9), rgba(72,8,38,.92)), radial-gradient(circle at 32% 24%, rgba(255,212,121,.42), transparent 32%)", quote: "I didn't choose you; my heart did. <span class=\"quote-emoji quote-heart\">&#10084;</span>" },
  { image: "assets/images/photo8", fallback: "linear-gradient(135deg, rgba(68,7,36,.94), rgba(255,123,166,.86)), radial-gradient(circle at 60% 20%, rgba(255,255,255,.42), transparent 30%)", quote: "Forever isn't long enough when I'm with you. <span class=\"quote-emoji quote-heart\">&#10084;</span>" },
  { image: "assets/images/photo9", fallback: "linear-gradient(135deg, rgba(255,190,211,.86), rgba(164,17,73,.92)), radial-gradient(circle at 45% 25%, rgba(255,244,196,.46), transparent 32%)", quote: "Thank you for filling my life with love, laughter, and endless happiness. <span class=\"quote-emoji quote-heart\">&#10084;</span>" },
  { image: "assets/images/photo10", fallback: "linear-gradient(135deg, rgba(255,212,121,.82), rgba(255,79,139,.88), rgba(72,8,38,.92)), radial-gradient(circle at 52% 22%, rgba(255,255,255,.52), transparent 30%)", quote: "Happy Birthday, My Love. Today and always, you'll be my greatest blessing. I love you forever. <span class=\"quote-emoji quote-heart\">&#10084;</span>" }
];
const $ = (selector) => document.querySelector(selector);
const landing = $("#landing");
const countdown = $("#countdown");
const surpriseButton = $("#surpriseButton");
const slideshow = $("#slideshow");
const cakeScene = $("#cakeScene");
const cake = $("#cake");
const blowButton = $("#blowButton");
const cutButton = $("#cutButton");
const finalScreen = $("#finalScreen");
const madeLoveScreen = $("#madeLoveScreen");
const grandFinale = $("#grandFinale"); const finaleCards = $("#finaleCards");
const loopQuoteTitle = $("#loopQuoteTitle"); const loopQuoteText = $("#loopQuoteText");
const slideVisual = $("#slideVisual");
const slideQuote = $("#slideQuote");
const madeLovePhoto = $("#madeLovePhoto");
const music = { romanticOne: $("#romanticOne"), birthday: $("#birthdaySong"), romanticTwo: $("#romanticTwo") };
let slideshowTimer = null;
let slideshowRunning = false;
let finaleStarted = false;
let finaleFireworkTimer = null;
let finaleCardTimer = null;
let finaleCardRound = 0;

function setCountdown(){const now=new Date();const distance=previewMode?0:targetDate-now;if(distance<=0){countdown.classList.add("hidden");surpriseButton.classList.remove("hidden");return}const seconds=Math.floor(distance/1000);$("#days").textContent=String(Math.floor(seconds/86400)).padStart(2,"0");$("#hours").textContent=String(Math.floor((seconds%86400)/3600)).padStart(2,"0");$("#minutes").textContent=String(Math.floor((seconds%3600)/60)).padStart(2,"0");$("#seconds").textContent=String(seconds%60).padStart(2,"0")}
function playOnly(track){Object.values(music).forEach((audio)=>{audio.pause();audio.currentTime=0});if(!track)return;track.volume=.74;track.play().catch(()=>{})}
function reveal(section){document.querySelectorAll(".screen").forEach((screen)=>screen.classList.add("hidden"));section.classList.remove("hidden");window.scrollTo({top:0,behavior:"smooth"})}
function imageStack(base,fallback){return "url('"+base+".jpeg'), url('"+base+".jpg'), url('"+base+".png'), "+fallback}
function restartAnimation(...nodes){nodes.forEach((node)=>{node.style.animation="none";node.offsetHeight;node.style.animation=""})}
function setSlide(index){const slide=slides[index];const slideNumber=String(index+1);slideVisual.classList.add("is-leaving");slideQuote.classList.add("is-leaving");setTimeout(()=>{slideVisual.dataset.slide=slideNumber;slideQuote.dataset.slide=slideNumber;slideVisual.style.backgroundImage=imageStack(slide.image,slide.fallback);slideQuote.innerHTML=slide.quote;restartAnimation(slideVisual,slideQuote);slideVisual.classList.remove("is-leaving");slideQuote.classList.remove("is-leaving")},520)}
function startSlideshow(){if(slideshowRunning)return;slideshowRunning=true;clearInterval(slideshowTimer);playOnly(music.romanticOne);reveal(slideshow);let index=0;setSlide(index);slideshowTimer=setInterval(()=>{index+=1;if(index>=slides.length){clearInterval(slideshowTimer);slideshowRunning=false;music.romanticOne.pause();music.romanticOne.currentTime=0;setTimeout(showCakeScene,900);return}setSlide(index)},slideDuration)}
function showCakeScene(){cake.classList.remove("blown","cut");blowButton.classList.remove("hidden");cutButton.classList.add("hidden");reveal(cakeScene);createBalloons();burstConfetti(90)}
function showLetterScreen(){reveal(finalScreen);finalScreen.classList.remove("letter-fading");finalScreen.classList.add("letter-live");setTimeout(()=>{finalScreen.classList.add("letter-fading");setTimeout(showMadeLoveScreen,1000)},letterDuration)}
function showMadeLoveScreen(){finalScreen.classList.remove("letter-live","letter-fading");madeLovePhoto.style.backgroundImage=imageStack("assets/images/photo11", "linear-gradient(135deg, rgba(255,79,139,.9), rgba(255,212,121,.78))");reveal(madeLoveScreen);setTimeout(startGrandFinale,lastScreenDuration)}
function startGrandFinale(){if(finaleStarted)return;finaleStarted=true;reveal(grandFinale);createFinaleParticles();startFinaleCardLoop()}

function burstConfetti(count=70){const confetti=$("#confetti");if(!confetti)return;confetti.innerHTML="";count=isMobile?Math.ceil(count*.55):count;const colors=["#ffd479","#ff4f8b","#ffffff","#ff9fba","#c4fff6"];for(let i=0;i<count;i++){const piece=document.createElement("span");piece.style.setProperty("--confetti",colors[i%colors.length]);piece.style.setProperty("--x",random(-48,48)+"vw");piece.style.setProperty("--y",random(-46,38)+"vh");piece.style.setProperty("--r",random(-620,620)+"deg");piece.style.animationDelay=random(0,260)+"ms";confetti.appendChild(piece)}}
function burstFireworks(count=36){const fireworks=$("#fireworks");if(!fireworks)return;fireworks.innerHTML="";count=isMobile?Math.ceil(count*.6):count;for(let i=0;i<count;i++){const spark=document.createElement("span");spark.style.setProperty("--x",random(18,82)+"%");spark.style.setProperty("--y",random(12,58)+"%");spark.style.setProperty("--x2",random(-90,90)+"px");spark.style.setProperty("--y2",random(-90,90)+"px");spark.style.animationDelay=random(0,520)+"ms";fireworks.appendChild(spark)}}
function createBalloons(){const balloons=$("#balloons");if(!balloons)return;balloons.innerHTML="";const colors=["#ff4f8b","#ffd479","#ffffff","#ff8fb2","#c4fff6"];for(let i=0;i<perf.balloons;i++){const balloon=document.createElement("span");balloon.style.left=random(2,94)+"vw";balloon.style.setProperty("--balloon",colors[i%colors.length]);balloon.style.setProperty("--sway",random(-80,80)+"px");balloon.style.animationDelay=random(0,6000)+"ms";balloons.appendChild(balloon)}}
function createAmbient(){const particles=$("#particles");const hearts=$("#hearts");const petals=$("#petals");for(let i=0;i<perf.sparkles;i++){const sparkle=document.createElement("span");sparkle.style.left=random(0,100)+"vw";sparkle.style.animationDuration=random(12,24)+"s";sparkle.style.animationDelay=random(-20,0)+"s";particles.appendChild(sparkle)}for(let i=0;i<perf.hearts;i++){const heart=document.createElement("span");heart.innerHTML="&#10084;";heart.style.left=random(0,100)+"vw";heart.style.setProperty("--size",random(14,34)+"px");heart.style.animationDuration=random(14,26)+"s";heart.style.animationDelay=random(-22,0)+"s";hearts.appendChild(heart)}for(let i=0;i<perf.petals;i++){const petal=document.createElement("span");petal.style.left=random(0,100)+"vw";petal.style.setProperty("--size",random(10,22)+"px");petal.style.setProperty("--sway",random(-90,90)+"px");petal.style.animationDuration=random(14,26)+"s";petal.style.animationDelay=random(-24,0)+"s";petals.appendChild(petal)}}
function startFinaleCardLoop(){clearInterval(finaleCardTimer);finaleCardRound=0;scatterFinaleCards();finaleCardTimer=setInterval(scatterFinaleCards,6200)}
function scatterFinaleCards(){if(!finaleCards)return;finaleCards.innerHTML="";slides.forEach((slide,index)=>{const card=document.createElement("span");card.className="finale-card";card.style.backgroundImage=imageStack(slide.image,slide.fallback);card.style.setProperty("--x",finaleCardPosition(index,"x"));card.style.setProperty("--y",finaleCardPosition(index,"y"));card.style.setProperty("--r",finaleCardPosition(index,"r"));card.style.animationDelay=(index*120)+"ms";finaleCards.appendChild(card)});finaleCardRound+=1}
function finaleCardPosition(index,type){const patterns=[[[ -43,-31,-18],[-17,-35,10],[18,-31,-8],[42,-18,16],[-33,-3,12],[-4,-6,-20],[28,3,8],[43,18,-13],[-21,30,17],[18,33,-9]],[[ -39,25,14],[-31,-18,-8],[-15,7,20],[-4,-32,-16],[10,28,9],[21,-8,-22],[33,12,15],[42,-30,-10],[-44,-4,23],[2,2,-4]],[[ -44,-27,-8],[-30,-8,13],[-16,13,-17],[-3,30,7],[12,10,19],[25,-12,-14],[39,-29,11],[42,27,-20],[-40,31,16],[5,-30,-6]],[[ -43,-34,21],[43,-34,-18],[-43,31,-14],[43,31,17],[-23,-16,9],[23,-16,-11],[-24,14,-23],[24,14,20],[0,-2,5],[0,32,-8]]];const pattern=patterns[finaleCardRound%patterns.length];const p=pattern[index%pattern.length];const pulse=((finaleCardRound+index)%3-1)*3;if(type==="x")return (p[0]+pulse)+"vw";if(type==="y")return (p[1]-pulse/2)+"vh";return p[2]+"deg"}
function returnToFirstPage(){clearInterval(finaleCardTimer);clearInterval(finaleFireworkTimer);finaleStarted=false;slideshowRunning=false;finaleCardRound=0;if(finaleCards)finaleCards.innerHTML="";const finaleParticles=$("#finaleParticles");if(finaleParticles)finaleParticles.innerHTML="";Object.values(music).forEach((audio)=>{audio.pause();audio.currentTime=0});reveal(landing);setCountdown()}
function createFinaleParticles(){const wrap=$("#finaleParticles");wrap.innerHTML="";const colors=["#ffd479","#ff4f8b","#ffffff","#74e8ff","#b78cff","#ff7b42"];for(let i=0;i<perf.finale;i++){const p=document.createElement("span");p.className=i%5===0?"trail":i%4===0?"heart-pop":"spark";p.innerHTML=p.className==="heart-pop"?"&#10084;":"";p.style.setProperty("--c",colors[i%colors.length]);p.style.setProperty("--x",random(6,94)+"vw");p.style.setProperty("--y",random(8,82)+"vh");p.style.setProperty("--tx",random(-180,180)+"px");p.style.setProperty("--ty",random(-180,180)+"px");p.style.animationDelay=random(0,5200)+"ms";p.style.animationDuration=random(1200,2300)+"ms";wrap.appendChild(p)}}
function random(min,max){return Math.random()*(max-min)+min}

surpriseButton.addEventListener("click",startSlideshow);
music.romanticTwo.addEventListener("ended",returnToFirstPage);
blowButton.addEventListener("click",()=>{cake.classList.add("blown");blowButton.classList.add("hidden");setTimeout(()=>cutButton.classList.remove("hidden"),900);playOnly(music.birthday);burstConfetti(120);burstFireworks(42)});
cutButton.addEventListener("click",()=>{cake.classList.add("cut");cutButton.classList.add("hidden");setTimeout(()=>playOnly(music.romanticTwo),650);burstConfetti(150);burstFireworks(60);setTimeout(showLetterScreen,2100)});
createAmbient();setCountdown();setInterval(setCountdown,1000);