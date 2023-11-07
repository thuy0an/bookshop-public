<<<<<<< HEAD
import {bookList} from './bookFile.js';
console.log(bookList);
=======
// Js for slider
let list=document.querySelector('.slider-list');
let items=document.querySelectorAll('.list-item');
let dots=document.querySelectorAll('.slider-dots li');
let prevBtn=document.getElementById('prev');
let nextBtn=document.getElementById('next');
let refreshSlider=setInterval(()=>{next.click()},4000);
let active=0;
let lengthListItems=items.length-1;

nextBtn.onclick = function(){
    
    if ( active +1 > lengthListItems)
        active=0;
    else 
        active++;
    reloadSlider();
}

prevBtn.onclick = function()
{
    if ( active -1 <0)
        active=lengthListItems;
    else 
        active--;
    reloadSlider();
}

function reloadSlider()
{
    let checkLeft =items[active].offsetLeft;
    list.style.left = -checkLeft +'px';

    let lastActiveDot = document.querySelector('.slider-dots li.active');

    lastActiveDot.classList.remove('active');
    dots[active].classList.add('active');

    clearInterval(refreshSlider);
    refreshSlider=setInterval(()=>{next.click()},4000);
}

dots.forEach((li,index) => {
    li.addEventListener('click',function(){
        active=index;
        reloadSlider();
    })
})
>>>>>>> 36d5d0b3121fd3214e2972fdded41a36348b0989
