import { bookList } from "./bookFile.js";

//List
const orderList = new Array();
orderList.unshift(
  {
    userId: 15,
    orderId: 14,
    date: "03-11-2023",
    total: 2000,
    status: 1,
    bookArr: [
      { ...bookList[10], quantity: 19 },
      { ...bookList[11], quantity: 2 },
      { ...bookList[12], quantity: 3 },
      { ...bookList[13], quantity: 5 },
    ],
  },
  {
    userId: 15,
    orderId: 15,
    date: "05-11-2023",
    total: 3500,
    status: 0,
    bookArr: [
      { ...bookList[20], quantity: 21 },
      { ...bookList[21], quantity: 3 },
      { ...bookList[22], quantity: 3 },
      { ...bookList[23], quantity: 4 },
    ],
  },
  {
    userId: 15,
    orderId: 16,
    date: "10-11-2023",
    total: 4800,
    status: 2,
    bookArr: [
      { ...bookList[30], quantity: 5 },
      { ...bookList[31], quantity: 3 },
      { ...bookList[32], quantity: 1 },
      { ...bookList[33], quantity: 1 },
    ],
  },
  {
    userId: 15,
    orderId: 17,
    date: "12-11-2023",
    total: 2700,
    status: 1,
    bookArr: [
      { ...bookList[40], quantity: 2 },
      { ...bookList[41], quantity: 3 },
      { ...bookList[42], quantity: 4 },
      { ...bookList[43], quantity: 5 },
    ],
  },
  {
    userId: 15,
    orderId: 18,
    date: "15-11-2023",
    total: 4200,
    status: 0,
    bookArr: [
      { ...bookList[5], quantity: 6 },
      { ...bookList[6], quantity: 7 },
      { ...bookList[7], quantity: 2 },
      { ...bookList[8], quantity: 2 },
    ],
  },
  {
    userId: 15,
    orderId: 19,
    date: "18-11-2023",
    total: 3000,
    status: 2,
    bookArr: [
      { ...bookList[15], quantity: 1 },
      { ...bookList[16], quantity: 2 },
      { ...bookList[17], quantity: 3 },
      { ...bookList[18], quantity: 3 },
    ],
  },
  {
    userId: 15,
    orderId: 20,
    date: "20-11-2023",
    total: 2500,
    status: 1,
    bookArr: [
      { ...bookList[25], quantity: 1 },
      { ...bookList[26], quantity: 1 },
      { ...bookList[27], quantity: 1 },
      { ...bookList[28], quantity: 1 },
    ],
  },
  {
    userId: 15,
    orderId: 21,
    date: "22-11-2023",
    total: 1800,
    status: 0,
    bookArr: [
      { ...bookList[35], quantity: 2 },
      { ...bookList[36], quantity: 2 },
      { ...bookList[37], quantity: 2 },
      { ...bookList[38], quantity: 1 },
    ],
  },
  {
    userId: 15,
    orderId: 22,
    date: "23-11-2023",
    total: 3200,
    status: 2,
    bookArr: [
      { ...bookList[45], quantity: 3 },
      { ...bookList[46], quantity: 3 },
      { ...bookList[47], quantity: 3 },
      { ...bookList[48], quantity: 4 },
    ],
  },
  {
    userId: 15,
    orderId: 23,
    date: "25-11-2023",
    total: 3800,
    status: 1,
    bookArr: [
      { ...bookList[1], quantity: 1 },
      { ...bookList[2], quantity: 3 },
      { ...bookList[3], quantity: 2 },
      { ...bookList[4], quantity: 5 },
    ],
  }
);

//
const cartList = new Map();
const favoriteList = new Map();
// Cart
const btnOpenCart = document.querySelector(".btn-open_cart");
// Order
const btnAddToOrder = document.querySelector(".btn-add_order");
// Book
let deletedBook = 0; //Global variables to count how many books has been deleted in other to display the exact amount of book needed for a page
let btnBookCartList; //=document.querySelector(".btn-book_cart");
let btnBookFavoriteList; //=document.querySelector(".btn-book_favorite");

// Customer
let currentUser;
const userList = new Array();
userList.push({
  username: "Thai",
  id: 2,
});
userList.push({
  username: "Duy ",
  id: 1,
});
let bookCountArray = new Array();

// Slider
const sliderList = document.querySelector(".slider-list");
const sliderItems = document.querySelectorAll(".slider-item");
const dots = document.querySelectorAll(".slider-dots li");
const prevSliderBtn = document.getElementById("prev");
const nextSliderBtn = document.getElementById("next");

// Admin
// Login , Signup
let totalRevenue = 0;
let totalSold = 0;
let statisticRevenueLabel; //=document.querySelector(".statistic-revenue");
let statisticSoldLabel; //=document.querySelector(".statistic-sold");
let btnDeleteUserList; //=document.querySelectorAll(".user-data_button");
const btnLogin = document.querySelector(".login_btn");
const btnOpenLogin = document.querySelector(".login-open_btn");
const btnOpenRegister = document.querySelector(".register-open_btn");
const btnRegister = document.querySelector(".register_btn");
const inputPassword = document.querySelector(".input-password_register");
const inputPasswordLogin = document.querySelector(".input-password_login");
const inputUsernameLogin = document.querySelector(".input-username_login");
let addBookAuthorInput; //=document.querySelector(".add-author_input");
let addBookFileInput; //=document.querySelector(".add-file_input");
let addBookNameInput; //=document.querySelector("add-name_input");
let addBookPriceInput; //=document.querySelector(".add-price_input");
let addBookRatingSelect; //=document.querySelector(".add-rating_select");
let addBookTypeSelect; // = document.querySelector(".add-type_select");
let adminMode = 0;
let btnAddBookConfirm; //= document.querySelector(".btn-add_confirm");
let btnAddClose; //=document.querySelector(".btn-add_close")
let btnAddProduct; //=document.querySelector("btn-manipulate_add")
let btnAdminAccess; //= document.querySelector(".btn-admin_access");
let btnCLoseManipulateDetail; //=document.querySelector(".btn-manipulate_close")
let btnDeleteProductList; //=document.querySelectorAll(".btn-manipulate_delete")
let btnManipulateAdd; //=document.querySelector(".btn-manipulate_add");
let btnManipulateProductList;
let containerStatisticSection; //= document.querySelector(".statistic-section");;
let btnNavigationOrder = document.querySelector(".btn-navigation_order");
let btnNavigationProduct = document.querySelector(".btn-navigation_product");
let btnStatistic; //=document.querySelector("btn-statistic");
let btnNavigationStatistic = document.querySelector(
  ".btn-navigation_statistic"
);

