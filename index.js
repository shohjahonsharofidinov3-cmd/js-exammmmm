// Examen JavaScript Amaliy savollar 

// 1-savol Arifmetik operatorla

//  5 sonini 2 ga bo'ling va qoldig`ini alertga chiqaring!

//1

let son = 5;

let natija = son % 2;
alert(natija);


//2
// 2-savol  Math metodlari

// 1 dan 10 gacha bo'lgan random son yasang va alertga chiqaring

//2
let randomSon = Math.floor(Math.random() * 10) + 1;
alert(randomSon);




//3
// 3-savol Math metodlari

// 12.510 sonini butun songa aylantiring! 

//3
let son1 = 12.510;
let celiyson = Math.floor(son1);
alert(celiyson);






//4
// 4-savol function

// "MARS IT SCHOOL" sozini nechta harfdan iboratligini funksiya orqali topib va alertga chiqaring!

//4
let soz = "MARS IT SCHOOL";
function harfSoni(soz) {
    return soz.length;
}
let uzunlik = harfSoni(soz);
alert(uzunlik);



//5
// 5-savol for loop

// "MARS IT SCHOOL" sozini javascript funksiyasi orqali 10 marta console.log ga chiqaring!
//5
let soz1 = "MARS IT SCHOOL";
console.log(soz1.repeat(10));






//6
// 6-savol Array methods

// let harflar = ["a" , "b" , "d" , "e" , "f" , "g" , "h" , "i" , "j" , "k" , "l" , "m" , "n" , "o" , "p" , "q" , "r" , "s" , "t",  "u" , "v" , "x" , "y" , "z" ]

// Shu arraydan foydalangan holda console.log ga o'zingizni ismigizni chiqaring

//6             0    1    2    3    4    5    6    7    8    9   10   11   12   13   14   15   16   17   18   19   20   21   22   23
let harflar = ["a", "b", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "x", "y", "z"];
let mass = [];
mass.push(harflar[17] + harflar[6] + harflar[13] + harflar[6] + harflar[8] + harflar[0] + harflar[6] + harflar[13] + harflar[12]);
console.log(mass);



//7
// 7-savol if else

// Promtdan yosh kiriting agar yoshi 18 yoshdan katta bo'lsa console da Siz balag'ot yoshiga yetgansiz , aks holda  siz balog'at yoshiga yetmagansiz  // agar yoshi 18 yoshga teng bolsa  balog'at yoshi muborak deb console da chiqarish kerak



//7
let yosh = prompt("Yoshingizni kiriting:");
if (yosh > 18) {
    alert("Siz balag'ot yoshiga yetgansiz")
} else {
    alert("Siz balog'at yoshiga yetmagansiz")
}





//8
// 8-savol String metodlari vs Array metodlari

// Promtdan ismigizni kiriting va console.log da ismigizni teskarisini chiqaring



//8
let issm = "Shoxjahon";
let teskari = issm.split("").reverse().join("");
console.log(teskari);



//9
// 9-savol DOM

// Promtdan ismigizni kiriting va yoshingizni kiriting va uni style berilgan holda DOM ga chiqaring

//9

let namm = document.getElementsByTagName('h1')[0]
let agnam = prompt("Ismingizni kiriting:");
let yoshim = prompt("Yoshingizni kiriting:");

namm.innerHTML = "mening ismim" + " " + agnam + " " + "yoshim" + " " + yoshim;


//10
// 10-savol Array metodlari

// let sonlar = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// shu arraydagi juft sonlarni console ga chiqaring
//10
let sonlar = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
for (let i = 0; i < sonlar.length; i++) {
    if (sonlar[i] % 2 === 0) {
        console.log(sonlar[i]);
    }
}