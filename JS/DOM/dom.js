console.log(document);

console.log(document.links);

console.log(document.images);

// dom methods
// 1. getElementById()

let h1=document.getElementById("head");

console.log(h1);

// getElementByClassName()

let heading=document.getElementsByClassName("heading");
console.log(heading);

heading[0].textContent=`Heading 0`;

for(let i=0;i<heading.length;i++){
    if((i+1)%2===0){
        heading[i].textContent=`Heading ${i+1}`;
         heading[i].style.color="red"
        
    }else{
        
        heading[i].textContent=`Heading ${i+1}`;
        heading[i].style.color="blue"
    }
}


// getElementByTagName()

// let tagName=document.getElementsByTagName("h2");

// console.log(tagName);


// querySelector();

// let h2=document.querySelector("h2");

// console.log(h2);


// let idSel=document.querySelector("#head");

// console.log(idSel);


// let classSel=document.querySelector(".heading");

// console.log(classSel);


// querySelectorAll();

// let idSel=document.querySelectorAll("#head");
// console.log(idSel);


// let classSel=document.querySelectorAll(".heading");
// console.log(classSel);


// createElement();

let div=document.createElement("div");

console.log(div);

document.body.appendChild(div);

div.textContent="This is newly created element"


let headingEle=document.createElement("h1");


div.appendChild(headingEle);

headingEle.textContent="Heading inside div box"
console.log(headingEle);

headingEle.className="Heading One Heaing newheading";

console.log(headingEle.classList);

console.log(headingEle.classList.contains("Heading"));













