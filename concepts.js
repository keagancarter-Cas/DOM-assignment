/*
DOM BASICS CONCEPT FILE

DOM stands for Document Object Model.

The DOM is how JavaScript sees and changes the HTML page.

Basic pattern:

1. SELECT something from the page.
2. STORE it in a variable.
3. CHANGE it with JavaScript.

Example:
const title = document.querySelector("h1");
title.innerText = "New Text!";
*/


// --------------------------------------------------
// 1. Selecting one element by id
// --------------------------------------------------

// getElementById selects one HTML element with a matching id.
// Do NOT use # with getElementById.

const pikachu = document.getElementById("pikachu");

console.log("Selected Pikachu div:");
console.log(pikachu);


// --------------------------------------------------
// 2. Selecting elements by class name
// --------------------------------------------------

// getElementsByClassName selects all elements with a matching class.
// This gives us an HTMLCollection.

const centeredElements = document.getElementsByClassName("center");

console.log("All elements with the center class:");
console.log(centeredElements);


// --------------------------------------------------
// 3. querySelector
// --------------------------------------------------

// querySelector selects the FIRST element that matches.
// It uses CSS selector rules.

// Select by tag:
const firstH2 = document.querySelector("h2");

// Select by id:
const charmander = document.querySelector("#charmander");

// Select by class:
const firstPokemonCard = document.querySelector(".pokemon-card");

console.log("First h2:");
console.log(firstH2);

console.log("Charmander div:");
console.log(charmander);

console.log("First Pokemon card:");
console.log(firstPokemonCard);


// --------------------------------------------------
// 4. querySelectorAll
// --------------------------------------------------

// querySelectorAll selects ALL matching elements.
// This gives us a NodeList.

const allPokemonCards = document.querySelectorAll(".pokemon-card");

console.log("All Pokemon cards:");
console.log(allPokemonCards);


// --------------------------------------------------
// 5. innerText
// --------------------------------------------------

// innerText changes the visible text inside an element.

const mainTitle = document.querySelector("#main-title");

console.log("Original title:");
console.log(mainTitle.innerText);

// Uncomment this line to change the title:
// mainTitle.innerText = "Welcome to the Pokemon DOM Lab!";


// --------------------------------------------------
// 6. innerHTML
// --------------------------------------------------

// innerHTML changes the HTML inside an element.
// This can include new tags.

const trainerNotes = document.querySelector("#trainer-notes");

// Uncomment this line to replace everything inside trainer-notes:
// trainerNotes.innerHTML = "<h2>New Trainer Notes</h2><p>JavaScript changed this section.</p>";


// --------------------------------------------------
// 7. Changing attributes
// --------------------------------------------------

// Attributes are extra information on HTML elements.
// Examples: href, src, alt, id, class

const pokemonLink = document.querySelector("#pokemon-link");

console.log("Original link:");
console.log(pokemonLink.href);

// Uncomment this line to change the link:
// pokemonLink.href = "https://www.pokemon.com/us";


// --------------------------------------------------
// 8. classList
// --------------------------------------------------

// classList lets JavaScript add, remove, or toggle CSS classes.

const squirtle = document.querySelector("#squirtle");

// Add a class:
// squirtle.classList.add("highlight");

// Remove a class:
// squirtle.classList.remove("highlight");

// Toggle a class:
// squirtle.classList.toggle("highlight");


// --------------------------------------------------
// 9. createElement
// --------------------------------------------------

// createElement creates a new HTML element.
// It does NOT appear on the page until we add it somewhere.

const newBadge = document.createElement("span");

newBadge.innerText = "Boulder Badge";
newBadge.classList.add("badge");

console.log("New badge element:");
console.log(newBadge);

// Uncomment this line to add it to the bottom of the page:
// document.body.append(newBadge);


// --------------------------------------------------
// 10. remove
// --------------------------------------------------

// remove deletes an element from the page.

const firstTeamMember = document.querySelector("li");

// Uncomment this line to remove Pidgey:
// firstTeamMember.remove();


// --------------------------------------------------
// 11. Loops with DOM elements
// --------------------------------------------------

// When we select many elements, we usually need a loop.

const cards = document.querySelectorAll(".pokemon-card");

// Uncomment this loop to add a highlight to every Pokemon card:
/*
for (let card of cards) {
  card.classList.add("highlight");
}
*/