const display = document.getElementById("display");
const buttonsContainer = document.querySelector(".buttons");

buttonsContainer.addEventListener("click",function(e){
    const value = e.target.innerText;
    //gets the visible text content of the element that triggered the event

    if(e.target.tagName !== "BUTTON") return;
    //The tag namae of HTML element you cliked-uppercase
    //if you click that button,the output will be BUTTON
    //returns is used because if the clicked element is not a button,then stop the function right here
    if(value ==="C"){
        display.value ="";
    }
    else if (value ==="="){
        try{
            display.value = eval(display.value);
            //display.value contains a string like "2+3*4"
            //eval(display.value) calculates the result ->14
            //display.value = 14 ->Shows the result in the display
        }catch{
            display.value ="Error";
        }
        
    }else{
        display.value += value;
        //It adds the clicked button's value (like 7,+,etc) to whatever is currently shown in the display
    }

});
//e is an event object which gets automatically passed to your event handler function (like click,keydown,etc) and gives you info about what just happened
//target -> the actual HTML element you interacted with (clicked)
//.innerText ->returns the text inside that element(what you see on the screen)