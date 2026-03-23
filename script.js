console.log("-----------------------------VARIABLES-----------------------------");
var a = 10;
var a = 20; // allowed

let b = 30;
b = 40; // allowed

const c = 50;
// c = 60;  //error

console.log(a, b, c);

console.log("-----------------------------DATA TYPES-----------------------------");
let str="hello";
let numVal=100;
let bool=true;
let undef;
let nul=null;

console.log(typeof str);
console.log(typeof numVal);
console.log(typeof bool);
console.log(typeof undef);
console.log(typeof nul);


console.log("-----------------------------HOISTING-----------------------------");
console.log(x1);
var x1=5;

// console.log(x2);
// let x2 = 10;                  //not allowed

// console.log(x3);
// const x3 = 15;                //not allowed


console.log("-----------------------------SCOPE-----------------------------");
let globalVar2="global";         //global
function scopeExample()
{
    let localVar2="local";       //function
    console.log(globalVar2);
    console.log(localVar2);
}
scopeExample();

if(true)
{
    let blockVar="block";         //block
    console.log(blockVar);
}


console.log("-----------------------------OBJECTS-----------------------------");
let student={
    name:"archana",
    age:20,
    "date of birth": 31/10/2003
};
console.log(student["name"]);        //access

student.course = "IMCA";             //add
console.log(student);

student.age=23;                      //update
console.log(student);

delete student.course;                //delete
console.log(student);

console.log(student["date of birth"]);

console.log("-----------------------------ARRAYS-----------------------------");
let arr=[1,2,3];

console.log(arr[2]);                 //access

arr.push(4);                         //add at the end
console.log(arr);   

arr.unshift(0);                      //add at the beginning
console.log(arr);

arr.pop();                           //remove last
console.log(arr);

arr.shift();                           //remove first
console.log(arr);

console.log("----------------------------- == v/s === -----------------------------");
let value="5";
if (value == 5)
{
    console.log("loose equality");
}
if (value === 5)
{
    console.log("strict equality");
}
else{
    console.log("different equality");
}

console.log("-----------------------------SWITCH-----------------------------");
let color="pink";

switch(color)
{
    case "red":
        console.log("stop");
        break;

     case "green":
        console.log("go");
        break;
    
    default:
        console.log("unknown");
}

console.log("-----------------------------ARITHMETIC OPERATORS-----------------------------");
let a1 = 10;
let a2 = 5;

console.log(a1 + a2);
console.log(a1 - a2);
console.log(a1 * a2);
console.log(a1 / a2);
console.log(a1 % a2);                //remainder
console.log(a1 ** a2);               //power

console.log("-----------------------------ASSIGNMNET OPERATORS-----------------------------");

let x = 10;

x += 5;  
x -= 2;  
x *= 2;  
x /= 2;  
x %= 3;  
console.log(x);             

console.log("-----------------------------COMPARISON OPERATORS-----------------------------");
console.log(5 > 3);   
console.log(5 < 3);   
console.log(5 == "5");  
console.log(5 === "5"); 
console.log(5 != 3);                 //check value
console.log(5 !== "5");              //value+type

console.log("-----------------------------LOGICAL OPERATORS-----------------------------");
let l = true;
let m = false;

console.log(l && m);
console.log(l || m); 
console.log(!l);     

console.log("-----------------------------Increment / Decrement OPERATORS-----------------------------");
let n = 5;
n++; 
n--; 
console.log(n);     

console.log("-----------------------------TERNARY OPERATORS-----------------------------");
let age1 = 20;
console.log(age1 >= 18 ? "Adult" : "Minor");

console.log("-----------------------------STRING OPERATORS-----------------------------");
let first = "Hello";
let second = "World";

console.log(first + " " + second);

console.log("-----------------------------TYPEOF OPERATOR-----------------------------");
console.log(typeof 10);

console.log("-----------------------------COMMA OPERATOR-----------------------------");
let val = (1, 2, 3);
console.log(val); 

console.log("-----------------------------SPREAD OPERATORS-----------------------------");
let arr1 = [1, 2];
let arr2 = [...arr1, 3, 4];
console.log(arr2);


console.log("-----------------------------FOR LOOP-----------------------------");
for (let i = 1; i <= 5; i++) {
  console.log("For:", i);
}

console.log("-----------------------------WHILE LOOP-----------------------------");
let w = 1;
while (w <= 5) {
  console.log("While:", w);
  w++;
}

console.log("-----------------------------DO-WHILE LOOP-----------------------------");
let d = 1;
do {
  console.log("Do-While:", d);
  d++;
} while (d <= 3);

console.log("-----------------------------FOR..OF (ARRAY)-----------------------------");
let arrLoop = [1, 2, 3];
for (let val of arrLoop) {
  console.log("For-of:", val);
}

console.log("-----------------------------FOR..IN (OBJECT)-----------------------------");
let objLoop = { x: 10, y: 20 };
for (let key in objLoop) {
  console.log("For-in:", key, objLoop[key]);
}

// FUNCTIONS 
console.log("-----------------------------FUNCTION DECLARATION-----------------------------");
function greet() {
  console.log("Hello!");
}
greet();

console.log("-----------------------------FUNCTION WITH PARAMETERS-----------------------------");
function add(a, b) {
  return a + b;
}
console.log("Add:", add(2, 3));

console.log("-----------------------------FUNCTION WITH EXPRESSION-----------------------------");
let multiply = function(a, b) {
  return a * b;
};
console.log("Multiply:", multiply(3, 4));

console.log("-----------------------------ARROW FUNCTION-----------------------------");
let square = (n) => n * n;
console.log("Square:", square(5));
