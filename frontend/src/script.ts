// import { itemsFetch } from "../js/dataservices.js";

const btn = document.getElementById('showSectionBtn') as HTMLImageElement;
const section = document.getElementById('mySection') as HTMLElement;

btn.addEventListener('click', () => {
  section.classList.toggle('hidden'); // toggles Tailwind's hidden class

  if (section.classList.contains("hidden")) {
    console.log("hamburger")
    btn.src = "./images/hamburger.png"
  }
  else {
    btn.src = "./images/hamX.png"
  }
});




// const status = document.getElementById('status');
// const magicCards = document.getElementById("magic-cards");
// const pokemonCards = document.getElementById("pokemon-cards");
// const dadCards = document.getElementById("d&d-cards");
// const gamesCards = document.getElementById("games-cards");


