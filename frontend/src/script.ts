import { inventoryFetch, shopFetch} from "./dataservices.js";
import { Inventory} from "./types.js";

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




const status = document.getElementById('status') as HTMLParagraphElement;
const magicCards = document.getElementById("magic-cards") as HTMLTableSectionElement;
const pokemonCards = document.getElementById("pokemon-cards") as HTMLTableSectionElement;
const dadCards = document.getElementById("d&d-cards") as HTMLTableSectionElement;
const gamesCards = document.getElementById("games-cards") as HTMLTableSectionElement;


const getShop = async () => {
    const data = await shopFetch();
    console.log(data)
    status.textContent = `${data[0].address}`
    // status.textContent = "";
}

getShop();

const getInventory = async () => {
    const data = await inventoryFetch();
    console.log(data)
    // status.textContent = `${data[0].name}`
    // status.textContent = "";
    showInventory(data)
}

getInventory();

const showInventory = (items: Inventory[]) => {

    items.forEach((item) => {
        console.log(item)

        const border = document.createElement("article")
        if (item.categoryId == "Magic"){
            border.classList = "p-4 border rounded-md bg-gradient-to-b from-green-500 to-white"
        } else if (item.categoryId == "Pokemon") {
             border.classList = "p-4 border rounded-md bg-gradient-to-b from-yellow-400 to-white"
        } else if (item.categoryId == "D&D") {
             border.classList = "p-4 border rounded-md bg-gradient-to-b from-yellow-700 to-white"
        } else {
            border.classList = "p-4 border rounded-md bg-gradient-to-b from-blue-500 to-white"
        }

        const itemImg = document.createElement("img");
        console.log(item.imageUrl)
        itemImg.src = `.${item.imageUrl}`
        // itemImg.width = 300

        const itemName = document.createElement("p");
        itemName.textContent = `${item.name}`
        itemName.classList = "font-bold w-61 text-[20px]"


        border.appendChild(itemImg);
        border.appendChild(itemName);

        if (item.categoryId == "Magic") {
            magicCards.appendChild(border);
        } else if (item.categoryId == "Pokemon") {
            pokemonCards.appendChild(border);
        } else if (item.categoryId == "D&D") {
            dadCards.appendChild(border);
        } else {
            gamesCards.appendChild(border);
        }
        // console.log(item.category_Id)

});
}