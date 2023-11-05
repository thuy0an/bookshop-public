const btnManageProduct = document.querySelector(".option-product");
const btnPendingOrders = document.querySelector(".opntion-orders");
const btnStatistics = document.querySelector(".option-statistics");
const optionContainer = document.querySelector(".option-container");
const customer={
  username:"thaikid204",
  password:"thaikid2@@",
  name:"tk123",
  id:0
};

const bookList = [
  {
    name: "Chain Gang All Stars",
    author: "Nana Kwame Adjei-Brenyah",
    url: "fictionimg/img1.webp",
    price: 4.7,
    type: "fiction",
    id:0
  },
  {
    name: "Where there was Fire",
    author: "John Manuel Arias",
    url: "fictionimg/img2.webp",
    price: 21.22,
    type: "fiction",
    id:1
  },
  {
    name: "In Memoriam",
    author: "Alice Winn",
    url: "fictionimg/img3.webp",
    price: 8.99,
    type: "fiction",
    id:2
  },
  {
    name: "The East Indian",
    author: "Brindan Charry",
    url: "fictionimg/img4.webp",
    price: 12.22,
    type: "fiction",
    id:3
  },
  {
    name: "Open Throat",
    author: "Henry Hoke",
    url: "fictionimg/img5.webp",
    price: 12.81,
    type: "fiction",
    id:4
  },

  {
    name: "The Berry Pickers",
    author: "Amanda Peters",
    url: "fictionimg/img6.webp",
    price: 7.97,
    type: "fiction",
    id:5
  },
  {
    name: "Iron Flame",
    author: "Rebecca Yarros",
    url: "fictionimg/img7.webp",
    price: 4.89,
    type: "fiction",
    id:6
  },
  {
    name: "Rouge",
    author: "Mona Awad",
    url: "fictionimg/img8.webp",
    price: 7.45,
    type: "fiction",
    id:7
  },
  {
    name: "The Hacienda",
    author: "Isabel Canas",
    url: "fictionimg/img9.webp",
    price: 3.95,
    type: "fiction",
    id:8
  },
  {
    name: "The Rabbit Hutch",
    author: "Tess Gunty",
    url: "fictionimg/img10.webp",
    price: 7.11,
    type: "fiction",
    id:9
  },
];
const orderList = new Map();
const cartList = new Map();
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
      const html = ` <ul class="order-container">
          <li class="book-name">${book.name}</li>
          <li>quatity: 1</li>
          <li class="book-price">${book.price.toFixed(2)}$</li>
          <button class="book-btn" id="${book.id}"></button>
        </ul>`;
      document
        .querySelector(`.customer-order_container-${key}`)
        .insertAdjacentHTML("beforeend", html);
    });
  });
};
// 
bookList.forEach((book) => {
  const html = `<div class="book-container"> <ul >
      <li class="book-name">${book.name}</li>
      <li>quatity: 1</li>
      <li class="book-price">${book.price.toFixed(2)}$</li>
      <button class="book-btn" id="book-${book.id}"></button>
    </ul></div>`;
    optionContainer.insertAdjacentHTML("beforeend", html);
});
const btnList=document.querySelectorAll(".book-btn");
btnList.forEach((btn)=>{
  
  btn.addEventListener("click",()=>{
    const bookId=btn.getAttribute("id").slice(-1);
    addToCart(bookList[bookId],currentCustomer.id);
  })
})
const 
currentCustomer=customer
// const btnBuy=document.querySelector(".buy");
// btnBuy.addEventListener("click",()=>{
//   addToOrder(customer.id)
// })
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