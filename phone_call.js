const time = document.getElementById('time');//getting the time


//function for backspace;
const backspace = document.querySelector('.backspace');



/*Function for getting the current time  */
function current () {
 time.innerText = new Date().toLocaleTimeString();
}

setInterval (current ,100);//making the time change after every 100 millisecond


//making it possible to type the numbers
const buttons = document.querySelectorAll('.button');//collating all the buttons into an array variable
const display = document.querySelector('#input');//assigning the input box to a variable


//function and event listener for each of the button to display in the input section
buttons.forEach(button => {
    button.addEventListener("click", () => {
        display.value += button.innerText;
    })

  
})



//function to delete the last number
backspace.addEventListener("click", () => {
  //first way of doing it 
   /*let arr = display.value.split('');   //creating an array and assigning the value of display into it
   arr.pop(); //removing the last character from the array
   display.value = arr.join('');*/ //turning the array to number characters

   //Another way of doing such
  display.value =  display.value.toString(); //converting the value of the input into a string and assignign it to the input
  display.value = display.value.slice(0,-1);//cutting the characters from the first to second to the last because we want to remove the last character
})



//assigning the call button to variable call
const callButton = document.querySelector('.call');

let elmnt =  document.createElement('p');//creating p tag for the message
    elmnt.classList.add('alert');//adding a class to it 
    elmnt.textContent = "Check the number properly!!";//adding the error message

//Event listener for the call button inorder to store the input value into local storage for usage
callButton.addEventListener('click', () => {
    if(display.value[0] !== "0" || display.value.length - 1 < 10){
        document.querySelector('#main1').appendChild(elmnt);//adding the tag under the div
        display.value = '';
    } else{
          inputValue = display.value;
    localStorage.setItem('Value', inputValue);

    if(document.querySelector('#main1').contains(elmnt)){
        document.querySelector('#main1').removeChild(elmnt);
    }
    }
        
})

