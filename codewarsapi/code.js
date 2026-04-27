// const btn1 = document.getElementById("sonic");
// const btn1Id = "123A";
// // const btn2 = document.getElementById("endgame");
// // const btn3 = document.getElementById("mary");
// const txt = document.getElementById("display");

// async function getMovieSynopsis(movieId) {
//     try {
//         const response = await fetch(`${movieId}-synopsis.txt`);

//         if (response.ok) {
//             return await response.text();
//         } else {
//             return "Synopsis not available.";
//         }
//     } catch {
//         return "Network error. Please check your connection.";    
//     }

// }


// btn1.addEventListener("click", async () => {
//     let render = await getMovieSynopsis("123A");
//     txt.textContent = render;
// });

// // Example usage (You don't need to change this):
// // const text = await getMovieSynopsis("tt12345");
// // console.log(text);   

// const getData = new Promise((resolve, reject) => {
//     setTimeout(() => {
//         resolve("Success!");
//     }, 5000)
// });

// getData.then((result) => {
//     console.log(result)
// });


// Promise.resolve(10)
// .then((num) => {
//     return num * 2;
// }) .then((num) => {
//     console.log(num)
// })

// click button
// display loading...
// after 2 secs display processing
// after 2 secs display Almost done
// after 2 secs diplay done


const btn = document.getElementById("btn");
const display = document.getElementById("render");

function delay(ms) {
    return new Promise((resolve) => {
        setTimeout(resolve, ms);
    })
}

btn.addEventListener("click", () => {
    display.textContent = "Loading...";

    delay(2000)
        .then(() => {
            display.textContent = "Processing...";
            return delay(2000);
        })
        .then(() => {
            display.textContent = "Almost Done...";
            return delay(2000);
        })
        .then(() => {
            display.textContent = "Done.";
        })
});