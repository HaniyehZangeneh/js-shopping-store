import { getData } from "../utils/httpsReq.js";
import { getCookie } from "../utils/cookie.js";

const productsContainer = document.getElementById("products");
const loginButton = document.getElementById("login");
const dashboardButton = document.getElementById("dashboard");
const input = document.querySelector("input");
const searchButton = document.querySelector("button");
const categoryList = document.querySelectorAll("li");

let allproducts = null;
let searchValue = "";
let category = "all";

const renderProducts = (products) => {
  console.log(products);
  productsContainer.innerHTML = "";
  products.forEach((product) => {
    const jsx = `
    <div>
      <img src=${product.image} alt=${product.title}  />
      <h3>${product.title.split(" ").splice(0, 3).join(" ")}</h3>
      <div id="price">
        <span>$ ${product.price}</span>
        <button><i class="fa-solid fa-cart-shopping"></i></button>
      </div>
      <div id="rate">
      <i class="fa-solid fa-star"></i>
        <span>${product.rating.rate}</span>
      </div>
      <div id="count">
        <i class="fa-solid fa-user"></i>
        <span>${product.rating.count}</span>
      </div>
    </div>
    `;
    productsContainer.innerHTML += jsx;
  });
};

const getProducts = async () => {
  allproducts = await getData("products");
  renderProducts(allproducts);
  const cookie = getCookie();
  if (cookie) {
    loginButton.style.display = "none";
  } else {
    dashboardButton.style.display = "none";
  }
};

const handleSearchAndCategory = () => {
  const filteredProducts = allproducts.filter((product) => {
    if (category === "all") {
      return product.title.toLocaleLowerCase().includes(searchValue);
    } else {
      return (
        product.title.toLocaleLowerCase().includes(searchValue) &&
        product.category.toLocaleLowerCase() === category
      );
    }
  });
  renderProducts(filteredProducts);
};

const searchHandler = () => {
  searchValue = input.value.toLocaleLowerCase().trim();
  handleSearchAndCategory();
};

const categoryHandler = (event) => {
  category = event.target.innerText.toLocaleLowerCase();
  categoryList.forEach((i) => {
    if (i.innerText.toLocaleLowerCase() === category) {
      i.className = "selected";
    } else {
      i.classList = "";
    }
  });
  handleSearchAndCategory();
};

document.addEventListener("DOMContentLoaded", getProducts);
searchButton.addEventListener("click", searchHandler);
categoryList.forEach((li) => {
  li.addEventListener("click", categoryHandler);
});
