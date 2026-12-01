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


//////////////////////////////////////////////////////////////////////
//Alert if api dosent able to load
let errorShown = false;

function showLoadError(){
    if(errorShown) return;
    errorShown = true;
    alert("Unable to Access API Data");
}

// token file missing
if(typeof ACCESS_TOKEN === "undefined"){
    showLoadError();
}

// any other error while page load
window.addEventListener("unhandledrejection", showLoadError);
window.addEventListener("error", showLoadError);
async function fetchFromAPI(url){
    try{
        const response = await fetch(url, {
            headers:{
                Authorization:`Bearer ${ACCESS_TOKEN}`,
                accept:"application/json"
            }
        });

        if(!response.ok){
            throw new Error("API error " + response.status);
        }

        return await response.json();
    }
    catch(error){
        console.log(error);
        showLoadError();
        return null;
    }
}
//////////////////////////////////////////////////////////////////////
let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
const movieCache = {};

//Saves the wishlist to localStorage
function saveWishlist(){
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
}

//Checks if a movie is already in the wishlist
function isLiked(id){
    return wishlist.some(function(m){ return m.id == id; });
}


// document.addEventListener("click", function(e){
//     const heart= e.target.closest(".heart-btn");
//     if(!heart) return;
//     heart.style.fontSize="25px";
//     if(heart.textContent==="♡"){
//         heart.textContent="♥";
//         heart.style.color="orange";
//     }
//     else{
//         heart.textContent="♡";
//         heart.style.color="black";
//     }
// });


document.addEventListener("click", function(e){
    const heart = e.target.closest(".heart-btn");
    if(!heart) return;

    const id = heart.dataset.id;

    if(isLiked(id)){
        wishlist = wishlist.filter(function(m){ return m.id != id; });
    } else {
        wishlist.push(movieCache[id]);
    }

    saveWishlist();
    showWishlist();
    updateHearts();
});

function showWishlist(){
    const box = document.getElementById("wishlist-container");

    if(wishlist.length === 0){
        box.innerHTML = "<p>No movies in wishlist yet.</p>";
        return;
    }

    box.innerHTML = wishlist.map(function(movie){
        movieCache[movie.id] = movie;
        return `
            <div class="movie-card">
                <img src="https://image.tmdb.org/t/p/w500${movie.poster_path}" alt="Movie Poster">
                <h3 class="movie-title">${movie.title}</h3>
                <p class="movie-info">${movie.release_date ? movie.release_date.substring(0,4) : "N/A"} | ⭐ ${movie.vote_average.toFixed(1)}</p>
                <div class="card-buttons">
                    <button class="heart-btn" data-id="${movie.id}" style="font-size:25px; color:orange">♥</button>
                    <button class="details-btn" data-id="${movie.id}">View Details</button>
                </div>
            </div>
        `;
    }).join("");
}

function updateHearts(){
    document.querySelectorAll(".heart-btn").forEach(function(h){
        const liked = isLiked(h.dataset.id);
        h.textContent = liked ? "♥" : "♡";
        h.style.color = liked ? "orange" : "black";
    });
}

showWishlist();   // run on page load


function showpage(showid){
    document.getElementById("home-page").style.display="none";
    document.getElementById("wishlist-page").style.display="none";
    document.getElementById("about-page").style.display="none";
    document.getElementById("details-page").style.display="none";

    document.getElementById(showid).style.display="block";
}




//Featured movies API Url
const API_URL1="https://api.themoviedb.org/3/trending/movie/week";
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
    document.getElementById("featured-details-btn").onclick = function(){
        showDetails(movie.id);
    };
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
        movieCache[movie.id] = movie;        
        const liked = isLiked(movie.id);
        movieList.innerHTML += `
        <div class="movie-card">
            <img src="https://image.tmdb.org/t/p/w500${movie.poster_path}" alt="Movie Poster">
            <h3 class="movie-title">${movie.title}</h3>
            <p class="movie-info">${movie.release_date ? movie.release_date.substring(0, 4) : "N/A"} | ⭐ ${movie.vote_average.toFixed(1)}</p>
            <div class="card-buttons">
                
                <button class="heart-btn" data-id="${movie.id}" style="font-size:25px; color:${liked ? 'orange' : 'black'}">${liked ? '♥' : '♡'}</button>
                <button class="details-btn" data-id="${movie.id}">View Details</button>
            </div>
        </div>
        `;
    });
}
getpopularMovies();



