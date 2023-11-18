import { bookList } from "./bookFile.js";

//List
const orderList = new Map();
const cartList = new Map();
const favoriteList = new Map();
// Cart
const btnOpenCart = document.querySelector(".btn-open-cart");
// Order
const btnAddToOrder = document.querySelector(".btn-add_order");
// Book
let deletedBook = 0;
let btnBookCartlist; //=document.querySelector(".book-cart_btn");
let btnAddToFavoriteList; //=document.querySelector(".book-favorite_btn");

// Customer
let currentCustomer;
const customerList = new Array();
// Slider
const sliderList = document.querySelector(".slider-list");
const sliderItems = document.querySelectorAll(".slider-item");
const dots = document.querySelectorAll(".slider-dots li");
const prevSliderBtn = document.getElementById("prev");
const nextSliderBtn = document.getElementById("next");

// Admin
let adminStatus = 0;
let productManipulateDetail;
let btnProductDetailCloseList;
let btnAdmin; //= document.querySelector(".admin-btn");
let btnManageProduct = document.querySelector(".btn-option_product");
let btnManageProductAdd; //=document.querySelector("btn-manipulate_add")
let btnManageProductDeleteList; //=document.querySelectorAll("book-delete")
let btnManageOrder = document.querySelector(".btn-option_order");
let btnManageUser; //= document.querySelector(".admin-user_btn");
let btnViewStatistic; //= document.querySelector(".admin-statistic_btn");
let manageProductContainer; //= document.querySelector(".admin-product_container");
let manageOrderContainer; // = document.querySelector(".admin-order_container");
let manageUserContainer; // = document.querySelector(".admin-user_container");
let viewStatisticContainer; //= document.querySelector(".admin-statistic_container");
let adminHeaderContainer = document.querySelector(".admin-header_container");
const body = document.querySelector("body");
let btnProductManipulateList;
// Login , Signup
const inputUsernameRegister = document.querySelector(
  ".input-username_register"
);
const inputPassword = document.querySelector(".input-password_register");
const inputUsernameLogin = document.querySelector(".input-username_login");
const inputPasswordLogin = document.querySelector(".input-password_login");
const btnOpenRegister = document.querySelector(".register-open_btn");
const btnOpenLogin = document.querySelector(".login-open_btn");
const btnRegister = document.querySelector(".register_btn");
const btnLogin = document.querySelector(".login_btn");
// Element
const main = document.querySelector("main");

// Ultility
const layout = document.querySelector(".layout");
// Product Page
// //
// //
let totalPages = 0;
let currentPage = 0;
const bookPerPage = 12;
let bookSectionOuterContainer;
let bookSecionInnerContainer;
let btnPageList = ""; //=document.querySelectorAll(".product-btn_page");
let btnPagePrevious = ""; //=document.querySelector(".product-btn-prev");
let btnPageNext = ""; //=document.querySelector('.product-btn_next);
// // Onload
// //
// //
// const onload = function () {
//   window.onload = () => {};
// };

// // Slider function
// //
// //
// let active = 0;
// const sliderItemsSize = sliderItems.length - 1;
// let refreshSlider = setInterval(() => {
//   next.click();
// }, 4000);
// const reloadSlider = () => {
//   let checkLeft = sliderItems[active].offsetLeft;
//   sliderList.style.left = -checkLeft + "px";
//   let lastActiveDot = document.querySelector(".slider-dots li.active");
//   lastActiveDot.classList.remove("active");
//   dots[active].classList.add("active");
//   clearInterval(refreshSlider);
//   refreshSlider = setInterval(() => {
//     next.click();
//   }, 4000);
// };
// dots.forEach((li, index) => {
//   li.addEventListener("click", function () {
//     active = index;
//     reloadSlider();
//   });
// });
// nextSliderBtn.addEventListener("click", () => {
//   if (active + 1 > sliderItemsSize) active = 0;
//   else active++;
//   reloadSlider();
// });
// prevSliderBtn.addEventListener("click", () => {
//   if (active - 1 < 0) active = sliderItemsSize;
//   else active--;
//   reloadSlider();
// });