let btnNavigationUser = document.querySelector(".btn-navigation_user");
let btnOrderClose; //=document.querySelector(".btn-order_close");
let btnOrderConfirm; //=document.querySelector(".btn-order_confirm");
let btnOrderDataList; //=document.querySelector(".order-data");
let btnOrderDecline; //=document.querySelector(".btn-order_decline");
let btnSortAmount; //=document.querySelector(".btn-sort_amount");
let btnSortConfirm; //=document.querySelector(".btn-sort_confirm");
let btnSortDecline; //=document.querySelector(".btn-sort_decline");
let btnSortOrder; //=document.querySelector(".btn-sort_order");
let btnSortPending; //=document.querySelector(".btn-sort_pending");
let btnSortUser; //=document.querySelector(".btn-sort_user");
let containerManageOrder; // = document.querySelector(".admin-order_container");
let containerManageStatistic; //= document.querySelector(".admin-statistic_container");
let containerManageUser; // = document.querySelector(".admin-user_container");
let containerMangeProduct; //= document.querySelector(".admin-product_container");
let containerManipulateAdd; //=docuement.querySelector('.manipulate-add_container');
let containerManipulateDetail; //= document.querySelector(".manipulate-detail");
let containerOrderDetail; //=document.querySelector(".order-detail")
let containerOrderSection; //=document.querySelector(".order-section");
let containerUserSection; //=document.querySelectir(".user-section");
let manipulateAddImage;
const inputUsernameRegister = document.querySelector(
  ".input-username_register"
);
// Element
const main = document.querySelector("main");
const body = document.querySelector("body");
// Ultility
const layout = document.querySelector(".layout");
// Product Page
// //
// //
const bookPerPage = 12;
let bookSecionInnerContainer;
let bookSectionOuterContainer;
let btnPaginationList = ""; //=document.querySelectorAll(".btn-pagination");
let btnPaginationNext = ""; //=document.querySelector('.btn-pagination_next);
let btnPaginationPrevious = ""; //=document.querySelector(".btn-pagination-prev");
let currentPage = 0;
let totalPage = 0;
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
//   currentUser = userList.find((user) => {
//     if (user.username == username && user.password == password)
//       return user;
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

// const updateCart = (book) => {
//   const currentCart = cartList.get(currentUser.id);
//   if (!currentCart) {
//     const bookSet = new Set();
//     book.quantity = 1;
//     bookSet.add(book);
//     cartList.set(currentUser.id, bookSet);
//   } else {
//     const oldCartSize = currentCart.size;
//     currentCart.add(book);
//     if ((oldSize = currentCart.size)) {
//       currentCart.forEach((bookToFind) => {
//         if (bookToFind.name == book.name && bookToFind.id == book.id)
//           book.quantity++;
//       });
//     } else {
//       book.quantity = 1;
//       currentCart.add(book);
//     }
//   }
// };
// const addBtnCartEvent = () => {
//   btnBookCartList.forEach((btn) => {
//     btn.addEventListener("click", updateCart);
//   });
// };
// addBtnCartEvent();

// // Order function
// //
// //
// const calcTotalOrder = (bookSet) => {
//   const bookArr = Array.from(bookSet);
//   let total = books.reduce((accumulator, book) => {
//     accumulator += (book.price*book.quantity);
//   }, 0);
//   return total;
// };
// const getOrderInfo=(books)=>{
//   let bookName = books.reduce((accumulator, book) => {
//   accumulator += `${book.quantity+"x"+book.name}; `;
// }, "");
// return bookName;
// }
// const updateOrder = () => {
//   const currentUserCart = cartList.get(currentUser.id);
//   const order = {
//     userId: "",
//     orderId: "",
//     date: "",
//     total: 0,
//     status:0,
//     bookArr:[],
//    info:""
//   };
//   if (!currentUserCart) return;
//   order.bookArr = currentUserCart;
//   order.total = calcTotalOrder(currentUserCart);
//   order.date = new Intl.DateTimeFormat("vi-VN", {
//     second: "2-digit",
//     minute: "2-digit",
//     hour: "2-digit",
//     day: "2-digit",
//     month: "2-digit",
//     year: "2-digit",
//   }).format(new Date());
//     order.bookArr=currentUserCart;
//     order.info=getOrderInfo(currentUserCart);
//   orderList.unshift(order);
//   order.orderId = orderList.length;
//   cartList.delete(currentUser.id);
// };
// const addOrderEvent = () => {
//   btnAddToOrder.addEventListener("click", updateOrder);
// };

