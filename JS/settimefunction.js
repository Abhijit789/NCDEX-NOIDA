
setTimeout(()=>{
   console.log("Hey How are you?");
   
},2000);


function counterFun(){
    
let count=0;
let counter=setInterval(()=>{
  console.log(count++);
  
},1000)

return ()=>{
    clearInterval(counter)
}

}

counterFun()


