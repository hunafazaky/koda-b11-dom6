const input = document.querySelector("input");
const stateBtn = document.querySelector("button");
const icon = document.querySelector("img[alt='eye']");
let hideState = false;

stateBtn.addEventListener("click", (event) => {
  console.log(event.target);
  hideState = !hideState;
  if (!hideState) {
    icon.setAttribute("src", "/assets/eye.svg");
    input.setAttribute("type", "password");
  } else {
    icon.setAttribute("src", "/assets/eye-off.svg");
    input.setAttribute("type", "text");
  }
});