// // Display Book
const displayStar = (rating) => {
  let star = "";
  for (let i = 0; i < rating; i++) star += "⭐";
  return star;
};
const toggleHidden = (element) => {
  element.classList.toggle("hidden");
};
const addLayoutEvent = () => {
  layout.addEventListener("click", () => {
    toggleHidden(layout);
  });
};
addLayoutEvent();
const generatePaginationButton = () => {
  let page = (bookList.length - deletedBook) / bookPerPage;
  let btnHtml = "";
  let count = 1;
  while (count < page + 1) {
    btnHtml += `<button class="btn-pagination btn-pagination_page" id="page-${Math.round(
      count
    )}">${Math.round(count)}</button>\n`;
    count++;
  }
  return btnHtml;
};
const generateConditionalInteract = (book) => {
  //Tao layout interact va cac button tuong ung voi trang admn hoac user
  const buttonHtml =
    adminMode == 1
      ? ` <button class="btn-book_manipulate btn-book" id="book-${book.id}">
 <i class="fa-solid fa-pencil"></i>
</button>
<button class="btn-book_delete btn-book" id="book-${book.id}">
<i class="fa-solid fa-trash"></i>
</button>`
      : ` <button class="btn-book_favorite btn-book" id="book-${book.id}">
  <i class="fa-solid fa-heart"></i>
</button>
<button class="btn-book_cart btn-book" id="book-${book.id}">
  <i class="fa-solid fa-cart-plus"></i>
</button>`;

  return buttonHtml;
};
const insertBookSection = (parent) => {
  currentPage = 0;
  const btnAddHtml =
    adminMode == 1
      ? ` 
  <button class="btn-option_manipulate btn-manipulate_add btn-admin"><i class="fa-solid fa-plus"></i></button>
`
      : "";
  const bookSectionHtml = `<section class="book-section_outer">
    <section class="admin-product_container book-section_inner"></section>
    <div class="pagination-btn_container">
      <button class="btn-pagination_previous btn-pagination">
        <
      </button>
      ${generatePaginationButton()}
      <button class="btn-pagination_next btn-pagination ">
        >
      </button>
    </div>
  </section>
  ${btnAddHtml}`; ///

  parent.innerHTML = bookSectionHtml; //Them bookSection vao trang
  bookSectionOuterContainer = document.querySelector(".book-section_outer");
  bookSecionInnerContainer = document.querySelector(".book-section_inner");
  btnPaginationPrevious = document.querySelector(".btn-pagination_previous");
  btnPaginationNext = document.querySelector(".btn-pagination_next");
  btnPaginationList = document.querySelectorAll(".btn-pagination_page");
  displayBook();
  addPaginationEvent();
  if (adminMode == 1) {
    //Chi add cac su kien delete va manipulate neu vao che do chinh sua sach cua admin
    btnManipulateAdd = document.querySelector(".btn-manipulate_add");
    addDeleteProductEvent();
    addManipulateEvent();
    manipulateAddBook();
  }
};
const displayBook = () => {
  let bookHTML = "";
  const bookStartIndex = currentPage * bookPerPage;
  let bookCount = currentPage * bookPerPage + bookPerPage; //Vi tri cua cuon sach cuoi cung phai display trong vong lap
  for (
    let i = bookStartIndex; //Vi tri index cua cuon sach phai display dau tien dua theo trang hien tai
    i < bookCount && i < bookList.length; //Vong lap chi dung khi den vi tri sach cuoi cung phai display trong trang hoac khi da het Array sach
    i++
  ) {
    if (bookList[i]?.isDeleted != undefined) {
      bookCount++;
      continue;
      //Neu sach da co thuoc tinh da~ xoa' thi tang so sach phai display trong trang len va nhay qu alan lap tiep theo
    }
    bookHTML += `<div class="book-outer">
    <div class="book-inner">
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
      <p class="book-price">${formatTotal(bookList[i].price)}&#x20AB;</p>
      <div class="book-interact  id="book-${bookList[i].id}">
     ${generateConditionalInteract(bookList[i])}
    </div>
    </div>
    </div>`;
  }
  bookSecionInnerContainer.innerHTML = bookHTML; //Them so sach vua duoc cong don vao 1 template String  vao inner boook section
  if (adminMode == 1) {
    btnDeleteProductList = document.querySelectorAll(".btn-book_delete"); //Lay ra cac nut xoa sach cua tung div sach co trong trang
    btnManipulateProductList = document.querySelectorAll(
      ".btn-book_manipulate"
    ); //Lay ra cac nut sua sach cua tung div sach co trong trang
  } else {
    btnBookCartList = document.querySelectorAll(".btn-book_cart");
    btnBookFavoriteList = document.querySelectorAll(".btn-book_favorite");
  }
};