// // Signup function
// //
// //

// //Login function
// const validateLogin = function () {
//   const username = inputUsernameLogin.value;
//   const password = inputPasswordLogin.value;
//   if (!username || !password) return;
//   currentCustomer = customerList.find((customer) => {
//     if (customer.username == username && customer.password == password)
//       return customer;
//   });
// };
// const addLoginEvent = function () {
//   btnOpenLogin.addEventListener("click", (event) => {
//     event.preventDefault();
//     validateLogin();
//   });
// };
// addLoginEvent();

// // Cart function
// //
// //
// const addToCart = (book) => {
//   const currentCustomerCart = cartList.get(currentCustomer.id);
//   if (!currentCustomerCart) {
//     const bookSet = new Set();
//     book.quantity = 1;
//     bookSet.add(book);
//     cartList.set(currentCustomer.id, bookSet);
//   } else {
//     const oldCartSize = currentCustomerCart.size;
//     currentCustomerCart.add(book);
//     if ((oldSize = currentCustomerCart.size)) {
//       currentCustomerCart.forEach((bookToFind) => {
//         if (bookToFind.name == book.name && bookToFind.id == book.id)
//           book.quantity++;
//       });
//     } else {
//       book.quantity = 1;
//       currentCustomerCart.add(book);
//     }
//   }
// };
// const addBtnCartEvent = () => {
//   btnBookCartlist.forEach((btn) => {
//     btn.addEventListener("click", addToCart);
//   });
// };
// addBtnCartEvent();

// // Order function
// //
// //
// const calcTotalOrder = (bookSet) => {
//   const bookArr = Array.from(bookSet);
//   let total = books.reduce((accumulator, book) => {
//     accumulator += book.price;
//   }, 0);
//   return total;
// };
// const addToOrder = () => {
//   const currentCustomerCart = cartList.get(currentCustomer.id);
//   const currentCustomerOrder = orderList.get(currentCustomer.id);
//   const order = {
//     id: "",
//     date: "",
//     total: 0,
//     bookArr: [],
//   };
//   if (!currentCustomerCart) return;
//   order.bookArr = currentCustomerCart;
//   order.total = calcTotalOrder(currentCustomerCart);
//   order.date = new Intl.DateTimeFormat("vi-VN", {
//     second: "2-digit",
//     minute: "2-digit",
//     hour: "2-digit",
//     day: "2-digit",
//     month: "2-digit",
//     year: "2-digit",
//   }).format(new Date());
//   if (!currentCustomerOrder) {
//     const orderArr = new Array();
//     order.id = 0;
//     orderArr.push(order);
//     orderList.set(currentCustomer.id, orderArr);
//   } else {
//     currentCustomerOrder.push(order);
//     order.id = currentCustomerOrder.length - 1;
//   }
//   cartList.delete(currentCustomer.id);
// };
// const addOrderEvent = () => {
//   btnAddToOrder.addEventListener("click", addToOrder);
// };

// // Display Book
const toggleHidden = (element) => {
  element.classList.toggle("hidden");
};
const addLayoutEvent = () => {
  layout.addEventListener("click", () => {
    toggleHidden(layout);
  });
};

