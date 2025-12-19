let form = document.querySelector("form");
let input = document.querySelector("input");
let convertBtn = document.querySelector(".convert-btn");
let local = document.querySelector(".local span");
let utc = document.querySelector(".utc span");
let iso = document.querySelector(".iso span");

form.addEventListener("submit",(e)=>{
    e.preventDefault()
    let timeStamp = Number(input.value)
    
let date = new Date(timeStamp)
local.innerText = date.toLocaleString()
utc.innerText = date.toUTCString()
iso.innerText = date.toISOString()


})