//Trending API Url
const API_URL3="https://api.themoviedb.org/3/trending/movie/week";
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
            movieCache[movie.id] = movie;        
            const liked = isLiked(movie.id);
        movieList.innerHTML += `
            <div class="movie-card">
                <img src="https://image.tmdb.org/t/p/w500${movie.poster_path}" alt="Movie Poster">
                <h3 class="movie-title">${movie.title}</h3>
                <p class="movie-info">${movie.release_date? movie.release_date.substring(0,4): "N/A"} | ⭐ ${movie.vote_average.toFixed(1)}</p>
                <div class="card-buttons">
                    <button class="heart-btn" data-id="${movie.id}" style="font-size:25px; color:${liked ? 'orange' : 'black'}">${liked ? '♥' : '♡'}</button>
                    <button class="details-btn" data-id="${movie.id}">View Details</button>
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
            movieCache[movie.id] = movie;        
            const liked = isLiked(movie.id);
            movieList.innerHTML += `
            <div class="movie-card">
                <img src="https://image.tmdb.org/t/p/w500${movie.poster_path}" alt="Movie Poster">
                <h3 class="movie-title">${movie.title}</h3>
                <p class="movie-info">${movie.release_date? movie.release_date.substring(0,4): "N/A"} | ⭐ ${movie.vote_average.toFixed(1)}</p>
                <div class="card-buttons">
                    <button class="heart-btn" data-id="${movie.id}" style="font-size:25px; color:${liked ? 'orange' : 'black'}">${liked ? '♥' : '♡'}</button>
                    <button class="details-btn" data-id="${movie.id}">View Details</button>
                </div>
            </div>    
            `
        });
}
getTopRatedMovies();

async function getMoviesByFilter(filter, containerId){
    const response = await fetch(
        `https://api.themoviedb.org/3/discover/movie?${filter}&sort_by=popularity.desc`,
        {
            headers:{
                Authorization:`Bearer ${ACCESS_TOKEN}`,
                accept:"application/json"
            }
        }
    );
    const data = await response.json();

    const movieList = document.getElementById(containerId);

    data.results
        .filter(function(movie){ return movie.poster_path; })
        .forEach(function(movie){
            movieCache[movie.id] = movie;
            const liked = isLiked(movie.id);

            movieList.innerHTML += `
            <div class="movie-card">
                <img src="https://image.tmdb.org/t/p/w500${movie.poster_path}" alt="Movie Poster">
                <h3 class="movie-title">${movie.title}</h3>
                <p class="movie-info">${movie.release_date ? movie.release_date.substring(0,4) : "N/A"} | ⭐ ${movie.vote_average.toFixed(1)}</p>
                <div class="card-buttons">
                    <button class="heart-btn" data-id="${movie.id}" style="font-size:25px; color:${liked ? 'orange' : 'black'}">${liked ? '♥' : '♡'}</button>
                    <button class="details-btn" data-id="${movie.id}">View Details</button>
                </div>
            </div>
            `;
        });
}

// languages
getMoviesByFilter("with_original_language=ta", "tamil-list");
getMoviesByFilter("with_original_language=ml", "malayalam-list");
getMoviesByFilter("with_original_language=hi", "hindi-list");

// genres
getMoviesByFilter("with_genres=28", "action-list");
getMoviesByFilter("with_genres=35", "comedy-list");
getMoviesByFilter("with_genres=18", "drama-list");
getMoviesByFilter("with_genres=27", "horror-list");

//Feaured Movies View Details 
async function showDetails(movieId){
    const response = await fetch(`https://api.themoviedb.org/3/movie/${movieId}`,{
        headers:{
            Authorization:`Bearer ${ACCESS_TOKEN}`,
            accept:"application/json"
        }
    });
    const movie = await response.json();

    const genres = movie.genres.map(function(g){ return g.name; }).join(", ");

    document.getElementById("details-container").innerHTML = `
        <div class="details-box">
            <img src="${movie.poster_path ? 'https://image.tmdb.org/t/p/w500' + movie.poster_path : 'https://placehold.co/300x450'}" alt="${movie.title}">
            <div class="details-info">
                <h1>${movie.title}</h1>
                <p>${movie.release_date ? movie.release_date.substring(0,4) : "N/A"} | ⭐ ${movie.vote_average.toFixed(1)} | ${movie.runtime} min</p>
                <p><strong>Genres:</strong> ${genres}</p>
                <p>${movie.overview}</p>
            </div>
        </div>
    `;
    showpage("details-page");

}

// click on any card's View Details
document.addEventListener("click", function(e){
    const btn = e.target.closest(".details-btn[data-id]");
    if(!btn) return;
    showDetails(btn.dataset.id);
});






// Search movie, show first match in details page
async function searchMovie(){
    const input = document.getElementById("search-input");
    const query = input.value.trim();
    if(!query) return;

    input.value = ""; // Clear the input field after getting the value

    const response = await fetch(
        `https://api.themoviedb.org/3/search/movie?query=${encodeURIComponent(query)}`,
        {
            headers:{
                Authorization:`Bearer ${ACCESS_TOKEN}`,
                accept:"application/json"
            }
        }
    );
    const data = await response.json();

    if(!data.results || data.results.length === 0){
        alert("No results found..!");
        return;
    }


    //Checking whether the title matches to the query
    const match=data.results.find(function(m){
        return m.title.toLowerCase()===query.toLowerCase();
    }) || data.results[0];

    showDetails(match.id);
}

document.getElementById("search-btn").addEventListener("click", searchMovie);

document.getElementById("search-input").addEventListener("keydown",function(e){
    if(e.key==="Enter"){
        searchMovie();
    }
})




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


// document.addEventListener("click",function(e){
//     conssole.log(e.target);
// })


