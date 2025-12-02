function pow (a, b) {
    let res = a
for (let i = 1; i < b; i++) {
    res *= a
}
    return res
}
let result = pow (2, 3);
console.log (result)