let buttom =document.querySelector('.box');
let Swit = document.querySelector('.btn');
let lock = document.querySelector('.lock');
let body = document.querySelector('body');
let isOpen = false;
Swit.addEventListener("click", ()=>{
    isOpen = !isOpen;
    if(isOpen){
        buttom.style.backgroundColor='green';
        Swit.style.cssText = 'background-color:white; transform : translateX(280px)';
        body.style.backgroundColor='black';
        lock.style.cssText= 'color:green';
        lock.classList.replace("fa-lock", "fa-unlock");

    }
    else{
        buttom.style.backgroundColor='grey';
        Swit.style.cssText = 'background-color: rgb(78, 77, 77); transform : translateX(0px)';
         body.style.backgroundColor='white';
          lock.style.cssText= 'color:white';
         lock.classList.replace("fa-unlock", "fa-lock");
    } 
    

});

