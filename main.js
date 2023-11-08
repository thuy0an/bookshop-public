import { bookList } from "./bookFile.js";

// Js for slider
const sliderList = document.querySelector(".slider-list");
const sliderItems = document.querySelectorAll(".slider-item");
const dots = document.querySelectorAll(".slider-dots li");
const prevSliderBtn = document.getElementById("prev");
const nextSliderBtn = document.getElementById("next");
let refreshSlider = setInterval(() => {
  next.click();
}, 4000);
let active = 0;
const sliderItemsSize = sliderItems.length - 1;
const reloadSlider = () => {
  let checkLeft = sliderItems[active].offsetLeft;
  sliderList.style.left = -checkLeft + "px";

  let lastActiveDot = document.querySelector(".slider-dots li.active");

  lastActiveDot.classList.remove("active");
  dots[active].classList.add("active");

  clearInterval(refreshSlider);
  refreshSlider = setInterval(() => {
    next.click();
  }, 4000);
};
dots.forEach((li, index) => {
  li.addEventListener("click", function () {
    active = index;
    reloadSlider();
  });
});
nextSliderBtn.addEventListener("click", () => {
  if (active + 1 > sliderItemsSize) active = 0;
  else active++;
  reloadSlider();
});
prevSliderBtn.addEventListener("click", () => {
  if (active - 1 < 0) active = sliderItemsSize;
  else active--;
  reloadSlider();
});
//
const customerList = new Map();
let currentCustomer = {
  name: "thai",
  username: "thaikid204",
  pass: 123,
  id: 0,
};
const cartList = new Map();
const favoriteList = new Map();
const orderList = new Map();
const adminManageContainer = document.querySelector(".admin-manage_container");
let bookBtnCartList;
const btnManageProduct = document.querySelector(".admin-product");
const btnPendingOrders = document.querySelector(".admin-orders");
const btnStatistics = document.querySelector(".admin-statistics");
const reccomendContainer = document.querySelector(".recommend-book_container");
const addEventBtnBookCart = () => {
  bookBtnCartList.forEach((btn) => {
    btn.addEventListener("click", () => {
      const bookId = btn.getAttribute("id");
      addToCart(bookList[bookId.slice(5 - bookId.length)]);
    });
  });
};

const displayStar = (rating) => {
  let star = "";
  for (let i = 0; i < rating; i++) star += "⭐";
  return star;
};
const insertBook = (parent) => {
  for (let i = 0; i < 10; i++) {
    const html = `
    <div class="book-outer_container">
    <div class="book-inner_container">
      <img
        src="${bookList[i].url}"
        alt=""
        class="book-img"
        width="200px"
        height="250px"
      />
      <h1 class="book-name">${bookList[i].name}</h1>
      <p class="book-author">
        <small><i>${bookList[i].author}</i></small>
      </p>
      <p class="book-rating">${displayStar(bookList[i].rating)}</p>
      <p class="book-price">${bookList[i].price}</p>
      <div class="book-interaction">
      <button class="book-favorite book-btn" id="book-${bookList[i].id}">
        <i class="fa-regular fa-heart"></i>
      </button>
      <button class="book-cart book-btn" id="book-${bookList[i].id}">
        <i class="fa-solid fa-cart-plus"></i>
      </button>
    </div>
    </div>
    </div>
      `;
    parent.insertAdjacentHTML("beforeend", html);
  }
};

const addToCart = (book) => {
  if (!cartList.has(currentCustomer.id)) {
    const set = new Set();
    book.quantity = 1;
    set.add(book);
    cartList.set(currentCustomer.id, set);
  } else {
    const cartValue = cartList.get(currentCustomer.id);
    const oldSize = cartValue.size;
    cartValue.add(book);
    if (oldSize === cartValue.size) {
      cartValue.forEach((bookToFind) => {
        if (bookToFind.name === book.name) {
          book.quantity++;
        }
      });
    } else {
      book.quantity = 1;
      cartList.get(currentCustomer.id).add(book);
    }
  }
  console.log(cartList.get(currentCustomer.id));
};

const addToOrder = () => {
  const customerCart = cartList.get(currentCustomer.id);
  const customerOrder = orderList.get(currentCustomer.id);
  const order = {
    id: "",
    date: "",
    total: 0,
    bookArr: [],
  };
  order.bookArr = customerCart;
  order.total = calcTotalOrder(customerCart);
  order.date = new Intl.DateTimeFormat("vi-VN", {
    second: "2-digit",
    minute: "2-digit",
    hour: "2-digit",
    day: "2-digit",
    month: "2-digit",
    year: "2-digit",
  }).format(new Date());
  if (!customerCart) return;
  if (!orderList.has(currentCustomer.id)) {
    const orderArr = new Array();
    order.id = 0;
    orderArr.push(order);
    orderList.set(currentCustomer.id, orderArr);
  } else {
    customerOrder.push(order);
    order.id = customerOrder.length - 1;
  }
  console.log(orderList);
};
const calcTotalOrder = (bookSet) => {
  const books = Array.from(bookSet);
  const total = books.reduce((accumulator, book) => 
     accumulator+= book.price
  , 0);
  return total;
};
document.querySelector(".header-utility_cart").addEventListener("click", () => {
  addToOrder();
});

const onload1 = () => {
  insertBook(reccomendContainer);
  setTimeout(() => {
    bookBtnCartList = document.querySelectorAll(".book-cart");
    addEventBtnBookCart();
  }, 1000);
};
onload1();
// const displayManageProduct = () => {
// orderList.forEach((bookArr, customerId) => {
//     const parentHtml = `<div class="customer-order_container-${customerId} customer-order_container">Customer id ${customerId}</div>`;
//     optionContainer.insertAdjacentHTML("beforeend", html);
//     orderList.forEach((book) => {
//       if (orderedBookArr.has(`${book.name}`))
//         orderedBookArr.set(
//           `${book.name}`,
//           orderedBookArr.get(`${book.name}`) + 1
//         );
//       else orderedBookArr.set(`${book.name}`, 1);
//       const html = `
//     <div class="book-inner_container">
//       <img
//         src="${book.url}"
//         alt=""
//         class="book-img"
//         width="200px"
//         height="250px"
//       />
//       <h1 class="book-name">Harry Potter</h1>
//       <p class="book-author">
//         <small><i>${book.author}</i></small>
//       </p>
//       <p class="book-rating">${displayStar(book.rating)}</p>
//       <p class="book-price">${book.price}</p>
//     </div>
//       `;
//       document
//         .querySelector(`.customer-order_container-${key}`)
//         .insertAdjacentHTML("beforeend", html);
//     });

// const checkOrderList = () => {
//   if (orderList.size > 0)
//     orderList.forEach((value, customerId) => {
//       const parentHtml = `<div class="customer-order-${customerId} customer-order_container">Customer id ${customerId}</div>`;
//      adminManageContainer.insertAdjacentElement("beforeend", parentHtml);
//       const parentDom = document.querySelector(`.customer-order-${customerId}`);
//       const bookArr = value.array;
//       bookArr.forEach((book) => {
//         const childHtml = `<div class="book-container_order">
//         <p class="book-name">${book.name}</p>
//         <p class="book-author">
//           <small><i>${book.author}</i></small>
//         </p>
//         <p class="book-price">${book.price}</p>
//       </div>
//       `;
//         parentDom.insertAdjacentHTML("beforeend", childHtml);
//       });
//     });
// };

//
console.log(bookList[0].id);
