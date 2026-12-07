import { inventoryFetch, shopFetch, eventsFetch} from "./dataservices.js";
import { Inventory, Events} from "./types.js";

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
const eventSchedule = document.getElementById("events-schedule") as HTMLTableSectionElement;

const address = document.getElementById('address') as HTMLParagraphElement;
const phone = document.getElementById('phone') as HTMLParagraphElement;

const timeMon = document.getElementById('timeMon') as HTMLParagraphElement;
const timeTus = document.getElementById('timeTus') as HTMLParagraphElement;
const timeWed = document.getElementById('timeWed') as HTMLParagraphElement;
const timeThu = document.getElementById('timeThu') as HTMLParagraphElement;
const timeFri = document.getElementById('timeFri') as HTMLParagraphElement;
const timeSat = document.getElementById('timeSat') as HTMLParagraphElement;
const timeSun = document.getElementById('timeSun') as HTMLParagraphElement;


const getShop = async () => {
    const data = await shopFetch();
    console.log(data)
    address.textContent = `Address: ${data[0].address}`
    phone.textContent = `Phone: ${data[0].phone}`
    timeMon.textContent = `${data[0].hours}`
    timeTus.textContent = `${data[0].hours}`
    timeWed.textContent = `${data[0].hours}`
    timeThu.textContent = `${data[0].hours}`
    timeFri.textContent = `${data[0].hours}`
    timeSat.textContent = `${data[0].hours}`
    timeSun.textContent = `${data[0].hours}`
    // status.textContent = "";
}

getShop();

const getInventory = async () => {
    if(!magicCards){
        return;
    }
    const data = await inventoryFetch();
    console.log(data)
    // status.textContent = `${data[0].name}`
    status.textContent = "";
    showInventory(data)
}

getInventory();

const showInventory = (items: Inventory[]) => {

    items.forEach((item) => {
        console.log(item)

        const border = document.createElement("article")
        if (item.categoryId == "Magic"){
            border.classList = "p-4 drop-shadow-lg/50 rounded-md bg-gradient-to-b from-green-500 to-white flex h-[377px] flex-col"
        } else if (item.categoryId == "Pokemon") {
             border.classList = "p-4 drop-shadow-lg/50 rounded-md bg-gradient-to-b from-yellow-400 to-white flex h-[377px] flex-col"
        } else if (item.categoryId == "D&D") {
             border.classList = "p-4 drop-shadow-lg/50 rounded-md bg-gradient-to-b from-yellow-700 to-white flex h-[377px] flex-col"
        } else {
             border.classList = "p-4 drop-shadow-lg/50 rounded-md bg-gradient-to-b from-blue-500 to-white flex h-[377px] flex-col"
        }
        // border.classList.add("w-[366px]")
        // border.classList.add("h-[377]")

        const itemImg = document.createElement("img");
        console.log(item.imageUrl)
        itemImg.src = `.${item.imageUrl}`
        // itemImg.width = 300
        // itemImg.height = 300
        itemImg.classList= "w-auto h-[200px] mx-auto"
        // itemImg.classList.add("items-center")
        // itemImg.classList.add("justify-center")

        const itemName = document.createElement("p");
        itemName.textContent = `${item.name}`
        itemName.classList.add("font-bold", "w-61", "text-base", "mt-12", "xl:mt-0")

        const itemPrice = document.createElement("p");
        itemPrice.textContent = `$${item.price.toFixed(2)}`
        itemPrice.classList = "mt-auto self-end text-green-800 font-semibold"


        border.appendChild(itemImg);
        border.appendChild(itemName);
        border.appendChild(itemPrice);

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

const getEvents = async () => {
    if(!eventSchedule){
        return;
    }
    const data = await eventsFetch();
    console.log(data)
    // status.textContent = `${data[0].name}`
    status.textContent = "";
    showEvents(data)
}

getEvents();

const showEvents = (items: Events[]) => {

    items.forEach((item) => {
        console.log(item)

        const border = document.createElement("article")
        border.classList = "p-4 drop-shadow-lg/50 rounded-md bg-gradient-to-b from-cyan-500 to-white"
        // border.classList.add("w-[366px]")
        // border.classList.add("h-[377]")

        const itemImg = document.createElement("img");
        console.log(item.imageUrl)
        itemImg.src = `.${item.imageUrl}`
        // itemImg.width = 300
        // itemImg.height = 300
        itemImg.classList= "w-auto h-auto mx-auto"
        // itemImg.classList.add("items-center")
        // itemImg.classList.add("justify-center")

        const itemName = document.createElement("p");
        itemName.textContent = `${item.name}`
        // itemName.classList.add("font-bold", "w-61", "text-base")
        itemName.classList = "font-bold text-[20px] sm:text-[20px] md:w-40 lg:w-67"

        const itemPrice = document.createElement("p");
        itemPrice.textContent = `$${item.price.toFixed(2)}`
        itemPrice.classList = "text-[#DA0000] flex justify-end items-end font-semibold"


        border.appendChild(itemImg);
        border.appendChild(itemName);
        border.appendChild(itemPrice);

        eventSchedule.appendChild(border);

});
}