const addPaginationEvent = () => {
  totalPage = Math.ceil((bookList.length - deletedBook) / bookPerPage); //Dung ceil de lam tron so trang cho cac cuon sach le ra 1 trang moi.Tru them deletebook de giam so phan tu tao ra trang moi vi se khong display no ra
  btnPaginationList[0].classList.add("active-btn"); //Khi vua load pagination trang dau tien hay phan tu thu [0] cua list btnPagination se la activeButton
  const updateButtonStates = () => {
    btnPaginationPrevious.disabled = currentPage === 0; //Cap nhat button prev va next lien tuc de disable no khi bam cac so page khac nhau
    btnPaginationNext.disabled = currentPage === totalPage - 1;
  };
  const handlePageButtonClick = (btn) => {
    const btnId = parseInt(btn.getAttribute("id").split("-")[1]) - 1; //Id cua button co dang page-x nen ta se split ra duoc 2 phan tu va phan tu thu 2 =[1] se la  id page hin tai sau do parseInt vi ban dau no la string trong Html
    if (btnId !== currentPage) {
      currentPage = btnId; //page hien tai se tuong ung voi id da dat cho button sau khi bam
      displayBook(); //Load sach tuong ung voi trang hien tai
      updateButtonStates(); //Cap nhat trang thai cho 2 button prev va next de disabled neu la trang dau hoac trang cuoi
      highlightActiveButton(); //highlight cho button duoc chon hien tai
    }
  };
  const highlightActiveButton = () => {
    btnPaginationList.forEach((btn) => {
      const btnId = parseInt(btn.getAttribute("id").split("-")[1]) - 1; //Lay id cua button
      if (btnId === currentPage) {
        btn.classList.add("active-btn"); //Thay doi mau sac cho btn vua duoc bam
      } else {
        btn.classList.remove("active-btn"); //Xoa class highlight cho button neu khong phai nut vua duoc bam, hay clear trang thai cho nut cu
      }
    });
  };

  btnPaginationPrevious.disabled = true; ///Khi vua vao thi se o trang 1 nen se disabled nut prev
  btnPaginationNext.addEventListener("click", () => {
    currentPage++; //Khi bam vao next thi trang hien tai tang len 1
    displayBook();
    updateButtonStates(); //Cap nhat trang thai cho nut cua trang+1
    highlightActiveButton(); //Highlight cho nut vua duoc active va go di mau cua nu cu
  });

  btnPaginationPrevious.addEventListener("click", () => {
    if (currentPage === 0) return;
    currentPage--;
    displayBook();
    updateButtonStates();
    highlightActiveButton();
    if (adminMode == 1) {
      addDeleteProductEvent();
      addManipulateEvent();
      //Neu o trang thai admin va o mode manage product thi se them nut xoa san pham cho tung cuon sach va them su kien xoa va su kien sua thong tin sach
    }
  });

  btnPaginationList.forEach((btn) => {
    btn.addEventListener("click", () => {
      handlePageButtonClick(btn);
      if (adminMode == 1) {
        addDeleteProductEvent();
        addManipulateEvent();
      }
    });
  });
};
const addDeleteProductEvent = () => {
  btnDeleteProductList.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (window.confirm("Xac nhan xoa san pham: ") == false) return;
      const bookId = btn.getAttribute("id").split("-");
      bookList[bookId[1]].isDeleted = true;
      deletedBook++;
      totalPage = Math.ceil((bookList.length - deletedBook) / bookPerPage);
      insertBookSection(main);
    });
  });
};

const manipulateBookInfo = (book) => {
  const confirmManipulate = document.querySelector(".manipulate_confirm");
  const manipulateImageInput = document.querySelector(
    ".manipulate-image_input"
  );
  const manipulateNameInput = document.querySelector(".manipulate-name_input");
  const manipulateAuthorInput = document.querySelector(
    ".manipulate-author_input"
  );
  const manipulateTypeSelect = document.querySelector(
    ".manipulate-type_select"
  );
  const manipulateRatingSelect = document.querySelector(
    ".manipulate-rating_select"
  );
  const manipulatePriceInput = document.querySelector(
    ".manipulate-price_input"
  );
  let selectType = null;
  let selectRating = null;
  let inputFile = null;
  manipulateImageInput.addEventListener("change", (event) => {
    const selectedFile = event.target.files[0];
    if (selectedFile) {
      const reader = new FileReader();
      reader.onload = function (event) {
        inputFile = event.target.result;
        if (inputFile) {
          document.querySelector(".manipulate-image_new").src = inputFile;
        }
      };
      reader.readAsDataURL(selectedFile);
    } else {
      return;
    }
  });
  manipulateRatingSelect.addEventListener("change", () => {
    selectRating = manipulateRatingSelect.value;
  });
  manipulateTypeSelect.addEventListener("change", () => {
    selectType = manipulateTypeSelect.value;
  });

  confirmManipulate.addEventListener("click", () => {
    const bookImg = inputFile ?? book.url;
    const bookName = manipulateNameInput.value ?? book.name;
    const bookAuthor = manipulateAuthorInput.value ?? book.author.price;
    const bookType = selectType ?? book.type;
    const bookRating = selectRating ?? book.rating;
    const bookPrice = manipulatePriceInput.value ?? book.price;
    book.url = bookImg;
    book.name = bookName;
    book.author = bookAuthor;
    book.type = bookType;
    book.price = bookPrice;
    book.rating = bookRating;
    window.alert("Book info has been changed!");
    toggleHidden(layout);
    toggleHidden(containerManipulateDetail);
    insertBookSection(main);

    //sau khi da confirm thi dong div manipulate detail va cap nhat thong tin
  });
};

const closeProductManipulateDetail = () => {
  const containerManipulateDetailClose = document.querySelector(
    ".btn-manipulate_close"
  );

  if (containerManipulateDetail != null) {
    layout.onclick = (event) => {
      toggleHidden(containerManipulateDetail);
      containerManipulateDetail.remove();
    };
  }

  containerManipulateDetailClose.addEventListener("click", () => {
    toggleHidden(layout);
    toggleHidden(containerManipulateDetail);
  });
};

const openProductManipulateDetail = (btn) => {
  const btnId = parseInt(btn.getAttribute("id").split("-")[1]);
  const book = bookList.find((bookToFind) => bookToFind.id == btnId);
  const html = `
    <article class="manipulate-detail">
      <button class="btn-manipulate_close">
        <i class="fa-solid fa-x"></i>
      </button>
      <section class="manipulate-image_container">
        <img src="${
          book.url
        }" alt="" width="180px" height="300px" class="manipulate-image_old"/>
        <img src="Img/blank_img.png" alt="" width="180px" height="300px" class="manipulate-image_new" />
      </section>
      <section class="manipulate-input_container">
        <label>Image:</label>
        <input type="file" name="" class="manipulate-image_input" />
        <label>Name:</label>
        <input type="text" placeholder="${
          book.name
        }" class="manipulate-name_input"/>
        <label>Author:</label>
        <input type="text" placeholder="${
          book.author
        }" class="manipulate-author_input" />
        <label>Type:</label>
        <select class="manipulate-type_select">
          <option value="english">English</option>
          <option value="psychology">Psychology</option>
          <option value="chinese">Chinese</option>
          <option value="japanese">Japanese</option>
          <option value="manga">Manga</option>
          <option value="finance">Finance</option>
        </select>
        <label>Rating:</label>
        <select class="manipulate-rating_select">
        <option value="1">1</option>
        <option value="2">2</option>
        <option value="3">3</option>
        <option value="4">4</option>
        <option value="5">5</option>
      </select>
        <label>Price:</label>
        <input type="text" placeholder="${formatTotal(
          book.price
        )}&#8363;" class="manipulate-price_input" />
      </section>
      <button class="manipulate_confirm" id="${
        book.id
      }"><i class="fa-solid fa-check"></i></button>
    </article>
    
  `;

  main.insertAdjacentHTML("afterbegin", html);
  containerManipulateDetail = document.querySelector(".manipulate-detail");
  toggleHidden(layout);
  return book; //Khi bat div chinh sua sach len thi return ve cuon sach de cho viec thay doi thong tin sach trong bookFile
};

