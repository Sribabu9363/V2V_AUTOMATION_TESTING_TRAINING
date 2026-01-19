const capitals = {
    India: "New Delhi",
    Tamilnadu: "Chennai",
    Maharastra: "Mumbai",
     location: function(){
        return "I work in"+this.India
     }
}
document.write(capitals.India)


// const Animator = setInterval(sampleAnimation, 1000)
//  let a=10;
//  function sampleAnimation(){
//     a=a+1;
//     if(a==0){
//         clearInterval(Animator)
//     }else{
//         const textAnimation = document.getElementById("title")
//         textAnimation.style.fontSize = a+"rem"
//     }
    
//  }

//set & clear methods
 //setinterval(functionName, milliseconds)
 // 1000ms = 1s
 //set & clear Timeouts
 // setTimeOut(functionName, milliseconds)