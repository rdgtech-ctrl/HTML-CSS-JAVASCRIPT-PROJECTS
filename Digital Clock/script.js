// Level 1: js project to buid a Digital clock using setIntervaL(), Date and DOM manipulation.
function updateClock(){
    const now = new Date(); //Get current Date and time Sun Jul 13 2025 09:15:30 GMT+0530 (India Standard Time)
    let hours = now.getHours();//returns current hour(0to23)
    let minutes = now.getMinutes();//returns current minute(0to59)
    let seconds = now.getSeconds();//returns current second(0 to 59)
    
    //Add leading zeros(e.g,01 instead of 1)
    hours = hours < 10 ? "0" + hours:hours;
    // hours < 10 - checks if the value is less than 10 
    //"0"+hours --Adds a "0" in front (e.g.7->07)
    //:hours -> otherwise,just keept it as it is
    minutes = minutes < 10 ? "0"+minutes: minutes;
    seconds = seconds <10 ? "0"+seconds:seconds;

    const currentTime =`${hours}:${minutes}:${seconds}`;
    //this currentTime string is created fresh every second inside the setInterval() function
    //so everytime time changes, your're declaring a new currentTime it's not being modified later,just replaced.

    //Update the DOM 
    document.getElementById("clock").innerText=currentTime;
}
//call immediately to show time without 1 second delay
updateClock();

//update every second 
setInterval(updateClock,1000);