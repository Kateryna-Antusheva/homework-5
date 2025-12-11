var services = {
"стрижка": "60 грн",
"гоління": "80 грн",
"Миття голови": "100 грн",
getAllInclusive() {
for (let key in this) {
    console.log(key + ":" + typeof this[key])
}
},
price() {
    let totalPrice = 0;
    for(let key in this) {
        if (typeof this[key] !== "function") {  
        totalPrice += Number.parseInt((this[key]))
        }
    }
    return totalPrice
},
minPrice() {
    let minimalPrice = 0;
for(let key in this) {
    if (minimalPrice > Number.parseInt((this[key])) || minimalPrice === 0) {
        minimalPrice = Number.parseInt((this[key]))
    }   
}
return minimalPrice
},
maxPrice(){
    let maximumPrice = 0;
for(let key in this) {
    if (maximumPrice < Number.parseInt((this[key])) || maximumPrice === 0) {
        maximumPrice = Number.parseInt((this[key]))
    }   
}
return maximumPrice
}
}
console.log("Загальна вартість послуг:" + " " + services.price() + " грн")
console.log("Мінімальна ціна послуги:" + " " + services.minPrice() + " грн")
console.log("Максимальна ціна послуги:" + " " + services.maxPrice() + " грн")
