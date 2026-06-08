let gameseq=[];
let userseq=[];
let started=false;
let level=0;
let btns=["yellow","red","purple","green"];

let h2=document.querySelector("h2");
document.addEventListener("keypress",function(){
    if(started==false){
        console.log("game started");
        started=true;

        levelup();
    }
})


function gameflash(btn){
  btn.classList.add("flash");
  setTimeout(function() {
    btn.classList.remove("flash");
    
  }, 250);
}

function userflash(btn){
  btn.classList.add("userflash");
  setTimeout(function() {
    btn.classList.remove("userflash");
    
  }, 250);
}

function levelup(){
  userseq=[];
    level++;
    h2.innerText=`level ${level}`;
    let randidx=Math.floor(Math.random()*4);
    let randcolor=btns[randidx];
    let randbtn=document.querySelector(`.${randcolor}`);
    gameseq.push(randcolor);
    console.log(gameseq);

    gameflash(randbtn);

}
function checkans(idx){


  if(userseq[idx]===gameseq[idx]){
    if(userseq.length==gameseq.length){
      setTimeout(levelup, 1000);
    }
  }
  else{
    h2.innerHTML=`Game Over ! your Score Was <b>${level}</b> <br>Press Any Key To Start`;
    document.querySelector("body").style.backgroundColor="red";
    setTimeout(function(){
      document.querySelector("body").style.backgroundColor="white";

    },150);
    reset();
  }
}
function btnpress(){
  console.log(this);
  let btn=this;
  usercolor=this.getAttribute("id");
  userseq.push(usercolor);
  console.log(userseq);
  userflash(btn);

  checkans(userseq.length-1);
}

let allbtns=document.querySelectorAll(".btn");
for(btn of allbtns){
  btn.addEventListener("click",btnpress);

}
function reset(){
  let gameseq=[];
let userseq=[];
let started=false;
let level=0;
}