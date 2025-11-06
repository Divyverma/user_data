const BASE_URL = "https://jsonplaceholder.typicode.com"

export async function fetchUsers({signal} = {}) {
    const res = await fetch(`${BASE_URL}/users`, {signal})
    if(!res.ok){
        throw new Error(`${res.status}`)
    }
    return res.json();
}