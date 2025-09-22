const PI = 3.14;
let radius = 3;

let area = radius*radius * PI;
console.log(area);


radius = 20;

area = radius*radius * PI;
console.log(area);


const one = 1;
const two = '2';
console.log('one * two =>', one * two);
console.log('one + two =>', one + two);


let global_var = 'global';
if (true) {
    let local_var = 'local';
    console.log(global_var); // works
    console.log(local_var);  // works
}
console.log(global_var);     // works
console.log(local_var);      // error