const displayStar = (rating) => {
  let star = "";
  for (let i = 0; i < rating; i++) star += "⭐";
  return star;
};
const btnHtml = () => {
  let page = (bookList.length - deletedBook) / bookPerPage;
  let btnHtml = "";
  let count = 1;
  while (count < page + 1) {
    btnHtml += `<button class="product-btn product-btn_page" id=" page-${Math.round(
      count
    )}">${Math.round(count)}</button>\n`;
    count++;
  }
  return btnHtml;
};
const addBookDeleteEvent = () => {
  btnManageProductDeleteList.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (window.confirm("Xac nhan xoa san pham: ") == false) return;
      const bookId = btn.getAttribute("id").split("-");
      bookList[bookId[1]].isDeleted = true;
      deletedBook++;
      totalPages = Math.ceil((bookList.length - deletedBook) / bookPerPage);
      addBookSectionBtn(main);
    });
  });
};
const addBtnEvent = () => {
  totalPages = Math.ceil((bookList.length - deletedBook) / bookPerPage);
  btnPageList[0].classList.add("active-btn");
  const updateButtonStates = () => {
    btnPagePrevious.disabled = currentPage === 0;
    btnPageNext.disabled = currentPage === totalPages - 1;
  };

  const handlePageButtonClick = (btn) => {
    const btnId = parseInt(btn.getAttribute("id").split("-")[1]) - 1;
    if (btnId !== currentPage) {
      currentPage = btnId;
      displayBook();
      updateButtonStates();
      highlightActiveButton();
    }
  };
  const highlightActiveButton = () => {
    btnPageList.forEach((btn) => {
      const btnId = parseInt(btn.getAttribute("id").split("-")[1]) - 1;
      if (btnId === currentPage) {
        btn.classList.add("active-btn");
      } else {
        btn.classList.remove("active-btn");
      }
    });
  };

  btnPagePrevious.disabled = true;
  btnPageNext.addEventListener("click", () => {
    currentPage++;
    displayBook();
    if (adminStatus == 1) addBookDeleteEvent();
    updateButtonStates();
    highlightActiveButton();
    addManipulateEvent();
  });

  btnPagePrevious.addEventListener("click", () => {
    if (currentPage === 0) return;
    currentPage--;
    displayBook();
    if (adminStatus == 1) addBookDeleteEvent();
    updateButtonStates();
    highlightActiveButton();
    addManipulateEvent();
  });

  btnPageList.forEach((btn) => {
    btn.addEventListener("click", () => {
      handlePageButtonClick(btn);
      if (adminStatus == 1) {
        addBookDeleteEvent();
        addManipulateEvent();
      }
    });
  });
};
const addBtnInteraction = (book) => {
  const html =
    adminStatus == 1
      ? ` <button class="book-manipulate book-btn" id="book-${book.id}">
 <i class="fa-solid fa-pencil"></i>
</button>
<button class="book-delete book-btn" id="book-${book.id}">
<i class="fa-solid fa-trash"></i>
</button>`
      : ` <button class="book-favorite book-btn" id="book-${book.id}">
  <i class="fa-solid fa-heart"></i>
</button>
<button class="book-cart book-btn" id="book-${book.id}">
  <i class="fa-solid fa-cart-plus"></i>
</button>`;

  return html;
};

const addBookSectionBtn = (parent) => {
  currentPage = 0;
  const html = `<section class="section-outer_container">
    <section class="admin-product_container section-inner_container"></section>
    <div class="product-btn_container">
      <button class="product-btn_prev  product-btn">
        <
      </button>
      ${btnHtml()}
      <button class="product-btn product-btn_next">
        >
      </button>
    </div>
  </section>`;

  parent.innerHTML = html;

  btnPageNext = document.querySelector(".product-btn_next");
  btnPagePrevious = document.querySelector(".product-btn_prev");
  bookSectionOuterContainer = document.querySelector(
    ".section-outer_container"
  );
  btnPageList = document.querySelectorAll(".product-btn_page");
  bookSecionInnerContainer = document.querySelector(".section-inner_container");

  displayBook();
  addBtnEvent();
  if (adminStatus == 1) {
    addBookDeleteEvent();
    addManipulateEvent();
  }
};

const displayBook = () => {
  let bookHTML = "";
  let bookCount = currentPage * bookPerPage + bookPerPage;
  for (
    let i = currentPage * bookPerPage;
    i < bookCount && i < bookList.length;
    i++
  ) {
    if (bookList[i]?.isDeleted != undefined) {
      bookCount++;
      continue;
    }
    bookHTML += `<div class="book-outer_container">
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
      <p class="book-price">${bookList[i].price
        .toString()
        .concat(".000")}&#x20AB;</p>
      <div class="book-interaction  id="book-${bookList[i].id}">
     ${addBtnInteraction(bookList[i])}
    </div>
    </div>
    </div>`;
  }
  bookSecionInnerContainer.innerHTML = bookHTML;
  btnManageProductDeleteList = document.querySelectorAll(".book-delete");
  btnProductManipulateList = document.querySelectorAll(".book-manipulate");
};

