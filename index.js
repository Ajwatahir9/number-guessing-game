

const secretNumber = Math.floor(Math.random() *100)+1;
const Guess = document.getElementById('guess');
const checkBtn = document.getElementById('checkbtn');
const message = document.getElementById('message');

document.addEventListener("contextmenu", function(e) {
    e.preventDefault();
    alert("Right-click is disabled on this page!");
});



checkBtn.addEventListener('click',function(){
    const userGuess = Number(Guess.value);
    if(userGuess=== secretNumber){
        message.textContent = "Congratulations! You guessed the number!";
    }
    else if( userGuess > secretNumber){
        message.textContent = "Too high! Try again.";
    }
    else if(userGuess < secretNumber){
        message.textContent = "Too low! Try again.";
    }
   
})


