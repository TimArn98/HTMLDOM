const textOne = document.getElementById("text");
const button = document.getElementById("button0");
textOne.innerText = "This text is red";
textOne.style.color = "indigo";
button.addEventListener("click",() => {
  //code runs here when button is clicked
  changeText()
})

function changeText () {
  button.innerText = "Ouch!";
}
