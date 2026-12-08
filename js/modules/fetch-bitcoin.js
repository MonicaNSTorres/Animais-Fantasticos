export default function fecthBitcoin(url, target){
    const apiBitcoin = fetch(url);

    apiBitcoin.then((resolve)=>{
        resolve.json();
    })
    .then(json => {
        console.log(json.BRL.sell);

        const btcPreco = document.querySelector(target);
        btcPreco.innerText = (1000 / json.BRL.sell).toFixed(4);
    })
    .catch(error => {
        console.log(error);
    });
};