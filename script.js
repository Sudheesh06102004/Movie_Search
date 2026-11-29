const hearts = document.querySelectorAll(".heart-btn");

hearts.forEach(function(heart){
    heart.addEventListener("click",function(){
        heart.style.fontSize="25px";
        if(heart.textContent==="♡"){
            heart.textContent="♥";
            heart.style.color="orange";
        }
        else{
            heart.textContent="♡";
            heart.style.color="black";
        }
    })
})