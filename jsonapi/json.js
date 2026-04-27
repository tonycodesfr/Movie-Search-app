// Fetch the JSON file
// Check if the file was gotten (200 ok)
// Turn the file from raw data to json
// Filter and return only the directors value   
// if network crashes catch the error


// const p = document.querySelector("p");
// const btn = document.querySelector("button");

// async function getMovieDirector(movieId) {
//     try {
//         const res = await fetch(`movie-${movieId}.json`);

//         if (res.ok) {
//            const api = await res.json();
//             // filter only directors name
//             return api.director;
//         } else {
//             throw new Error(`HTTP Error: ${res.status}`);
//         }
//     } catch {
//         return "Director info unavailable., try Again";
//     }
// }

// btn.addEventListener("click",  async () => {
//     const display = await getMovieDirector("123A");
//     p.textContent = display;
// });


// PSEUDOCODE

// Fetch subjects.json.
// Check for a successful network response (res.ok).
// Turn the raw data to json .
// Loop through the array. For each object in the array:
// Append <li> to the ul element with the ID subject-list.
// Each lis shoul contain the subjects name of each object in the array
// If the fetch fails, log "Failed to load subjects." to the console.


// const btn = document.getElementById("load-subjects-btn");
// const listContainer = document.getElementById("subject-list");

// Write your fetch function here
// async function getDatabse() {
//     try {
//           const res = await fetch("subjects.json");

//         if (!res.ok) throw new Error(`HTTP Error ${res.status}`);
//         const database = await res.json();

//         database.forEach((item) => {
//             const li = document.createElement("li");
//             li.textContent = item.name;
//             listContainer.append(li);
//         });
//     } catch {
//         console.log("Failed to load subjects.");
//     }

// }

// // Write your event listener here
// btn.addEventListener("click", () => {
//     getDatabse();
// })


//fetch data
// display name and email

const btn = document.getElementById("load-users-btn");
const ul = document.getElementById("user-list");

async function getData() {
    try {
        const res = await fetch("https://jsonplaceholder.typicode.com/users");
        
        if(!res.ok) throw new Error(`HTTP Error ${res.status}`);
        const data = await res.json();

        data.forEach((item) => {
            const li = document.createElement("li");
            li.textContent = `${item.name} - ${item.email}`;
            ul.append(li);
        });

    } catch {
        console.log("Connection failed.");
    }
}

btn.addEventListener("click", () => {
    getData();
});