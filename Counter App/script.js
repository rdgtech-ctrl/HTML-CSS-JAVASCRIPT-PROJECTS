let count = 0;
const counterDisplay = document.getElementById("counter");
const incrementBtn = document.getElementById("increment");
const decrementBtn = document.getElementById("decrement");
const resetBtn = document.getElementById("reset");

//Function to scale the button briefly
function animateButton(btn){
    btn.style.transform = "scale(1.05)";
    btn.style.transition = "transform 0.1s ease";
    setTimeout(()=>{
        btn.style.transform="scale(1)"; //Returns original size
         //Reset after 100ms
         //function what you want to run and what is going to be the delay
    },100);
}
//Add event listeners
incrementBtn.addEventListener("click", () => {
    count++;
    counterDisplay.textContent = count;
    animateButton(incrementBtn);
    });
   
    //Reset after 100ms
    //.textContent gets all the text inside an element (including hidden elements) Replaces the entire text content when you assign a value
decrementBtn.addEventListener("click", () => {
    count--;//-1 will be done with the count value whenever the btn is clicked
    counterDisplay.textContent = count;
    animateButton(decrementBtn);

});
resetBtn.addEventListener("click",()=>{
    count = 0 ;
    counterDisplay.textContent=count;
    //.textContent gets all the text inside an element and replaces the entire text content when you assign a value
    animateButton(resetBtn);
})
   