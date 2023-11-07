import {bookList} from './bookFile.js';
console.log(bookList);
// Js for slider
const sliderList=document.querySelector('.slider-list');
const sliderItems=document.querySelectorAll('.slider-item');
const dots=document.querySelectorAll('.slider-dots li');
const prevSliderBtn=document.getElementById('prev');
const nextSliderBtn=document.getElementById('next');
let refreshSlider=setInterval(()=>{next.click()},4000);
let active=0;
const sliderItemsSize=sliderItems.length-1;
const reloadSlider=()=>
{
    let checkLeft =sliderItems[active].offsetLeft;
    sliderList.style.left = -checkLeft +'px';

    let lastActiveDot = document.querySelector('.slider-dots li.active');

    lastActiveDot.classList.remove('active');
    dots[active].classList.add('active');

    clearInterval(refreshSlider);
    refreshSlider=setInterval(()=>{next.click()},4000);
};
dots.forEach((li,index) => {
    li.addEventListener('click',function(){
        active=index;
        reloadSlider();
    })
})
nextSliderBtn.addEventListener("click",()=>{
    if ( active +1 > sliderItemsSize)
    active=0;
else 
    active++;
reloadSlider();
})
prevSliderBtn.addEventListener("click",()=>{
    if ( active -1 <0)
    active=sliderItemsSize;
else 
    active--;
reloadSlider();
})

const customerList=new Map();
const orderList = new Map();
const cartList = new Map();
const favoriteList=new Map();
const btnManageProduct = document.querySelector(".option-product");
const btnPendingOrders = document.querySelector(".opntion-orders");
const btnStatistics = document.querySelector(".option-statistics");
const optionContainer = document.querySelector(".option-container");
const btnCartList=document.querySelectorAll(".book-cart");
btnCartList.forEach((btn)=>{
    btn.addEventListener("click",()=>{
        const bookId=btn.getAttribute("id").slice(-1);
        addToCart(bookList[bookId],currentCustomer.id);
      })
})
const displayStar=(rating)=>{
  let star='';
  for(let i=0;i<rating;i++) star+='⭐';
  return star;
}
console.log(displayStar(bookList[0].rating));
const displayManageProduct = () => {
  orderList.forEach((bookArr, key) => {
    const html = `<div class="customer-order_container-${key} customer-order_container">Customer id ${key}</div>`;
    const orderedBookArr = new Map();
    document
      .querySelector(".option-container")
      .insertAdjacentHTML("beforeend", html);
    bookArr.forEach((book) => {
      if (orderedBookArr.has(`${book.name}`))
        orderedBookArr.set(
          `${book.name}`,
          orderedBookArr.get(`${book.name}`) + 1
        );
      else orderedBookArr.set(`${book.name}`, 1);
      const html = `
    <div class="book-inner_container">
      <img
        src="${book.url}"
        alt=""
        class="book-img"
        width="200px"
        height="250px"
      />
      <h1 class="book-name">Harry Potter</h1>
      <p class="book-author">
        <small><i>${book.author}</i></small>
      </p>
      <p class="book-rating">${displayStar(book.rating)}</p>
      <p class="book-price">${book.price}</p>
    </div>
      `;
      document
        .querySelector(`.customer-order_container-${key}`)
        .insertAdjacentHTML("beforeend", html);
    });
  });
};

// 

const btnList=document.querySelectorAll(".book-btn");
btnList.forEach((btn)=>{
  
  btn.addEventListener("click",()=>{
    const bookId=btn.getAttribute("id").slice(-1);
    addToCart(bookList[bookId],currentCustomer.id);
  })
})

const addToCart = (book, customerId) => {
  if (!cartList.has(customerId)) {
    const set = new Set();
    book.quantity = 1;
    set.add(book);
    cartList.set(customerId, set);
  } else {
    const cartValue = cartList.get(customerId);
    const oldSize = cartValue.size;
    cartValue.add(book);
    if (oldSize === cartValue.size) {
      cartValue.forEach((bookToFind) => {
        if (bookToFind.name === book.name) {
          book.quantity++;
        }
      });
    } else {
      book.quantity=1;
      cartList.get(customerId).add(book);
    }
  }
};

const addToOrder=(customerId)=>{
  const customerCart=customerId.get(customerID);
  if(!orderList.has(customerId)){
    const obj={
      id:"",
      array:""
    }
    const array=new Array();
    array.push(customerCart);
    obj.id=array.length-1;
    obj.array=array;
    orderList.set(customerId,obj);
  }else{
    const orderValue=orderList.get(customerId);
    orderValue.array.push(customerCart);
    orderValue.id=orderValue.array.length-1;
  }
}