let str = ["Wonderful", "Joyful", "Happiness", "Time", "Task", "Apple"];
let re = /^[^Aa]{6,}$/;
let result = str.filter(word => re.test(word));
console.log(result);