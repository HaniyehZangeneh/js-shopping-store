import { getCookie, setCookie } from "../utils/cookie.js";
import { postData } from "../utils/httpsReq.js";

const inputBox = document.querySelectorAll("input");
const loginButton = document.querySelector("button");

const loginHandler = async (event) => {
  event.preventDefault();
  const username = inputBox[0].value;
  const password = inputBox[1].value;

  const response = await postData("auth/login", {
    username: username,
    password: password,
  });
  setCookie(response.token);
  location.assign("index.html");
};

const authorizationHandler = () => {
  const cookie = getCookie();
  if (cookie) {
    location.assign("index.html");
  }
};

loginButton.addEventListener("click", loginHandler);
document.addEventListener("DOMContentLoaded", authorizationHandler);
