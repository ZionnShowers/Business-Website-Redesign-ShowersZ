

const baseURL = "http://localhost:5072/api"

// export const itemsFetch = async () => {
//     const res = await fetch(baseURL + "/item");
//     if (!res.ok) {
//         throw new Error(`Request failed: ${res.status}`);
//     }
//     const data = await res.json();
//     return data;
// }

// export const cafeFetch = async (cafe) => {
//     const res = await fetch(baseURL + "/cafe", {
//         method: "GET",

//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(cafe)
//     })
//     const data = await res.json();
//     return data;
// }

// export const categoriesFetch = async (cafe) => {
//     const res = await fetch(baseURL + "/category", {
//         method: "GET",

//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(cafe)
//     })
//     const data = await res.json();
//     return data;
// }