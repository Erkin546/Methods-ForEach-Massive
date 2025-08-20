'use strict';

// filter 

// const names = ['Ivan', 'Ann', 'Ksenia', 'Erkin'];

// const shortNames = names.filter(function(name) {
//        return name.length < 5;
// });

// console.log(shortNames);

//map

// const answers = ['FiRuz', 'ViKa', 'SlavA'];

// const result = answers.map(item => item.toLowerCase());

// console.log(result);

// every/some

// const some = [ 4, 5, 67890];

// console.log(some.some(item => typeof(item) === 'number'));

// console.log(some.every(item => typeof(item) === 'number'));

//reduce

const arr =[4, 5, 90];                      

const res = arr.reduce((sum, current) => sum + current, 3);
console.log(res);


// const arr =['apple', 'xiamo', 'huawey'];                      

// const res = arr.reduce((sum, current) => `${sum}, ${current}`);
// console.log(res);

const obj = {
    ivan:'persone',
    erkin:'persone',
    karina:'animal',
    salo:'animal'
};


const newArr = Object.entries(obj)
.filter(item => item[1] === 'persone')
.map(item => item[0]);

console.log(newArr);