const toggleProductManipulateDetail = (btn) => {
  const book = openProductManipulateDetail(btn);
  manipulateBookInfo(book);
  closeProductManipulateDetail();
};
const addManipulateEvent = () => {
  btnManipulateProductList.forEach((btn) => {
    btn.addEventListener("click", () => {
      toggleProductManipulateDetail(btn);
    });
  });
};

const openManipulateAdd = () => {
  const addManipulateHtml = `
  <article class="manipulate-add_container">
  <button class="btn-add_close">
    <i class="fa-solid fa-x"></i>
  </button>
 
    <img src="Img/blank_img.png" alt="" width="180px" height="280px" class="manipulate-add_image" />
  </section>
  <section class="add-input_container">
    <label>Image:</label>
    <input type="file" name="" class="add-image_input" class="add-file_input" />
    <label>Name:</label>
    <input type="text" placeholder="Ex: Harry Potter" class="add-name_input"/>
    <label>Author:</label>
    <input type="text" placeholder="Ex: J.K.Rowling" class="add-author_input" />
    <label>Type:</label>
    <select class="add-type_select">
      <option value="english">English</option>
      <option value="psychology">Psychology</option>
      <option value="chinese">Chinese</option>
      <option value="japanese">Japanese</option>
      <option value="manga">Manga</option>
      <option value="finance">Finance</option>
    </select>
    <label>Rating:</label>
    <select class="add-rating_select">
    <option value="1">1</option>
    <option value="2">2</option>
    <option value="3">3</option>
    <option value="4">4</option>
    <option value="5">5</option>
  </select>
    <label>Price:</label>
    <input type="text" placeholder="123(.000&#8363;)" class="add-price_input" />
  </section>
  <button class="btn-add_confirm" id="book-id"><i class="fa-solid fa-check"></i></button>
</article>
  `;
  main.insertAdjacentHTML("beforeend", addManipulateHtml);
  containerManipulateAdd = document.querySelector(".manipulate-add_container");
  manipulateAddImage = document.querySelector(".manipulate-add_image");
  btnAddClose = document.querySelector(".btn-add_close");
  addBookNameInput = document.querySelector(".add-name_input");
  addBookAuthorInput = document.querySelector(".add-author_input");
  addBookPriceInput = document.querySelector(".add-price_input");
  addBookFileInput = document.querySelector(".add-image_input");
  addBookTypeSelect = document.querySelector(".add-type_select");
  addBookRatingSelect = document.querySelector(".add-rating_select");
  btnAddBookConfirm = document.querySelector(".btn-add_confirm");
  toggleHidden(layout);
};
const closeManipulateAdd = () => {
  if (containerManipulateAdd != null) {
    layout.onclick = (event) => {
      toggleHidden(containerManipulateAdd);
      containerManipulateAdd.remove();
    };
  }

  btnAddClose.addEventListener("click", () => {
    toggleHidden(layout);
    containerManipulateAdd.remove();
  });
};
const addBookToListEvent = () => {
  let inputFile = null;
  let selectRating = addBookRatingSelect.value;
  let selectType = addBookTypeSelect.value;
  addBookFileInput.addEventListener("change", (event) => {
    const selectedFile = event.target.files[0];
    if (selectedFile) {
      const reader = new FileReader();
      reader.onload = function (event) {
        inputFile = event.target.result;
        if (inputFile) {
          manipulateAddImage.src = inputFile;
        }
      };
      reader.readAsDataURL(selectedFile);
    } else {
      return;
    }
  });
  addBookRatingSelect.addEventListener("change", () => {
    selectRating = addBookRatingSelect.value;
  });
  addBookTypeSelect.addEventListener("change", () => {
    selectType = addBookTypeSelect.value;
  });
  btnAddBookConfirm.addEventListener("click", () => {
    const bookName = addBookNameInput.value;
    const bookPrice = parseInt(addBookPriceInput.value);
    const bookAuthor = addBookPriceInput.value;
    const bookImage = inputFile;
    const bookType = selectType;
    const bookRating = selectRating;
    if (
      bookName &&
      bookAuthor &&
      bookPrice &&
      bookImage &&
      bookType &&
      bookRating
    ) {
      let book = {
        name: bookName,
        price: bookPrice,
        author: bookAuthor,
        url: bookImage,
        type: bookType,
        rating: bookRating,
        id: 0,
      };
      bookList.unshift(book);
      book.id = bookList.length;
      containerManipulateAdd.remove();
      toggleHidden(containerManipulateAdd);
      toggleHidden(layout);
      insertBookSection(main);
      window.alert("Added new book to File~");
    } else {
      window.alert("Must fill all book information!");
      containerManipulateAdd.remove();
      toggleHidden(layout);
      openManipulateAdd();
    }
  });
};
const manipulateAddBook = () => {
  btnManipulateAdd.addEventListener("click", () => {
    openManipulateAdd();
    addBookToListEvent();
    closeManipulateAdd();
  });
};
const formatTotal = (number) => {
  const numberString = String(number);
  let result = "";
  for (let i = numberString.length - 1, count = 0; i >= 0; i--, count++) {
    if (count > 0 && count % 3 === 0) {
      result = "." + result;
    }
    result = numberString[i] + result;
  }
  return result;
};
const orderStatus = (status) => {
  if (status == 0) return "Pending";
  if (status == 1) return "Confirm";
  if (status == 2) return "Decline";
};
const orderStatusStyle = (status) => {
  if (status == 0) return "gold";
  else if (status == 1) return "#00d664";
  else return "#f53b57";
};
const toggleSortStatus = (element) => {
  if (element.classList.contains("down")) {
    element.classList.remove("down");
    element.classList.add("up");
  } else {
    element.classList.remove("up");
    element.classList.add("down");
  }
};

