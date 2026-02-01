document.addEventListener("DOMContentLoaded", function() {
    const span = document.getElementById("count");
    const btn = document.getElementById("count-btn");

    let count = 0;
    btn.addEventListener("click", () => {
        count++;
        
        span.textContent = count;
    })


})