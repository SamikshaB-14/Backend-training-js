// Write a JavaScript for loop that will iterate from 0 to 15.
// For each iteration, it will check if the current number is odd or even, and
// display a message to the screen

// This code runs as soon as the page is loaded
window.onload = function() {
    document.write("<h1>Welcome to Gammastack</h1>");
    document.write("0-15 Even or Odd using for loop</br></br>");
    // looping from 0 to 15
    for(let i = 0; i <= 15; i++) {

        if (i%2 === 0){
            document.write(`${i} is even.</br>`); 
        } else {
            document.write(`${i} is odd.</br>`);
        }
    }
    
   // Find the element with the ID 'output' and set its content to the outputMessage
   document.getElementById("output").innerHTML = outputMessage;
};
  