const insertOrderSection = () => {
  adminMode = 2;
  const orderSectionHtml = ` <section class="admin-order_container">
  <table class="manage-order_table">
    <thead>
      <tr>
        <th class="order-section_heading">User ID</th>
        <th class="order-section_heading">Order ID</th>
        <th class="order-section_heading">Order Date</th>
        <th class="order-section_heading">Total Money</th>
        <th class="order-section_heading">Status</th>
      </tr>
    </thead>
    <tbody class="order-section">
      
      </tbody>
  </table>
  </section>
  <div class="admin-sort_container">
  <button class="btn-sort_icon btn-admin"><i class="fa-solid fa-sort"></i></button>
  <button class="btn-sort_user btn-admin" title="Sort by user Id"><i class="fa-solid fa-person-arrow-down-to-line"></i></button>
  <button class="btn-sort_amount btn-admin" title="Sort by amount"><i class="fa-solid fa-sort-amount-down"></i></button>
  <button class="btn-sort_order btn-admin" title="Sort by order Id"><i class="fa-solid fa-arrow-down-9-1"></i></button>
  <button class="btn-sort_confirm btn-admin" title="View confirmed order"><i class="fa-solid fa-check"></i></button>
  <button class="btn-sort_decline btn-admin" title="View declined order"><i class="fa-regular fa-circle-xmark"></i></button>
  <button class="btn-sort_pending btn-admin" title="View pending order"><i class="fa-solid fa-ellipsis"></i></button>
  </div>`;
  main.innerHTML = orderSectionHtml;
  containerOrderSection = document.querySelector(".order-section");
  btnSortUser = document.querySelector(".btn-sort_user");
  btnSortOrder = document.querySelector(".btn-sort_order");
  btnSortAmount = document.querySelector(".btn-sort_amount");
  btnSortConfirm = document.querySelector(".btn-sort_confirm");
  btnSortDecline = document.querySelector(".btn-sort_decline");
  btnSortPending = document.querySelector(".btn-sort_pending");
  insertOrderData(orderList);
  orderSortEvent();
};
const insertOrderData = (orderList) => {
  let orderDataHtml = " ";
  orderList.forEach((order) => {
    orderDataHtml += `
    <tr class="order-data" id="order-${order.orderId}">
    <td class="data-user_id">Cus${order.userId}</td>
    <td class="data-order_id">Ord${order.orderId}</td>
    <td class="data-order_date">${order.date}</td>
    <td class="data-order_total">${formatTotal(order.total)}&#x20AB;</td>
    <td  class="data-order_status" style="color:${orderStatusStyle(
      order.status
    )}">${orderStatus(order.status)}</td>
  </tr>`;
  });
  containerOrderSection.innerHTML = orderDataHtml;
  btnOrderDataList = document.querySelectorAll(".order-data");
  addOrderDetailEvent();
};
const openOrderDetail = (orderData) => {
  const orderId = parseInt(orderData.getAttribute("id").split("-")[1]);

  const order = orderList.find((orderToFind) => orderToFind.orderId == orderId);
  const detailHtml = `
  <div class="order-detail" id="order-${order.orderId}">
  <button class="btn-order_close"><i class="fa-solid fa-x"></i></button>
  <p class="order-label"><strong>User Id</p></strong>
  <p class="order-user_id">${order.userId}</p>
  <p class="order-label"><strong>Order Id</p></strong>
  <p class="order-order_id">${order.orderId}</p>
  <p class="order-label"><strong>Order info: </p></strong>
  <p class="order-info">${order.info}</p>
  <p class="order-label"><strong>Order date</p></strong>
  <p class="order-date">${order.date}</p>
  <p class="order-label"><strong>Address</p></strong>
  <p order-address>${1}</p>
  <p class="order-label"><strong>Total</p></strong>
  <p class="order-total">${order.total}&#x20AB;</p>
  <p class="order-label"><strong>Status</strong></p>
  <p class="order-status" style="color:${orderStatusStyle(
    order.status
  )}">${orderStatus(order.status)}</p>
  <div class="btn-order_container">
  <button class="btn-order_decline">Decline</button>
  <button class="btn-order_confirm">Confirm</button>
</div>
  `;
  main.insertAdjacentHTML("beforeend", detailHtml);
  containerOrderDetail = document.querySelector(".order-detail");
  btnOrderClose = document.querySelector(".btn-order_close");
  btnOrderConfirm = document.querySelector(".btn-order_confirm");
  btnOrderDecline = document.querySelector(".btn-order_decline");
  validateOrderEvent(order);
  toggleHidden(layout);
};
const closeOrderDetail = () => {
  if (adminMode == 2) {
    layout.onclick = () => {
      toggleHidden(containerOrderDetail);
      containerOrderDetail.remove();
      return;
    };
    btnOrderClose.addEventListener("click", () => {
      toggleHidden(layout);
      toggleHidden(containerOrderDetail);
      containerOrderDetail.remove();
    });
  }
};
const validateOrderEvent = (order) => {
  btnOrderConfirm.addEventListener("click", () => {
    const index = orderList.findIndex((o) => o.orderId == order.orderId);
    orderList[index].status = 1;
    toggleHidden(layout);
    toggleHidden(containerOrderDetail);
    containerOrderDetail.remove();
    insertOrderSection();
  });
  btnOrderDecline.addEventListener("click", () => {
    const index = orderList.findIndex((o) => o.orderId == order.orderId);
    orderList[index].status = 2;
    toggleHidden(layout);
    toggleHidden(containerOrderDetail);
    containerOrderDetail.remove();
    insertOrderSection();
  });
};
const addOrderDetailEvent = () => {
  btnOrderDataList.forEach((btn) => {
    btn.addEventListener("click", () => {
      openOrderDetail(btn);
      closeOrderDetail();
    });
  });
};
const orderSortEvent = () => {
  btnSortUser.addEventListener("click", () => {
    console.log(1);
    const orderListSort = orderList.slice();
    if (btnSortUser.classList.contains("down")) {
      orderListSort.sort((ordA, ordB) => ordB.userId - ordA.userId);
      btnSortUser.innerHTML = `<i class="fa-solid fa-person-arrow-down-to-line"></i>`;

      toggleSortStatus(btnSortUser);
    } else {
      orderListSort.sort((ordA, ordB) => ordA.userId - ordB.userId);
      btnSortUser.innerHTML = `<i class="fa-solid fa-person-arrow-up-from-line"></i>`;
      toggleSortStatus(btnSortUser);
    }
    insertOrderData(orderListSort);
  });
  btnSortOrder.addEventListener("click", () => {
    const orderListSort = orderList.slice();
    if (btnSortOrder.classList.contains("down")) {
      orderListSort.sort((ordA, ordB) => ordB.orderId - ordA.orderId);
      btnSortOrder.innerHTML = `<i class="fa-solid fa-arrow-down-9-1"></i>`;
      toggleSortStatus(btnSortOrder);
    } else {
      orderListSort.sort((ordA, ordB) => ordA.orderId - ordB.orderId);
      btnSortOrder.innerHTML = `<i class="fa-solid fa-arrow-up-1-9"></i>`;
      toggleSortStatus(btnSortOrder);
    }

    insertOrderData(orderListSort);
  });
  btnSortAmount.addEventListener("click", () => {
    const orderListSort = orderList.slice();

    if (btnSortAmount.classList.contains("down")) {
      orderListSort.sort((ordA, ordB) => ordB.total - ordA.total);
      btnSortAmount.innerHTML = `<i class="fa-solid fa-arrow-down-wide-short"></i>`;
      toggleSortStatus(btnSortAmount);
    } else {
      orderListSort.sort((ordA, ordB) => ordA.total - ordB.total);
      btnSortAmount.innerHTML = `<i class="fa-solid fa-arrow-up-short-wide"></i>`;
      toggleSortStatus(btnSortAmount);
    }

    insertOrderData(orderListSort);
  });
  btnSortConfirm.addEventListener("click", () => {
    const orderListSort = new Array();
    orderList.forEach((order) => {
      if (order.status == 1) orderListSort.push(order);
    });
    insertOrderData(orderListSort);
  });
  btnSortDecline.addEventListener("click", () => {
    const orderListSort = new Array();
    orderList.forEach((order) => {
      if (order.status == 2) orderListSort.push(order);
    });
    insertOrderData(orderListSort);
  });
  btnSortPending.addEventListener("click", () => {
    const orderListSort = new Array();
    orderList.forEach((order) => {
      if (order.status == 0) orderListSort.push(order);
    });
    insertOrderData(orderListSort);
  });
};
const calcTotalSpent = (userId) => {
  let total = orderList.reduce((accumulator, order) => {
    if (order.userId == userId) {
      accumulator += order.total;
    }
    return accumulator;
  }, 0);
  return total;
};
const insertUserSection = () => {
  adminMode = 3;
  const userSectionHtml = `  <section class="admin-user_container">
  <table class="manage-user_table">
    <thead>
      <tr>
        <th class="user-section_heading">User Id</th>
        <th class="user-section_heading">Username</th>
        <th class="user-section_heading">Total Spent</th>
        <th class="user-section_heading">Join Date</th>
        <th class="user-section_heading">Delete User</th>
      </tr>
    </thead>
    <tbody class="user-section">
      </tbody>
  </table>
</section>`;
  main.innerHTML = userSectionHtml;
  containerUserSection = document.querySelector(".user-section");
  insertUserData();
  deleteUserEvent();
};

