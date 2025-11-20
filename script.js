let h2=document.querySelector("h2")
let btn=document.querySelector("button")
let inner=document.querySelector(".inner")
let btn1=document.querySelector("#btn1")
let btn2=document.querySelector("#btn2")
let btn3=document.querySelector("#btn3")
let btn4=document.querySelector("#btn4")
btn.addEventListener('click',function(){
    btn.style.pointerEvents='none'
    for(let i=1;i<=100;i++){
        setTimeout(function(){
            h2.innerHTML=i+'%';
            inner.style.width=i+'%';
            inner.style.backgroundColor='blue';
            if(i==100) {
            btn.innerHTML="Donwloaded"
            btn1.innerHTML="Open File"
            btn2.innerHTML="Play Now"
            btn3.innerHTML="Show in Folder"
            btn4.innerHTML="Delete File"
            btn1.style.border="1px solid black"
            btn2.style.border="1px solid black"
            btn3.style.border="1px solid black"
            btn4.style.border="1px solid black"
            
        }
        
        },i*80)
       
    }
   

})
  
