// get users name and email
// Send it to the database
// check database status

const userName = document.getElementById("name");
const email = document.getElementById("email");
const form = document.getElementById("form");


// form.addEventListener("submit", (event) => {
//     event.preventDefault();
//     info.name = userName.value;
//     info.email = email.value;
//     console.log(info);
// });


async function registerUser(userName, userEmail) {
    const info = {name: userName, email:userEmail};
    
    // 2. Set up your try/catch and fetch with the config object
    try {
        const sendData = {
            method: "POST",
            headers: {"Content-type": "application/json"},
            body: JSON.stringify(info)
        };

        const res = await fetch("https://jsonplaceholder.typicode.com/users", sendData);

        if(!res.ok) throw new Error(`HTTP Error ${res.status}`)
         
        const reply = await res.json();
        return reply;
    } catch {
        return "Registration failed.";
    }
    
}

registerUser("Anthony", "anthonynwanze996@gmail.com")

// Example usage to test your function:
// const result = await registerUser("Jane Smith", "jane@example.com");
// console.log(result);