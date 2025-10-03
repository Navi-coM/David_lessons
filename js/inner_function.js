'use strict';


// 1. alert();
// 2. confirm();
// 3. prompt();


// alert(`Hello my friend!!!`);


// 2. confirm();

// let userIsProgrammer = confirm(`Are you programmer?`);

// console.log(userIsProgrammer);

// if(userIsProgrammer) {
//     alert(`Hello collega!`)
// } else {
//     alert(`иди учись к Ивану!`)
// }

// 3. prompt();

let userAge = prompt('Enter your age','');
let userName = prompt('Enter your name','');

console.log(userAge);

if(userAge < 18) {
    alert(`Иди к маме маліш`)
} else {
    alert(`иди учись к Ивану!`)
}