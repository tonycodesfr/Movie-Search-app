const form = document.querySelector("form")
const search = document.querySelector(".search")
const btn = document.querySelector(".btn")

form.addEventListener("submit", async (event) => {
     event.preventDefault();
     let result = "";
     let finalResult = [];
     movieName = search.value.trim()
     let url = `https://www.omdbapi.com/?s=${encodeURIComponent(movieName)}&apikey=aca1d0a4`;

    try {
        const res = await fetch(url);

        if (res.ok) {
           result = await res.json();
        //    console.log(result)
        } else {
            throw new Error(`HTTP ${res.status}`)
        }
        
    } catch (error) {
        console.log("Error details:", error);
    }

   

    if (result.Search) {
        // finalResult.length = 0;
        console.clear();
        
        for (let i = 0; i < result.Search.length; i++) {
            // finalResult.push(result.Search[i].Title)
            console.log(result.Search[i].Title);
        }
    } else {
        console.log("There is no movie like that")
    }
   
   

})