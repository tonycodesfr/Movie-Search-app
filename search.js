const movieGrid = document.querySelector(".movie-grid");
let allCards = "";
const searchName = localStorage.getItem("movie-name");
let result = "";
let finalResult = [];

let url = `https://www.omdbapi.com/?s=${encodeURIComponent(searchName.trim())}&apikey=aca1d0a4`;

document.addEventListener("DOMContentLoaded", async () => {
    try {
        const res = await fetch(url);

        if (res.ok) {
            result = await res.json();
        } else {
            throw new Error(`HTTP Errors ${res.status}`)
        }
    } catch (error) {
        console.log("Error details:",  error)
    }

    if(result.Search) {

        // for (let i = 0; i < result.Search.length; i++) {
        //     finalResult.push(result.Search[i].Title);
        //     console.log(result.Search[i].Title)
        // }

        result.Search.forEach((movie) => {
            allCards += `
                <div class="movie-card">
                    <div class="image-wrapper">
                        <img src="${movie.Poster}" alt="${movie.Title}" />
                        <div class="card-heart">
                        </div>
                    </div>
                    <h3>${movie.Title}</h3>
                </div>
            `;
        });

           
            movieGrid.innerHTML = allCards;
        
    }

})
