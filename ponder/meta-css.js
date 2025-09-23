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
// console.log(local_var);      // error


let selectElem = document.getElementById('webdevlist');
selectElem.addEventListener('change', function(){
    let codeValue = selectElem.value;
    console.log(codeValue);

    document.getElementById('topics').querySelectorAll('h2').forEach(h2 => {
        h2.style.color = 'unset';
    })
    document.getElementById(codeValue).style.color = 'red';
});