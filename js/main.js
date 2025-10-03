'use strict';


// let userName = 'David';
// console.log(userName);

// delete userName;
// console.log(userName);
// userAge = 14;

// console.log(userAge);

// ------------ Варианты создания переменных -----------

// var, let, const =================================================

// 1) var - устаревший вариант (но в старом коде он исоплльзуется) ------ 

var cityOfStudent = 'Dnipro';
var cityOfStudent = 'Kyiv';

// console.log(cityOfStudent);

// Область видимости переменной через var - функциональная 

function getUserName() {
    var userName = 'Julia';
    console.log(userName);
}

// getUserName()
// console.log(userName);


// 2) let - современный вариант. (ES2015) ------------

let nameOfCourse = 'front-end';
nameOfCourse = 'back-end';

let mentorAge = 42;

// console.log(nameOfCourse);

// Область видимости переменной через let - блочная {}

// for(let i = 0; i <= 10; i++) {
//     console.log(i);
// }
// console.log(i);



// 3) const - современный вариант. (ES2015) ------------

const nameOurPlanet = 'Earth';
// nameOurPlanet = 'Mars';

console.log(nameOurPlanet);

// Область видимости переменной через let - блочная {}



// let student_1 = '123';
// console.log(student_1);

// let user@name = 'Ivan';

