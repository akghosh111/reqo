import reqo from "./reqo.js";




const api = reqo.create({
  baseURL: 'https://dummyjson.com',
  timeout: 1000,
  headers: {'Content-Type': 'application/json', 'x-api-key': 'key'}
});

async function main() {
    const response = await api.get("/todos");
    const data = await response.json();
    console.log(data);

}

main();