// Object : It is an entity which has an existance in this world 

// 1. Object creation by literal

let obj={
    key1:"value",
    key2:"value",
    key3:"value"

}
// accessibility 
// dot notation
console.log(obj.key1);

//square bracket notation
// console.log(obj["key1"]);


// 2. Object creation by Object constructor

// let obj1=new Object();

// console.log(typeof obj1);
// obj1.name="Jay";
// obj1.age=24;
// obj1.email="jay@gmail.com";

// console.log(obj1);

// 3. Using function constructor

// function EmployeeDetails(ename,age,email,esal){
//     this.ename=ename;
//     this.age=age;
//     this.email=email;
//     this.esal=esal;
// }

// let emp1=new EmployeeDetails("Sanjay",30,"sanjay@123gmail.com",50000);
// let emp2=new EmployeeDetails("digvijjay",35,"digvijay@123gmail.com",60000);
// let emp3=new EmployeeDetails("Vijay",32,"vijay@123gmail.com",55000);

// console.log(emp1);
// console.log(emp2);
// console.log(emp3);

// emp1.address={street:"7 AM street NY ",city:"New York",country:"USA"};

// console.log(emp1);
// console.log("address emp1",emp1.address);

// emp1.address.pinocde=818181
// console.log(emp1.address);

let country={
    MH:{
        state:"MH",
        cm:"Devendra F"
    },
    DL:{
        state:"DL",
        cm:"Rekha Gupta"
    },
    UP:{
        state:"UP",
        cm:"Yogi"
    }

}

console.log(country.MH.cm);

// update 
country.MH.language="Marathi";

console.log(country.MH);

// delete

delete country.MH

console.log(country.MH);
console.log(country);

delete country.UP.cm

console.log(country.UP);

// read 

console.log(country.UP.state);


let human={
    name:"shaktiman",
    age:45,
    email:"shakti@123.com",
    game:"magic",
    wifeDetails:{
        name:"gangubai",
        age:40,
        email:"gangubai@123.com"
    }
}

// for(const key in human){
//     // console.log(human[key]);
    
//     if(key[0][1]==="a"){
//         console.log(human[key]);
        
//     }
//     // console.log(key[1]==="a");
    
    
// }

// console.log(Object.keys(human));
// console.log(Object.values(human).length);

// let arr=Object.values(human);

// console.log(arr);


// for(let i=0;i<arr.length;i++){
//     console.log(arr[i]);
    
// }


// Object destrcuturing - ES6+// ES2015 // ES15

// syntax

// let {key1,key2,key3}=objRef;
let{name,age,email,game}=human;

console.log(name);

// Nested destructuring
let {name:husName,age:husAge,email:husEmail,wifeDetails:{name:wifeName,age:wifeAge,email:wiefEmail}}=human;

console.log("obj des",husName);
console.log("obj des", wifeName);

















