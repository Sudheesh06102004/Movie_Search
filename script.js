// const hearts = document.querySelectorAll(".heart-btn");
// hearts.forEach(function(heart){
//     heart.addEventListener("click",function(){
//         heart.style.fontSize="25px";
//         if(heart.textContent==="♡"){
//             heart.textContent="♥";
//             heart.style.color="orange";
//         }
//         else{
//             heart.textContent="♡";
//             heart.style.color="black";
//         }
//     })
// })


// function showpage(showid){
//     document.getElementById("home-page").style.display="none";
//     document.getElementById("wishlist-page").style.display="none";
//     document.getElementById("about-page").style.display="none";

//     document.getElementById(showid).style.display="block";
// }


// const API_URL="https://api.themoviedb.org/3/movie/popular";
// async function getMovies(){
//     const response=await fetch(API_URL,{
//         headers:{
//             Authorization:`Bearer ${ACCESS_TOKEN}`,
//             accept:"application/json"
//         }
//     })
//     const data=await response.json();
//     console.log(data);

//     const movieList = document.getElementById("popular-list");
//     data.results.forEach(function(movie) {
//         movieList.innerHTML += `
//         <div class="movie-card">
//             <img src="https://image.tmdb.org/t/p/w500${movie.poster_path}" alt="Movie Poster">
//             <h3 class="movie-title">${movie.title}</h3>
//             <p class="movie-info">${movie.release_date ? movie.release_date.substring(0, 4) : "N/A"} | ⭐ ${movie.vote_average.toFixed(1)}</p>
//             <div class="card-buttons">
//                 <button class="heart-btn">♡</button>
//                 <button class="details-btn">View Details</button>
//             </div>
//         </div>
//         `;
//     });
// }
// getMovies();


//Trending API Url
// const API_URL="https://api.themoviedb.org/3/trending/all/week";
// async function getMovies(){
//     const response=await fetch(API_URL,{
//         headers:{
//             Authorization:`Bearer ${ACCESS_TOKEN}`,
//             accept:"application/json"
//         }
//     })
//     const data=await response.json();
//     console.log(data);
// }
// getMovies();