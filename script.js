//Greeting based on time of day

const greeting = document.createElement("p");
const hour = new Date().getHours();

if (hour < 12) {
    greeting.textContent = "Good morning!";
} else if (hour < 18) {
    greeting.textContent = "Good afternoon!";
} else {
    greeting.textContent = "Good evening!";
}

// Insert greeting above your name

const nameHeading = document.querySelector("p.hello");
nameHeading.before(greeting);


// 2. Change the colour of your name

const nameColor = document.querySelector("h1.name")
nameColor.classList.add("name-color");


// 3. Automatic footer year

const copyright = document.querySelector(".copyright");

copyright.textContent = `© ${new Date().getFullYear()} Asemota Princess Audrey. All rights reserved.`;



/* ==========================================
   BUILD SECTIONS FROM DATA
========================================== */

// 1. Hobbies array

const hobby = [
   "Listening to music",
   "watching movies",
   "Spending quality time with friends and loved ones", 
   "Going out and generally having a good time"
];

// Find hobby section

const hobbySection = document.querySelector("#hobby");

const hobbyMainContainer = hobbySection.querySelector(".container");


// Create hobby count

const hobbyCount = document.createElement("p");

hobbyCount.textContent = `I have ${hobby.length} hobbies.`;

hobbyMainContainer.append(hobbyCount);


// Create hobby container

const hobbyContainer = document.createElement("div");

hobbyContainer.classList.add("hobby-container");

hobbyMainContainer.append(hobbyContainer);


// Create hobby cards using forEach()

hobby.forEach(function(hobby) {

    const hobbyCard = document.createElement("div");

    hobbyCard.classList.add("hobby-card");

    hobbyCard.textContent = hobby;

    hobbyContainer.append(hobbyCard);

});



// READ MORE / READ LESS

// Select all hobby cards
const hobbyCards = document.querySelectorAll(".hobby-card");

// Hide all hobby cards except the first one
hobbyCards.forEach(function(card, index) {
    if (index > 0) {
        card.hidden = true;
    }
});

// Create Read More button
const readMoreButton = document.createElement("button");

readMoreButton.textContent = "Read more";

// Insert button after the hobby container
hobbyContainer.after(readMoreButton);


// Track whether hobbies are expanded
let isHobbyExpanded = false;


// Add click event
readMoreButton.addEventListener("click", function() {

    isHobbyExpanded = !isHobbyExpanded;

    hobbyCards.forEach(function(card, index) {
        if (index > 0) {
            card.hidden = !isHobbyExpanded;
        }
    });

    // Update button text
    readMoreButton.textContent = isHobbyExpanded
        ? "Read less"
        : "Read more";
});



//Skills array of objects

const skills = [
    { name: "HTML", level: "Beginner" },
    { name: "CSS", level: "Beginner" },
    { name: "JavaScript", level: "Beginner" },
];


// Create skills section

const skillsSection = document.createElement("section");

skillsSection.id = "skills";

const skillsContainer = document.createElement("div");

skillsContainer.classList.add("container");

const skillsHeading = document.createElement("h2");

skillsHeading.classList.add("section-title");

skillsHeading.textContent = "My Skills";

const skillsUnderline = document.createElement("div");

skillsUnderline.classList.add("section-title-underline");

const skillCards = document.createElement("div");

skillCards.classList.add("skill-container");


// Append elements

skillsSection.append(skillsContainer);

skillsContainer.append(
    skillsHeading,
    skillsUnderline,
    skillCards
);


// Insert skills section after hobby

hobbySection.after(skillsSection);


// Display skills using forEach()

skills.forEach(function(skill) {

    const skillCard = document.createElement("div");

    skillCard.classList.add("skill-card");

    skillCard.textContent = `${skill.name} - ${skill.level}`;

    skillCards.append(skillCard);

});



/* ==========================================
 EVENT LISTENERS
========================================== */


//DARK MODE WITH LOCAL STORAGE

const themeButton = document.querySelector("#theme-toggle");


// Load previously saved theme

if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
}


// Update button text based on current theme

function updateThemeButton() {
    if (document.body.classList.contains("dark-mode")) {
        themeButton.textContent = "☀️ Light Mode";
        themeButton.style.backgroundColor = "#fff";
        themeButton.style.color = "#3b2314";
    } else {
        themeButton.textContent = "🌙 Dark Mode";
        themeButton.style.backgroundColor = "#3b2314";
        themeButton.style.color = "#fff";
    }
}

// Set the correct button text when page loads

updateThemeButton();


// Toggle dark mode when clicked

themeButton.addEventListener("click", function() {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        localStorage.setItem("theme", "dark");

    } else {
        localStorage.setItem("theme", "light");
    }
    updateThemeButton();
});


// 3. WELCOME BUTTON

const welcomeButton = document.querySelector("#button1");


// Create message element

const welcomeMessage = document.createElement("span");
welcomeButton.after(welcomeMessage);


// Add event listener

welcomeButton.addEventListener("click", function() {
    welcomeMessage.textContent = "Thanks for visiting!😊";
});



// 4. LIKE COUNTER

const likeButton = document.createElement("button");
likeButton.textContent = "👍Like my portfolio";
const likeCount = document.createElement("span");
likeCount.textContent = "Likes: 0";

// Add button and counter to home section

document.querySelector(".hero-content").append(
    likeButton,
    likeCount
);

// Set initial likes

let likes = 0;


// Add click event

likeButton.addEventListener("click", function() {
    likes++;
    likeCount.textContent = `Likes: ${likes}`;
});