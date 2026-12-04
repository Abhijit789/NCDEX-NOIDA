// spread operator //ES6+

// syntax = ...variableName

// Spread Operator : which can accept the compact array or object as an argument and it can spread it.

let obj={
    name:"vijay",
    age:34,
    email:"vijay@123.com"
}

let obj1={
    ...obj,
    name:"ajay",
    wifeDetails:{
        name:"gangubai"
    }
}

console.log(obj1);





