// Array

// Array Creation
// 1 . Array creation using literals

// let arr1=["red",1,"oragnge",2,"green",false];

// console.log(arr1);

// 2. Array contrcutor
// let arr2=new Array("apple","pineapple","jackfruit")
// console.log(arr2);

// for (const element of arr2) {
//     console.log(element);
    
// }

// spread operator using array

// let colors1=["red","blue","green","black","pink"];

// let copyColors=colors1;

// copyColors.push("brown");

// console.log("copyarray",copyColors);

// console.log("original array",colors1);

// let colors2=["violet","indigo","blue","yellow","orange"]
// let copyColors=[...colors1,"brown",...colors2];

// console.log("copyarray",copyColors);
// console.log("original array",colors1);


// map = It is execute the function for each iteration.

// syntx=  map((cElement,index,cArray)=>{

// })

// let num=[10,20,30,40,50];

// let squareNum=num.map((cEle)=>{
//     //   return Math.pow(cEle,2)
//     if(cEle>20){
//         return cEle
//     }
// })

// console.log(squareNum);


// let filterNum=num.filter((cEle)=>{
//     if(cEle>20){
//         return cEle
//     }

// })

// console.log(filterNum);



// filtering data

// let cat=["breakfast","lunch","dinner"];

// let menu=[
//     {
//         name:"pavbhaji",
//         price:120,
//         cat:"lunch"
//     },
//     {
//         name:"biryani",
//         price:250,
//         cat:"dinner"
//     },
//     {
//         name:"butter chicken",
//         price:200,
//         cat:"dinner"
//     },
//     {
//         name:"poha",
//         price:50,
//         cat:"breakfast"
//     }
// ]

// function getFilterMenu(cat){
//     let filterItem=menu.filter((cEle)=>{
//         return cEle.cat===cat;
//     })
//     console.log(filterItem);
    
    
// }

// getFilterMenu("breakfast");
// getFilterMenu("dinner");
// getFilterMenu("lunch");

// reducer method

// debugger

// let number=[10,20,30,40,50];

// let sum=number.reduce((acc,cEle)=>{
//     return acc+cEle;
// },0)

// console.log(sum);

// let arr=[
//     {
//         id:1,
//         name:"jay",
//         dept:"mech"
//     },
//     {
//         id:2,
//         name:"vijay",
//         dept:"civil"
//     },
//     {
//         id:3,
//         name:"digvijay",
//         dept:"cs"
//     },
//     {
//         id:4,
//         name:"sumeet",
//         dept:"cs"
//     }
// ]

// function getData(dept){
//     let filterDep=arr.filter((cEle)=>{
//         return cEle.dept===dept
//     })
//     return filterDep
// }

// console.log(getData("cs"));


// doubt

let fruits=["apple","pineapple","watermelon"];

console.log(fruits.length);

console.log(fruits[3]);

fruits[8]="Mango";

console.log(fruits.length);























