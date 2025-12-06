var rnd = Math.random();
rnd *= 1000;
rnd = Math.floor(rnd);
if (rnd < 100) {
    rnd += 100;
} 
console.log ("Рандомне число:" + " " + rnd);

function checkProbabilityTheory(count) {

    let odd = 0;
    let even = 0;
    for (let i = 1; i <= count; i++) {
     if (i % 2 === 0) {
    even++
    } else {
    odd++
    }  
    }
   console.log ("Парні числа:" +  " " + even, "\nНепарні числа:" + " " + odd);
   let evenPercent = (even / rnd) * 100;
   let oddPercent = (odd / rnd) * 100;
   let evenPerc = Math.trunc(evenPercent);
   let oddPerc = Math.trunc(oddPercent);
   console.log("Процент парних чисел:" + " " + evenPerc + "%", "\nПроцент непарних чисел:" + " " + oddPerc + "%");
}
checkProbabilityTheory(rnd);
