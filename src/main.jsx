import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
//class, var and objects
class Sample{
    constructor(user, age){
        this.user = user;
        this.age = age;
    }

    greet() {
        console.log(this.user);
    }
}

const users = {
    name : "deepanraj",
    age : 35,
    greet() {
        console.log(this.name);
    }
}

const user = new Sample("deepan", 34);
user.greet();
users.greet();
console.log(users);

const t = () => {
    return "draj"
}
console.log(t);

//Arrays and methods
const arr = ["deepan","surekha", "megha"];
const arr2 = arr.map(x => x.toUpperCase());
const arr3 = arr.map(x => ({value : x}));
const arr4 = arr.map(x => x + " Raj");
console.log(arr4);
console.log(arr2);
console.log(arr3);

//Destructuring
const obj = {
    name: "DRaj",
    age : 35
};
const {name: nameD, ageD} = obj;
console.log(nameD);
console.log(ageD);

//Spread Operator
const arr5 = [...arr,...arr2,...arr4];
console.log(arr5);
const obj1 = {
    ...arr3[0],
    value: "test"
}
console.log(obj1);

//control structures
const prom = prompt("Enter your keywork");
if(prom === "Deepan") {
    console.log("Welcome Deepan");
} else if (prom === "Surekha") {
    console.log("Welcome Surekha");
} else if (prom === "Megha") {
    console.log("Welcome Megha");
} else {
    console.log("Bye!");
}

for (const d of arr2) {
    console.log(d);
}

//functions as variables
function timeOut() {
    console.log("Time's up!");
}
const timeOut2 = () => { console.log("Time's down!"); };
setTimeout(timeOut, 2000);
setTimeout(timeOut2, 3000);
setTimeout(() => {console.log("Time's up Again!")}, 4000);

function timeOut3(timeOut3) {
    timeOut3();
}
timeOut3(() => { console.log("Time's up begin!"); });

//define function inside a function
function init(){
    function greeting(){
        console.log("Hello World!");
    }
    greeting();
}
init();

//Reference vs Primitive Values
arr4.push("New Name");
//arr4 = ["msd"]; won't work because arr4 is a constant reference to the array, but we can modify the contents of the array.
console.log(arr4);
arr4.pop();
arr4.pop();
console.log(arr4);