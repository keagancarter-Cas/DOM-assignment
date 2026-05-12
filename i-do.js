/*
I DO FILE

Main pattern:
1. Select the element.
2. Save it in a variable.
3. Change it.
*/


// --------------------------------------------------
// Example 1: Select an element by id
// --------------------------------------------------

const pikachu = document.getElementById("pikachu");

console.log(pikachu);


// --------------------------------------------------
// Example 2: Select the main title and change its text
// --------------------------------------------------

const mainTitle = document.querySelector("#main-title");

mainTitle.innerText = "Pokemon DOM Training!";


// --------------------------------------------------
// Example 3: Add CSS classes with JavaScript
// --------------------------------------------------

mainTitle.classList.add("highlight");
mainTitle.classList.add("text-color");


// --------------------------------------------------
// Example 4: Remove a CSS class
// --------------------------------------------------

mainTitle.classList.remove("highlight");


// --------------------------------------------------
// Example 5: Change text inside another element
// --------------------------------------------------

const introText = document.querySelector("#intro-text");

introText.innerText = "JavaScript is now controlling this Pokemon page!";


// --------------------------------------------------
// Example 6: Change a link
// --------------------------------------------------

const pokemonLink = document.querySelector("#pokemon-link");

pokemonLink.innerText = "Go to the Official Pokemon Website";
pokemonLink.href = "https://www.pokemon.com/us";


// --------------------------------------------------
// Example 7: Change innerHTML
// --------------------------------------------------

const trainerNotes = document.querySelector("#trainer-notes");

trainerNotes.innerHTML = `
  <h2>Updated Trainer Notes</h2>
  <p>Remember: JavaScript must select an element before it can change it.</p>
`;


// --------------------------------------------------
// Example 8: Create a new element
// --------------------------------------------------

const badge = document.createElement("span");

badge.innerText = "Thunder Badge";
badge.classList.add("badge");

document.body.prepend(badge);


// --------------------------------------------------
// Example 9: Insert an element after the link
// --------------------------------------------------

const reminder = document.createElement("p");

reminder.innerText = "This paragraph was inserted after the Pokemon link.";

pokemonLink.insertAdjacentElement("afterend", reminder);


// --------------------------------------------------
// Example 10: Remove an element
// --------------------------------------------------

const firstTeamMember = document.querySelector("li");

firstTeamMember.remove();