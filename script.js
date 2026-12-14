let createBtn = document.querySelector(".button");
let disForm = document.querySelector(".container");
let cancelbtn = document.querySelector("#close");
let form = document.querySelector("form");
let submitbtn = document.querySelector("#btn");
let userContainer = document.querySelector(".user-container")
let isUpdate = false;
let indexofUpdate;
let userArr = JSON.parse(localStorage.getItem("userArr")) || [];

let renderUi = () => {
    userContainer.innerHTML = "";
    userArr.forEach((val, index) => {
        userContainer.innerHTML += `<div class="user-card">
            <div class="img">
                <img src="${val.imgUrl}"
                    alt="user image">
            </div>
            <div class="text">
                <p id="name">${val.name}</p>
                <p id="mail">${val.email}</p>
            </div>
            <div class="btns">
                <button class="user-button" role="button" onclick ="updateUser(${index})" >Update</button>
                <button class="user-button" role="button" onclick ="delUser(${index})">Delete</button>
            </div>
        </div>`;
    });
};

form.addEventListener("submit", (e) => {

    e.preventDefault();
    let name = form[0].value;
    let email = form[1].value;
    let imgUrl = form[2].value;
    let userObj = {
        name,
        email,
        imgUrl
    };
    if (isUpdate) {
        userArr[indexofUpdate] = userObj;
        isUpdate = false;
        indexofUpdate = null;
    } else {
        userArr.push(userObj);
    };

    localStorage.setItem("userArr",JSON.stringify(userArr));
    renderUi();

    form.reset();
    disForm.style.display = "none";
});

let delUser = (index) => {
    userArr.splice(index, 1);
    localStorage.setItem("userArr",JSON.stringify(userArr));
    renderUi();
};
let updateUser = (index) => {
    indexofUpdate = index;
    isUpdate = true;
    let userforUpdate = userArr[index];

    form[0].value = userforUpdate.name;
    form[1].value = userforUpdate.email;
    form[2].value = userforUpdate.imgUrl;
    disForm.style.display = "flex"




};


createBtn.addEventListener("click", () => {
    form.reset();
    disForm.style.display = "flex";

});
cancelbtn.addEventListener("click", () => {
    disForm.style.display = "none";
});
renderUi();

