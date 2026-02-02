console.log("Hello, World again!")

// let str="Hello Welcome To Javascript"
// let i = 0
// while(str[i]){
//     if(str[i]==="v") break;
//     console.log(str[i])
//     i=i+1
// }

// for(letindex = 0; index < 10; index++) {
//     if(index === 5) continue;
//     console.log(index)

// }



// function print(){                 // 1.Function Declaration.
//     console.log("Sample")

// }


// const print = function(){          // 2.Function Expression.
//     console.log("Sample")
// }

// print()

// // Hoisting

// var a;       //Declaration
// console.log(a)  //hoisted means that variable/function declarations are moved to the top of their containing scope during the compile phase before code execution.
// var a = 2345      //Initialization
// let b = 54634     // move to temoral dead zone , hoisted 
// const c = 345345  // hoisted 


// const print= (a,b)=> {    // 3.Arrow Function.
//     console.log(a+b)
//     console.log("Sample")
//     console.log(a*b)
//     console.log("Sample")
// }


// print(15,13)
// print(245,345)

// const para=document.querySelectorAll(".para")  //return Nodelist
// para[0].textcontent="This is updated one"
// para[1].style.color="green"
// console.log(para) 

// const container=document.querySelector(".container")
// container.innerHTML="<h1>This is a heading</h1>"
// console.log(container)
// container.style.backgroundColor="lightblue"
// container.style.padding="10px"
// container.style.borderRadius="5px"
// const heading=document.querySelector("h1")


// const para=document.querySelector(".para")
// para[0].textContent="This is updated para"
// para[1].style.color="blue"
// console.log(para)

// const container=document.querySelector(".container")
// container.innerHTML="<h1>This is a Heading</h1>"
// console.log(container)

// const button=document.querySelector("button")
// button.classList.add("btn")

// function show(){
//     alert('You have clicked the button!')
// }

// button.addEventListener('mouseover', show)

// const btn=document.querySelector("#btn")
// const stop=document.querySelector("#stop")

// btn.addEventListener('click', show)
// stop.addEventListener('click', function(){
// btn.removeEventListener('click', show)
// })

// btn.addEventListener('keyup', (event)=>{
//     console.log(event.key)
// })

// const form=document.querySelector("form")
// form.addEventListener('submit', (event)=>{
//     event.preventDefault()
//     console.log("button clicked")
// })


// debugger
// console.log(a)
// // console.log(b)
// print()
// var a= 3453
//  let b= 456;  //script scope
// console.log(a)
// console.log(b)  

// function print(){
//     let c = 40
//     console.log("Inside fn")  
// }

// print()


// console.log("This is the beginning of the code")
// const timeout=setTimeout(()=>{console.log("After 2 sec")},2000)
// clearTimeout(timeout)
// // setTimeout(()=>{console.log("after 2 second")},2000);
// // console.log("This is the end of code")

// const interval=setInterval(() => {console.log("printing at every 2 second")}, 2000);
// setTimeout(()=>{clearInterval(interval)},10000)
// const interval2=setInterval(() => {console.log("printing at every 2 second")}, 2000);
// console.log(interval2)


let count=0;
const interval=setInterval(()=>{
    count+=1
    console.log(count)
    if(count===10){
        clearInterval(interval)
    }
},1000)


















