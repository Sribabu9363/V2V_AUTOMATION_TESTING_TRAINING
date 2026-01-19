//global scope
//function scope
//block scope

var apple="red";
var orange="yellow";
var banana="pink";


/*inside the fn
function fruit(){
    document.write(apple + "<br>");
    document.write(orange+ "<br>");
    document.write(banana);
}
fruit();*/

/*outside the fn
function fruit(){

}
    document.write(apple + "<br>");
    document.write(orange+ "<br>");
    document.write(banana);
fruit();*/

/* global scope
var x=20;
function fruit(){
console.log(x);
}
fruit();
console.log(x);*/

/*function scope
function fruit(){
    var z=50;
    console.log(z);
}
fruit();*/

/*block scope
function fruit(){
    let x="pineapple";
    {
    let y="pomegran";
    console.log(y);
    }
    function veg(){
    console.log(x);
    }
    veg();
}
fruit();*/

/*lexical scope  --> often called as nested block
function func1(){
    let x=10;
    function func2(){
        let y="abcd";
        console.log(`${x} ${y}`);
    }
    func2();
}
func1();*/

