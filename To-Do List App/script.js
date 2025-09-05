const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");  

function addTask(){
    if(inputBox.value === ''){
        alert("You must write something!");
    }
    else{
        let li = document.createElement("li");
        li.innerHTML = inputBox.value;
        listContainer.appendChild(li);
        let span = document.createElement("span");
        span.innerHTML = "🗑️";
        li.appendChild(span);
        //Append span as the child element of li
    }
    inputBox.value ='';
    saveData();
}

listContainer.addEventListener("click",function(e){
    if(e.target.tagName ==="LI"){
        e.target.classList.toggle("checked");
        saveData();
    }
    else if(e.target.tagName ==='SPAN'){
        e.target.parentElement.remove();
        saveData();
    }
},false);

function saveData(){
    localStorage.setItem("data",listContainer.innerHTML);
    //in the variable named data we will have store innerHTML OF list-container in out localStorage for that we use the keyword setItem
}
// to display the data we added when we refresh the website and it doesn't get lost
function showTask(){
    listContainer.innerHTML  = localStorage.getItem("data");
    //getItem is used to show data
}
showTask();