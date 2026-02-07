// // problem-1..
function newPrice2(currentPrice , discount ) {
    if(typeof currentPrice === "number" && typeof discount === "number"){
        if(discount > 0 && discount < 100 ){
            const discountAmount = currentPrice * discount / 100;
            return discountAmount;
        }
    }
    else{
        return 'invalide'
    }
}


console.log(newPrice2(200, 20));




function newPrice(currentPrice, discount){
    if(typeof currentPrice === "number" && typeof discount === "number" && discount >= 0 && discount <= 100){
        const discountAmount = currentPrice * discount / 100;
        const discountPrice = (currentPrice - discountAmount).toFixed(3);
        return discountPrice;
    }
    else{
        return "Invalid"
    }
}

const price = newPrice(1000.3333, 40);
console.log(price);


