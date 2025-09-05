const messages = [
    'Reading your Files',
    'Password files Detected',
    'Sending all passwords and personal files to server',
    'Cleaning up'
];
//Step 01 : Create the Messages
//WE create an arrya called messages that stores all the text we want to show one by one.

const terminal = document.getElementById("terminal");
//Step:02 Grab the Terminal Element 
//WE get the <div id ="terminal"> from the HTML so we can add messages to it later using JavaScript
function wait(ms){
    return new Promise(resolve => setTimeout(resolve,ms));
}
//Step 03 :Create a Delay Function 
//This function is like sleep() in other languages
//How it works:
//waits(2000) will pause the code for 2 seconds
//setTimeout(...,ms) runs something after ms (milliseconds).
//We return a Promise so we can 
async function showMessages(){
    //Create an Async Function so we can use await inside it. Async functions are special they allow you to pause and resume code using await
    for (let i = 0 ; i <message.length;i++){
        const delay = Math.floor(Math.random()*7000) +1000;//1 to 7 seconds
        await wait (delay);
    // loop through all messages 
    //We use a for loop to go through each message
    //Math.random() gives a number between 0 and 1.
    //Multiply by 7000 -> gives between 0 to 6999
    //Add 1000 now we get between 1000 to 7999ms(1 to 7 seconds).
    //await wait(delay) wait before showing each message
    // so Every message will appear after a random delay
    terminal.innerHTML += `\n${messages[i]}<span class = "blinking">....</span>`;
    //We add the message to the terminal div using innerHTML We add a span to make the three dots blink using CSS
    }
    await wait(2000);
    terminal.innerHTML +=`\n\n Hacking Completed!!`;
}
showMessages();