const insertUserData = () => {
  userList.forEach((user) => {
    if (user.isDeleted) return;
    const userDataHtml = `
    <tr class="user-data">
          <td class="user-data_id">${user.id}</td>
          <td class="user-data_username">${user.username}</td>
          <td class="user-data_total">${formatTotal(
            calcTotalSpent(user.id)
          )}</td>
          <td class="user-data_date">${"24/11/2004"}</td>
          <td class="user-data_button" id="user-${
            user.id
          }"><button class="user-data_delete" ><i class="fa-solid fa-user-slash"></i></button></td>
    </tr>
    `;
    containerUserSection.insertAdjacentHTML("beforeend", userDataHtml);
  });
  btnDeleteUserList = document.querySelectorAll(".user-data_button");
};
const deleteUserEvent = () => {
  btnDeleteUserList.forEach((btn) => {
    btn.addEventListener("click", () => {
      let result = window.confirm("Confirm delete user?");
      if (!result) return;
      const userId = parseInt(btn.getAttribute("id").split("-")[1]);
      if (userId) {
        const userDelete = userList.find((user) => user.id == userId);
        if (userDelete) {
          userDelete.isDeleted = true;
          insertUserSection();
        }
      }
    });
  });
};
const insertStatisticSection = () => {
  const statisticSectionHtml = `
  <section class="admin-statistic_container">
    <table class="statistic-product_table">
      <thead>
        <tr>
          <th class="statistic-section_heading">Book Id</th>
          <th class="statistic-section_heading">Book name</th>
          <th class="statistic-section_heading">Type</th>
          <th class="statistic-section_heading">Quantity Sold</th>
        </tr>
      </thead>
      <tbody class="statistic-section">

      </tbody>
    </table>
    <p class="statistic-p">Total Sold: <span class="statistic-sold statistic-label"></span></p>
    <p class="statistic-p">Total Revenue: <span class="statistic-revenue statistic-label"</p>
  </section>
  <button class="btn-statistic_chart btn-statistic btn-admin"><i class="fa-solid fa-chart-simple"></i></button>`;
  main.innerHTML = statisticSectionHtml;
  containerStatisticSection = document.querySelector(".statistic-section");
  statisticRevenueLabel = document.querySelector(".statistic-revenue");
  statisticSoldLabel = document.querySelector(".statistic-sold");
  btnStatistic = document.querySelector(".btn-statistic");
  addBtnStatisticEvent();
  insertStatisticData();
};

