const baseURL:string = "http://localhost:5072/api";

export const inventoryFetch = async () => {
    const res = await fetch(baseURL + "/inventory");
    if (!res.ok) {
        throw new Error(`Request failed: ${res.status}`);
    }
    const data = await res.json();
    return data;
}

export const shopFetch = async () => {
    const res = await fetch(baseURL + "/shop");
    if (!res.ok) {
        throw new Error(`Request failed: ${res.status}`);
    }
    const data = await res.json();
    return data;
}

export const eventsFetch = async () => {
    const res = await fetch(baseURL + "/event");
    if (!res.ok) {
        throw new Error(`Request failed: ${res.status}`);
    }
    const data = await res.json();
    return data;
}