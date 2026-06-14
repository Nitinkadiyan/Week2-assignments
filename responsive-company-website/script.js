console.log("js connected");

const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

console.log(hamburger)
console.log(navLinks)

hamburger.addEventListener("click",()=>{
    navLinks.classList.toggle("active");
});