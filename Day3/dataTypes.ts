

let data=30;

//data="thirty";  // compile time error

console.log(data);


let num1:string="6";
let num2:number=7;

//let sum:number = num1+num2;

//console.log(sum);

let firstName: string = "Fir";
let lastName: string = `Las`;

let greeting:string  = "Hello"+firstName+lastName;

let greetings : string = `Hello ${firstName} ${lastName}`

console.log(greeting);

console.log(greetings);


// Boolean

let isStudent : boolean = false;

console.log("Is student? ",isStudent);



function add(x:number,y:number):number{
    return x+y
}

let result:number = add(5,6);

console.log(result);