btnManageProduct.addEventListener("click", () => {
  adminStatus = 1;
  addBookSectionBtn(main);
  body.insertAdjacentHTML(
    "afterbegin",
    `
    <div class="btn-manipulate_container btn-admin_container">
    <button class="btn-option_manipulate btn-manipulate_add btn-admin"><i class="fa-solid fa-plus"></i></button>
    </div>
  `
  );
});


const manipulateBookInfo = (book) => {
  const confirmManipulate = document.querySelector(".manipulate_confirm");
  const bookImgManipulate = document.querySelector(".book-img_manipulate");
  const bookNameManipulate = document.querySelector(".book-name_manipulate");
  const bookAuthorManipulate = document.querySelector(".book-author_manipulate");

  let inputFile = book.url;

  bookImgManipulate.addEventListener('change', (event) => {
    const selectedFile = event.target.files[0];

    if (selectedFile) {
      const reader = new FileReader();

      reader.onload = function (event) {
        inputFile = event.target.result;
      };

      reader.readAsDataURL(selectedFile);
      if(inputFile) document.querySelector(".abc").src=inputFile;
    } else {
      // Reset the image if no file is selected
      return;
    }
  });

  confirmManipulate.addEventListener("click", () => {
    const newUrl = inputFile || book.url;
    const newName = bookNameManipulate.value || book.name;
    const newAuthor = bookAuthorManipulate.value || book.author;
    
    book.url = newUrl;
    book.name = newName;
    book.author = newAuthor;

    console.log(book);
    window.alert("Book info has been changed!");
    toggleHidden(layout);
    toggleHidden(productManipulateDetail);
    addBookSectionBtn(main);
  });
};

const closeProductManipulateDetail = () => {
  const productManipulateDetailClose = document.querySelector(".product-manipulate_close");

  if (productManipulateDetail != null) {
    layout.onclick = (event) => {
      toggleHidden(productManipulateDetail);
    };
  }

  productManipulateDetailClose.addEventListener("click", () => {
    toggleHidden(layout);
    toggleHidden(productManipulateDetail);
  });
};

const openProductManipulateDetail = (btn) => {
  const btnId = parseInt(btn.getAttribute("id").split("-")[1]);
  const book = bookList.find((bookToFind) => bookToFind.id === btnId);

  console.log(book);
  const html = `
    <article class="product-manipulate">
      <button class="product-manipulate_close">
        <i class="fa-solid fa-x"></i>
      </button>
      <section class="product-manipulate_image">
        <img src="${book.url}" alt="" width="180px" height="280px" />
        <img src="Img/blank_img.png" alt="" width="180px" height="280px" class="abc" />
      </section>
      <section class="product-manipulate_info">
        <label>Image:</label>
        <input type="file" name="" class="book-img_manipulate" />
        <label>Name:</label>
        <input type="text" placeholder="${book.name}" class="book-name_manipulate"/>
        <label>Author:</label>
        <input type="text" placeholder="${book.author}" class="book-author_manipulate" />
        <label>Price:</label>
        <input type="text" placeholder="${book.price}(.000&#8363;)" class="book-price_manipulate" />
      </section>
      <button class="manipulate_confirm" id="${book.id}"><i class="fa-solid fa-check"></i></button>
    </article>
  `;

  main.insertAdjacentHTML("afterbegin", html);
  productManipulateDetail = document.querySelector(".product-manipulate");
  toggleHidden(layout);
  return book;
};

const toggleProductManipulateDetail = (btn) => {
  const book = openProductManipulateDetail(btn);
  manipulateBookInfo(book);
  closeProductManipulateDetail();
};

const addManipulateEvent = () => {
  btnProductManipulateList.forEach((btn) => {
    btn.addEventListener("click", () => {
      toggleProductManipulateDetail(btn);
    });
  });
};


addLayoutEvent();
