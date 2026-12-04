// Create a function called calculate.

// Requirements:
// 1. It should accept two numbers.
// 2. It should accept a callback function.
// 3. The callback should calculate the sum.
// 4. Print the result.



// function calculate(a,b,callback){
//    console.log(a,b)
//    callback(a,b)
// }

// function callback(a,b){
//     let input=a+b;
//     console.log(input)
// }

// calculate(1,2,callback);

function calculate(a, b,c,callback) {
    if(c=== "add"){
      let result = a+b;
      callback(result)
    } 
    if(c=== "sub"){
      let result = a-b;
      callback(result)
    } 
}

calculate(5, 10,"sub", function(result) {
    console.log(result)
});


calculate(10, 20, "add", function(result) {
    console.log(result);
});