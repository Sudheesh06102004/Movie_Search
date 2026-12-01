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




//Featured movies API Url
const API_URL1="https://api.themoviedb.org/3/trending/all/week";
async function getFeaturedMovies(){
    const response=await fetch(API_URL1,{
        headers:{
            Authorization:`Bearer ${ACCESS_TOKEN}`,
            accept:"application/json"
        }
    })
    const data=await response.json();
    console.log(data);

    const withImage = data.results.filter(function(m){
        return m.backdrop_path;
    });
    const movie = withImage[Math.floor(Math.random() * withImage.length)];

    const featured = document.getElementById("featured");
    document.getElementById("featured-title").textContent = movie.title;
    document.getElementById("featured-overview").textContent = movie.overview.substring(0, 150) + "...";

    featured.style.backgroundImage = `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url(https://image.tmdb.org/t/p/w1280${movie.backdrop_path})`;
    featured.style.backgroundSize = "cover";
    featured.style.backgroundPosition = "center";
}
getFeaturedMovies();




//Popular Movies API Url
const API_URL2="https://api.themoviedb.org/3/movie/popular";
async function getpopularMovies(){
    const response=await fetch(API_URL2,{
        headers:{
            Authorization:`Bearer ${ACCESS_TOKEN}`,
            accept:"application/json"
        }
    })
    const data=await response.json();
    console.log(data);

    const movieList = document.getElementById("popular-list");
    data.results.forEach(function(movie) {
        movieList.innerHTML += `
        <div class="movie-card">
            <img src="https://image.tmdb.org/t/p/w500${movie.poster_path}" alt="Movie Poster">
            <h3 class="movie-title">${movie.title}</h3>
            <p class="movie-info">${movie.release_date ? movie.release_date.substring(0, 4) : "N/A"} | ⭐ ${movie.vote_average.toFixed(1)}</p>
            <div class="card-buttons">
                <button class="heart-btn">♡</button>
                <button class="details-btn">View Details</button>
            </div>
        </div>
        `;
    });
}
getpopularMovies();



//Trending API Url
const API_URL3="https://api.themoviedb.org/3/trending/all/week";
async function getTrendingMovies(){
    const response=await fetch(API_URL3,{
        headers:{
            Authorization:`Bearer ${ACCESS_TOKEN}`,
            accept:"application/json"
        }
    })
    const data=await response.json();
    console.log(data);

    const movieList = document.getElementById("trending-list");
    data.results.filter(function(movie){
        return movie.poster_path;})
        .forEach(function(movie){
        movieList.innerHTML += `
            <div class="movie-card">
                <img src="https://image.tmdb.org/t/p/w500${movie.poster_path}" alt="Movie Poster">
                <h3 class="movie-title">${movie.title}</h3>
                <p class="movie-info">${movie.release_date? movie.release_date.substring(0,4): "N/A"} | ⭐ ${movie.vote_average.toFixed(1)}</p>
                <div class="card-buttons">
                    <button class="heart-btn">♡</button>
                    <button class="details-btn">View Details</button>
                </div>
            </div>
        `
    });
}
getTrendingMovies();


//Top Rated API Url
const API_URL4="https://api.themoviedb.org/3/movie/top_rated";
async function getTopRatedMovies(){
    const response=await fetch(API_URL4,{
        headers:{
            Authorization:`Bearer ${ACCESS_TOKEN}`,
            accept:"application/json"
        }
    })
    const data=await response.json();
    console.log(data);

    const movieList = document.getElementById("toprated-list");

    data.results.filter(function(movie){
        return movie.poster_path})
        .forEach(function(movie){
            movieList.innerHTML += `
            <div class="movie-card">
                <img src="https://image.tmdb.org/t/p/w500${movie.poster_path}" alt="Movie Poster">
                <h3 class="movie-title">${movie.title}</h3>
                <p class="movie-info">${movie.release_date? movie.release_date.substring(0,4): "N/A"} | ⭐ ${movie.vote_average.toFixed(1)}</p>
                <div class="card-buttons">
                    <button class="heart-btn">♡</button>
                    <button class="details-btn">View Details</button>
                </div>
            </div>    
            `
        });
}
getTopRatedMovies();


//Featured and Trending API Url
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


//Top Rated API Url
// const API_URL="https://api.themoviedb.org/3/movie/top_rated";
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