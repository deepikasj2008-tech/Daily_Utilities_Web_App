// Age Verification
document.getElementById("ageBtn").addEventListener("click", function() {
    let age = document.getElementById("age").value;
    let result = document.getElementById("ageResult");

    if (age === "") {
        result.textContent = "Please enter your age.";
    } else if (age >= 18) {
        result.textContent = "Access granted! Welcome!";
    } else {
        result.textContent = "Access denied! You are underage.";
    }
});

// Weather Suggestion
document.getElementById("tempBtn").addEventListener("click", function() {
    let temp = document.getElementById("temp").value;
    let result = document.getElementById("weatherResult");

    if (temp === "") {
        result.textContent = "Please enter the temperature.";
    } else if (temp < 15) {
        result.textContent = "It's cold! Wear a coat 🧥";
    } else if (temp >= 15 && temp < 25) {
        result.textContent = "Mild weather! Wear a jacket 🧥";
    } else {
        result.textContent = "Warm weather! Light clothes are fine 👕";
    }
});

// Day Planner / Greeting
document.getElementById("greetBtn").addEventListener("click", function() {
    let now = new Date();
    let hour = now.getHours();
    let result = document.getElementById("greetingResult");
    let greeting = "";

    if (hour >= 0 && hour < 12) {
        greeting = "Good Morning ☀️";
    } else if (hour >= 12 && hour < 17) {
        greeting = "Good Afternoon 🌤️";
    } else if (hour >= 17 && hour < 21) {
        greeting = "Good Evening 🌇";
    } else {
        greeting = "Good Night 🌙";
    }

    result.textContent = greeting;
});