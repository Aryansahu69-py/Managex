let createBtn = document.querySelector(".button");
let disForm = document.querySelector(".container");
let cancelbtn = document.querySelector("#close");
let form = document.querySelector("form");
let submitbtn = document.querySelector("#btn");

let userArr = [];

form.addEventListener("submit" , (e) =>{
    e.preventDefault();
    let name = form[0].value ;
    let email = form[1].value;
    let imgUrl = form[2].value;
    let userObj = {
        name , 
        email ,
        imgUrl
    };
    userArr.push(userObj);
    form.reset();
    disForm.style.display = "none";
});



createBtn.addEventListener("click" , () =>{
    disForm.style.display = "flex";
});
cancelbtn.addEventListener("click",() =>{
    disForm.style.display = "none";
});