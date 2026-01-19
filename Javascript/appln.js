//const x=document.getElementById("company")
//x.innerText = "capgemini"
//x.innerHTML = "<h1>Capgemini is MNC</h1>"
// x.textContent = "Capgemini pune branch"

// const y= document.getElementsByClassName("revenue")[1]; [1] --> means that index of the class position at whr it is positioned
// y.innerHTML = "<h1>Budget</h1>"

//const a = document.getElementsByTagName("p")  //here p --> is paragraph tag
// a.textContent = "We are Testers!"
//a.innerHTML = "<h1>We are Testers!</h1>"
// for(let i=0; i<a.length; i++){
//     a[i].textContent = " changed paragraph"
// }

// const b= document.getElementsByClassName("revenue")
// for(let i=0;i<b.length; i++){
//        b[i].innerHTML = "<h3>Budget</h3>"
// }

// const c= document.querySelector("#company")  // # --> id name
// c.textContent = "wipro"

// const d= document.querySelector(".nav-left")  // dot(.) --> class name
// d.textContent = "infosys"

// const e= document.querySelector("div")  // div --> it is CSS based.
// e.textContent = "IBM"

// const f= document.querySelectorAll(".Sales")
// for(let i=0; i<f.length; i++){
//        f[i].textContent = "Java"
// }

// const g= document.querySelector("header").attributes.class.value
// console.log(g)

// const h = document.querySelector("header");
// h.setAttribute("style", "background-color: yellow", "color: green")

// const j = document.querySelector("header")
// j.removeAttribute("headerId")

//var x= getElementById("company").onClick=function functionName({company.style.background-color="red"})
//var x= getElementById("company").onClick=Gold
//                   function Gold(){
//                         Gold.24k().
//                         Gold.22k().
//                         Gold.18k()
//                          }

// var x= getElementById("company").addEventListener('click',functionName)
//         function functionName(){
//             company.style.backgriund-color="red"
//         }

// document.getElementById("close-btn").addEventListener('click',hideLogin)

// function hideLogin(){
//     sideNavBar.style.display="block"
//     mainSection.forEach(function(item){
//         item.style.display = "block"
//         navBar.style.display = "none"
//     })
//     loginModel.style.display = "none";
// }

// document.getElementById("close-btn").addEventListener('click',openLogin)
// function openLogin(){
//     sideNavBar.style.display="none"
//     mainSection.forEach(function(item){
//         item.style.display = "none"
//         navBar.style.display = "none"
//     })
//     loginModel.style.display = "block";
// }

// getElementById("TCS").onClick=TCScolor 
// function TCScolor(){TCS.style.backgroungColor="green"}

// getElementId("IBM").addEventListener('click', IBMcolor)
// function IBMcolor(){
//     IBMcolor.style.backgroundcolor="red"
// }


// const mainForm=document.getElementById("myForm")
// const userName=document.getElementById("nameInput")
// const inputName = document.getElementById("name")

// mainForm.addEventListener('submit', function(e){
//     e.preventDefault()

//     const myUserName = userName.value
//     inputName.textContent= myUserName
//     mainForm.reset()
// })

// const userInput = document.getElementById("nameInput")

// userInput.addEventListener("focus", function(event){
//        event.target.style.background = "pink"
// })

// userInput.addEventListener("focus", function(event){
//        event.target.style.background = "pink"
// })

// const myNewColors = document.getElementById("myColors")
// const myNewBox = document.getElementById("box")

// myNewColors.addEventListener("change", function(){
//     myNewBox.style.background = myNewColors.value
// })

// function handleChange(){
//     const selectCountry = document.getElementById("handleChange").value;
//     document.getElementById("txt").textContent = "Selected country" + selectCountry;
// }

// function validationForm(){
//     const user= document.getElementById("username").value;
//     const pass= document.getElementById("password").value;

//     if(user== "" || pass==""){
//         alert("Please enter correct username and password");
//         return false;
//     }
//     alert("Form submitted successfully! username is "+user+", password is " +pass);
//     return true;
// }

// function myFunction(){
//     const element = document.getElementById("myDiv")
//     element.classList.add("myStyle")
// }

const today = new Date()
today.setDate(10)
document.write(today.getMonth())