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

const ACCESS_TOAKEN="eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIwZTVhODdjM2E5YmEzMmY4MTgzOGNlZTA1NWRhNzQyNiIsIm5iZiI6MTc5NjAwMzU5Ni4xMzEsInN1YiI6IjZiMGNkNzBjZmY3M2EwNjU0MGUyZWZmNCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.NLkIWbNb2q7s-j9As_N1zkW8yN7WV44cr09C70Zx0PA";
const API_URL="https://api.themoviedb.org/3/configuration";
async function getMovies(){
    const response=await fetch(API_URL,{
        headers:{
            Authorization:`Bearer ${ACCESS_TOAKEN}`,
            accept:"application/json"
        }
    })
    const data=await response.json();
    console.log(data);
}
getMovies();