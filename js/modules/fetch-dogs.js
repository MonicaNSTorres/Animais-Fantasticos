import { KEY_DOGS } from "../config.js";

export default function fetchDogs(url, target){
    const key = KEY_DOGS;

    const api = fetch(url, {
        headers: {
            'x-api-key': key
        }
    });
    
    api.then((resolve)=>{
        return resolve.json();
    })
    .then((json)=>{
        //console.log(json.name);
        const random = Math.floor(Math.random() * json.length);
        //console.log(json[random].name);

        const dog = document.querySelector(target);
        dog.innerText = (json[random].name);
    })
    .catch((error)=>{
        console.log(error);
    })
}