// core variables
let count = 0;
let increasePerClick = 10;

//references
const textOne = document.getElementById("text");
const button = document.getElementById("button0");


//event
button.addEventListener("click",() => {
  //code runs here when button is clicked
  changeText()
  increaseNumber(increasePerClick);
  updateNumber()
})

// functions
function updateNumber () {
  textOne.innerText = count.toString();
}

function increaseNumber(increment) {
  count += increment;
}

function changeText () {
  button.innerText = "The number goes up!";
}


textOne.innerText = "This text is red";
textOne.style.color = "red";
