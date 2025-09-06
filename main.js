let sonlar = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

for (let i = 0; i <= 9; i++) {
    console.log ( sonlar[i]);
    
}

console.log("---------------------")

sonlar.forEach((son) => {
    console.log(son)
});

console.log("juft sonlar")

sonlar.forEach ((son) => {
    if (son % 2 === 2 ){
        console.log(son)
    }
})

let num = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30]

//faqat toq elementlarni sanash

let k = 0;
sonlar.forEach((son) => {
    if (son % 2 == 1) {
        k++
    }
});
console.log(`${k} ta toq son bor`)