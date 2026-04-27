// User clicks button
// text is fetched from the other file
// Check if the file was fecthed (200 ok)
// Turn fetched file into text
// save text in a varibale if needed
// put text into the display variable



const btn = document.getElementById("load-btn");
const display = document.getElementById("quote-display");

btn.addEventListener("click", async () => {

    try {
        const response = await fetch("./message.txt");
    
        if(response.ok) {
            let txt = await response.text();
            display.textContent = txt;
        } else {
            console.log("There was an error");
        }
        
    } catch {
        console.log("There was a network Error, Please try again")
    }

});
