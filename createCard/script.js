function createCard(title, cName, views, monthsOld, duration, thumbnail) {
    let viewStr;

    if (views < 1000) {
        viewStr = views ;
    } else if (views >= 1000000) {
        viewStr = (views / 1000000).toFixed(2) + "M";
    } else {
        viewStr = (views / 1000).toFixed(2) + "K";
    }
    
    let html = `<div class="card">
        <div class="image">
            <img src="${thumbnail}" alt="">
            <div class="capsule">${duration}</div>
            </div>
        <div class="text">
            <h2 class="js">${title}</h2>
            <p>${cName} . ${viewStr} views . ${monthsOld} months ago</p>
        </div>
    </div>`;
    
    document.querySelector(".container").innerHTML += html;
    return
}

createCard(
    "JavaScript Exercise 14 - Async Await Mastery",
    "CodeWithHarry",
    934000,
    1,
    "12:45",
    "https://i.ytimg.com/vi/Tto8TS-fJQU/hqdefault.jpg?sqp=-oaymwEmCKgBEF5IWvKriqkDGQgBFQAAiEIYAdgBAeIBCggYEAIYBjgBQAE=&rs=AOn4CLBZuFJLjuPAQDJKM2cBmJYacdTvyQ"
);
createCard(
    "JavaScript Exercise 14 - Async Await Mastery",
    "CodeWithHarry",
    934000,
    1,
    "12:45",
    "https://i.ytimg.com/vi/WvG-R-xXouA/hqdefault.jpg?sqp=-oaymwEmCKgBEF5IWvKriqkDGQgBFQAAiEIYAdgBAeIBCggYEAIYBjgBQAE=&rs=AOn4CLCqn0dRvLKhSNHMcGjcvpdwj3re6w"
);
createCard(
    "JavaScript Exercise 14 - Async Await Mastery",
    "CodeWithHarry",
    934000,
    1,
    "12:45",
    "https://i.ytimg.com/an_webp/-mJFZp84TIY/mqdefault_6s.webp?du=3000&sqp=COjX4sMG&rs=AOn4CLD4y--vlzAKgQThIQ0scBVDlbPDJw"
);
createCard(
    "JavaScript Exercise 14 - Async Await Mastery",
    "CodeWithHarry",
    934000,
    1,
    "12:45",
    "https://i.ytimg.com/an_webp/d9oF3MNzmuk/mqdefault_6s.webp?du=3000&sqp=CMnE4sMG&rs=AOn4CLBLjoxqyhTXP6t06qXvz6W8dLK-Qw"
);
createCard(
    "JavaScript Exercise 14 - Async Await Mastery",
    "CodeWithHarry",
    934000,
    1,
    "12:45",
    "https://i.ytimg.com/vi/BP-w99ZINTc/hqdefault.jpg?sqp=-oaymwEXCOADEI4CSFryq4qpAwkIARUAAIhCGAE=&rs=AOn4CLDhqzr9hEn6lY_XYXgKXgISh6V_pg"
);
createCard(
    "JavaScript Exercise 14 - Async Await Mastery",
    "CodeWithHarry",
    934000,
    1,
    "12:45",
    "https://i.ytimg.com/vi/CB3pEMl9TOA/hqdefault.jpg?sqp=-oaymwEXCOADEI4CSFryq4qpAwkIARUAAIhCGAE=&rs=AOn4CLB-rD98KVJFMAeQnGjoA-2bl-z28g"
);
createCard(
    "JavaScript Exercise 14 - Async Await Mastery",
    "CodeWithHarry",
    587,
    1,
    "12:45",
    "https://i.ytimg.com/vi/ANzPM5-lwXc/hqdefault.jpg?sqp=-oaymwEXCOADEI4CSFryq4qpAwkIARUAAIhCGAE=&rs=AOn4CLBycnsq8zAjpy5j69LxLcRD68sIZw"
);
createCard(
    "JavaScript Exercise 14 - Async Await Mastery",
    "CodeWithHarry",
    93400000,
    1,
    "12:45",
    "https://i.ytimg.com/vi/InigFUSiPl8/hqdefault.jpg?sqp=-oaymwEXCOADEI4CSFryq4qpAwkIARUAAIhCGAE=&rs=AOn4CLBopCvyN3q5sxFRxnUvs2DjScHRtg"
);

document.getElementById("btn").addEventListener('click',function(){
    
    createCard(
    "JavaScript Exercise 14 - Async Await Mastery",
    "CodeWithHarry",
    587,
    1,
    "12:45",
    "https://i.ytimg.com/vi/ANzPM5-lwXc/hqdefault.jpg?sqp=-oaymwEXCOADEI4CSFryq4qpAwkIARUAAIhCGAE=&rs=AOn4CLBycnsq8zAjpy5j69LxLcRD68sIZw"
);
})