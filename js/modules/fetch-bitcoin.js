export default function initFecthBitcoin(){
    const apiBitcoin = fetch('https://www.blockchain.info/ticker');

    apiBitcoin.then((resolve)=>{
        resolve.json();
    })
    .then(json => {
        console.log(json.BRL.sell);

        const btcPreco = document.querySelector('.btc-preco');
        btcPreco.innerText = (1000 / json.BRL.sell).toFixed(4);
    })
    .catch(error => {
        console.log(error);
    });
};