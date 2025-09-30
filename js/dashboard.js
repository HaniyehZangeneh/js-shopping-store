import { getCookie } from "../utils/cookie.js";
import { getData } from "../utils/httpsReq.js";

const usersContainer = document.getElementById("container");
const logoutButton = document.getElementById("logout");

const renderUsers = (users) => {
  console.log(users);
  usersContainer.innerHTML = "";
  users.forEach((user) => {
    const jsx = `
     <div id="user">
      <h3>${user.id}</h3>
      <div>
        <p><i class="fa-solid fa-user"></i>Name:</p> 
        <span>${user.name.firstname} ${user.name.lastname}</span>
      </div>
      <div>
        <p><i class="fa-solid fa-paperclip"></i>Username:</p> 
        <span>${user.username}</span>
      </div>
       <div>
        <p><i class="fa-solid fa-envelope"></i>Email:</p> 
        <span>${user.email}</span>
      </div>
      <div>
        <p><i class="fa-solid fa-phone"></i>Phone:</p> 
        <span>${user.phone}</span>
      </div>
        <div>
        <p><i class="fa-solid fa-location-dot"></i>Address:</p> 
        <span>${user.address.city} ${user.address.street} ${user.address.zipcode}</span>
      </div>
    </div>
    `;
    usersContainer.innerHTML += jsx;
  });
};

const getUsersHandler = async () => {
  const allUsers = await getData("users");
  renderUsers(allUsers);
};

const authorizationHandler = () => {
  const cookie = getCookie();
  if (!cookie) {
    location.assign("index.html");
  }
};

const logoutHandler = () => {
  document.cookie = "token=; max-age=0";
  location.assign("auth.html");
};

document.addEventListener("DOMContentLoaded", authorizationHandler);
document.addEventListener("DOMContentLoaded", getUsersHandler);
logoutButton.addEventListener("click", logoutHandler);
