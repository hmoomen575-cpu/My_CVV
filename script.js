// Typing Effect
const text = ["IT Engineer","Network Administrator","Database Administrator"];
let i=0,j=0,current="",isDeleting=false;
const typing=document.querySelector(".typing");

function type(){
if(i<text.length){
if(!isDeleting && j<=text[i].length){
current=text[i].substring(0,j++);
typing.innerHTML=current;
}
if(isDeleting && j>=0){
current=text[i].substring(0,j--);
typing.innerHTML=current;
}
if(j==text[i].length){
isDeleting=true;
setTimeout(type,1000);
return;
}
if(isDeleting && j==0){
isDeleting=false;
i++;
}
}
if(i==text.length){i=0;}
setTimeout(type,isDeleting?50:100);
}
type();

// Animate Skill Bars
window.addEventListener("scroll",()=>{
document.querySelectorAll(".progress-bar").forEach(bar=>{
let position = bar.getBoundingClientRect().top;
let screen = window.innerHeight;
if(position < screen){
bar.style.width = bar.getAttribute("data-width");
}
});
});
