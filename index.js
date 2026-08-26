const love = document.querySelector(".love-button");
const con = document.querySelector(".container");
console.log(con);

love.addEventListener("click", function () {
 document.querySelector(".intro").classList.add("d-none");
 document.querySelector(".love-button").classList.add("d-none");
 document.querySelector(".e").classList.remove("d-none")
});
