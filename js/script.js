const viewBtns = document.querySelectorAll("main figure button");
const popUp = document.querySelector(".popup");
const body = document.querySelector("body");

viewBtns.forEach((btn) => {
  btn.onclick = () => {
    popUp.classList.add("active");
    body.classList.add("covered");
    popUp.querySelector(".close").onclick = () => {
      popUp.classList.remove("active");
      body.classList.remove("covered");
    };
  };
});
