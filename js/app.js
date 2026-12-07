// core variables
let count = 0;

//references
const textOne = document.getElementById("text");
const button = document.getElementById("button0");


//event
button.addEventListener("click",() => {
  //code runs here when button is clicked
  changeText()
  increaseNumber()
  updateNumber()
})

// functions
function updateNumber () {
  textOne.innerText = count.toString();
}

function increaseNumber() {
  count++;
}

function changeText () {
  button.innerText = "Ouch!";
}


textOne.innerText = "This text is red";
textOne.style.color = "indigo";