const insertStatisticData = () => {
  const bookCountMap = new Map();
  orderList.forEach((order) => {
    order.bookArr.forEach((book) => {
      const { id, quantity, name, type, price } = book;

      if (bookCountMap.has(id)) {
        bookCountMap.set(id, {
          count: bookCountMap.get(id).count + quantity,
          name,
          type,
        });
      } else {
        bookCountMap.set(id, { count: quantity, name, type, price });
      }
    });
    //chuyen doi thanh map de de su dung
  });
  bookCountArray = [...bookCountMap].map(([id, details]) => ({
    id,
    count: details.count,
    name: details.name,
    type: details.type,
    price: details.price,
  }));
  let bookTdHtml = "";
  const bookTempArr = [...bookCountArray].sort((a, b) => b.count - a.count);
  bookTempArr.forEach((book) => {
    console.log(book);
    bookTdHtml += ` <tr class="statistic-data">
<td class="statistic-data_id">${book.id}</td>
<td class="statistic-data_name">${book.name}</td>
<td class="statistic-data_type">${book.type}</td>
<td class="statistic-data_count">${book.count}</td>
</tr>`;
    totalSold+=book.count;
    totalRevenue+=(book.count*book.price);
    console.log(totalRevenue);
  });

  containerStatisticSection.innerHTML = bookTdHtml;
  statisticSoldLabel.textContent=totalSold
  statisticRevenueLabel.textContent=formatTotal(totalRevenue);
};

const loadChartJsAndRender = () => {
  const chartJsScript = document.createElement("script");
  chartJsScript.src = "https://cdn.jsdelivr.net/npm/chart.js";
  document.head.appendChild(chartJsScript);

  chartJsScript.onload = () => {
    const chartJsPluginScript = document.createElement("script");
    chartJsPluginScript.src =
      "https://cdn.jsdelivr.net/npm/chartjs-plugin-datalabels@2.0.0";
    document.head.appendChild(chartJsPluginScript);
    chartJsPluginScript.onload = () => {
      renderChartSection();
    };
  };
};

const renderChartSection = () => {
  main.innerHTML = `<section class="admin-chart_container " ><canvas id="bookStatisticChart"></canvas></section>
  <button class="btn-statistic btn-statistic_table btn-admin"><i class="fa-solid fa-table"></i></button>`;
  btnStatistic = document.querySelector(".btn-statistic");
  addBtnStatisticEvent();
  createChart();
};

const createChart = () => {
  let psychology = 0;
  let chinese = 0;
  let finance = 0;
  let japanese = 0;
  let manga = 0;
  let english = 0;
  const xValue = [
    "Psychology",
    "Chinese",
    "Finance",
    "Japanese",
    "Manga",
    "English",
  ];
  console.log(bookCountArray);
  const barColors = ["red", "green", "blue", "orange", "yellow", "brown"];
  bookCountArray.forEach((book) => {
    switch (book.type) {
      case "Psychology":
        psychology += book.count;
        break;
      case "Chinese":
        chinese += book.count;
        break;
      case "Finance":
        finance += book.count;
        break;
      case "Japanese":
        japanese += book.count;
        break;
      case "Manga":
        manga += book.count;
        break;
      case "English":
        english += book.count;
        break;
      default:
        break;
    }
  });

  new Chart("bookStatisticChart", {
    type: "bar",
    data: {
      labels: xValue,
      datasets: [
        {
          label: "",
          backgroundColor: barColors,
          data: [psychology, chinese, finance, japanese, manga, english],
        },
      ],
    },
    plugins: [ChartDataLabels],
    options: {
      plugins: {
        title: {
          display: true,
          text: "Product Type Analysis",
          font: {
            size: 20,
          },
        },
        datalabels: {
          color: "black",
          font: {
            weight: "bolder",
            size: 16,
          },
          anchor: "end",
          align: "top",
          legend: { display: false },
        },
      },
      responsive: true,
      maintainAspectRatio: false,
    },
  });
};
const addBtnStatisticEvent = () => {
  btnStatistic.addEventListener("click", () => {
    if (btnStatistic.classList.contains("btn-statistic_chart")) {
      loadChartJsAndRender();
    } else if (btnStatistic.classList.contains("btn-statistic_table")) {
      insertStatisticSection();
    }
  });
};
const addNavigationAdminEvent = () => {
  btnNavigationStatistic.addEventListener("click", insertStatisticSection);
  btnNavigationOrder.addEventListener("click", insertOrderSection);
  btnNavigationProduct.addEventListener("click", () => {
    adminMode = 1; //Cap nhat trang thai dang o mode sua sach
    insertBookSection(main); //Them vao book section
  });
  btnNavigationUser.addEventListener("click", insertUserSection);
};
addNavigationAdminEvent();
