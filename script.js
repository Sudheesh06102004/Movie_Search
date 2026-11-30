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


function showpage(showid){
    document.getElementById("home-page").style.display="none";
    document.getElementById("wishlist-page").style.display="none";
    document.getElementById("about-page").style.display="none";

    document.getElementById(showid).style.display="block";
}


const API_URL="https://api.themoviedb.org/3/movie/popular";
async function getMovies(){
    const response=await fetch(API_URL,{
        headers:{
            Authorization:`Bearer ${ACCESS_TOKEN}`,
            accept:"application/json"
        }
    })
    const data=await response.json();
    console.log(data);
}
getMovies();