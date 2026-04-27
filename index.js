const btn = document.getElementById("home-search-btn");
const searchInput = document.getElementById("home-search-bar");

// if (!searchInput) {
//     alert("Enter a movie name")
// } else {
//     btn.addEventListener("click", () => {
//     const movieName = searchInput.value;
//     localStorage.setItem("movie-name", movieName);
//     searchInput.value = "";
//     window.location.href = "search.html";
// })
// }

    btn.addEventListener("click", () => {
        const movieName = searchInput.value;
        localStorage.setItem("movie-name", movieName);
        searchInput.value = "";
        window.location.href = "search.html";
})


