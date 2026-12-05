// ************* program-21 : program to find if the given two strings are anagram or not ************* //

const isAnagram = (str1,str2) => {
    if(str1.length !== str2.length){
        console.log(`${str1} and ${str2} are not Anagram`)
        return false;
    }
    let first = str1.split("").sort().join("");
    let second = str2.split("").sort().join("");
    console.log(first===second?`${str1} and ${str2} are Anagram` : `${str1} and ${str2} are not Anagram`);
}
isAnagram("hello" , "oellh");
isAnagram("canon","nocah");

// ************* program-22 : program to remove dublicate from an array without the inbuilt set method (logical method) ************* //

const dubRemove = (arr) => {
    let newarr = [];
    for(let i=0;i<arr.length;i++){
        let result = false;
        for(let n=0;n<newarr.length;n++){
            if(arr[i] === newarr[n]){
                result=true;
                break;
            }
        }
            if(!result){
                newarr.push(arr[i]);
            }
    }
    console.log(newarr);
}
dubRemove([2,3,2,4,5,6,1,4,7,3,8,1]);

// ************* program-23: program to find factorial of a number part - 1 **************** //

const factorialno = (n)=> {
    //5! => 5*4*3*2*1 
    let result = 1;
    for(let i=1;i<=n;i++){
        result=result*i;
    }
    console.log("Result : ",result);
}
factorialno(5);

// ************* program-23.1: program to find factorial of a number with recursion part - 2 **************** //

const factorialRecursion = (num) => {
    if(num===0 || num===1){
        return 1;
    }
        return num * factorialRecursion(num-1)
}
console.log(factorialRecursion(4));         //o/p => 24
console.log(factorialRecursion(6));         //o/p => 720

// ************* program-24: program to find GCD (Greatest Common Divisor) of two numbers part 1 **************** //

const GCDno = (a,b) => {
    let arr1 = [];
    let arr2 = [];
    let result = [];
    for(let i = 1; i<=a; i++){
        if(a%i === 0){
            arr1.push(i);
        }
    }
    for(let j = 1; j<=b; j++){
        if(b%j === 0){
            arr2.push(j);
        }
    }
    console.log("diviser of a: ",arr1)
        console.log("diviser of b: ",arr2)

       for(let i of arr1){
        for(let j of arr2){
            if(i===j){
                result.push(i);
            }
        }
       } 
       let n=result.length;
       let greatest = result[0];
       for(let k=1;k<n;k++){
        if(result[k]>greatest){
            greatest = result [k];
        }
       }
       console.log("GCD : ",greatest)
       console.log(result);

}
GCDno(48,18);

// ************* program-24.1: program to find GCD (Greatest Common Divisor) of two numbers with recursion part - 2 **************** //

const GCDRecur = (a,b) => {
    //gcd(b,a%b) => gcd(18,48%18) => gcd(18,12) => gcd(12,18%12) => gcd(12,6) => gcd(6,12%6) => gcd(6,0)
    if(b===0){
        return a;
    }
    return GCDRecur(b, a%b);
}
console.log(`GCD : `,GCDRecur(48,18));

// ************* program-25: program to print fibanaci sequence of given number **************** //

const fibonaci = (n) => {
    // n=10 => sum =0 => sum = sum+i; 
    let a = 0;
    let b = 1;
    for(let i=0;i<n;i++){
        console.log(a);     // 0,1,
        let next = a+b;        //0+1 => 1
        a = b;
        b = next;
    }
}
fibonaci(10);

// ************* program-26: program to generate passcal triangle for given rows **************** //

const passcal = (n) => {
    let triangle = [];
    for(let i=0; i<n; i++){
        let row = [];
        for(let j=0; j<=i; j++){
            if(j===0 || j===i){
                row.push(1);
            }else{
                row.push(triangle[i-1][j-1]+triangle[i-1][j]);
            }
        }
        triangle.push(row);
    }
    console.log(triangle);
}
passcal(5);

// ************* program-27: program to sort an elements of an array using bubble sort algorithm  **************** //

const bubbleSort = (arr) => {
    let temp = 0;
    for(let i=0; i<arr.length; i++){
        for(let j=0; j<arr.length-1; j++){
            if(arr[j] > arr [j+1]){
                temp = arr[j];
                arr[j] = arr[j+1];
                arr[j+1] = temp;
            }
            
        }
    }
    console.log(arr)
}
bubbleSort([5,2,3,4,1])              //// this is not finished problem

// ************* program-28: program to js for loop that will iterate from 0 to given no. check each no is even or odd  **************** //

const forLoop = (n) => {
    for(let i=0; i<n; i++){
        if(i%2 === 0){
            console.log(`${i} is even`);
        }else{
            console.log(`${i} is odd`);
        }
    }
}
forLoop(9);

// ************* program-29: program to find grades for the given marks as inputs: for marks >90 A, marks >80 B, marks>70 C, marks >60 D, marks > 50 E, marks <50 will be Fail  **************** //

const grades = (marks) => {
    switch(true){
        case marks>90:
            return "A";
                break;
        case marks>80:
            return "B";
                break;
        case marks>70:
            return "C";
                break;
        case marks>60:
            return "D";
                break;
        case marks>=50:
            return "E";
                break;
        default:
            return "Fail";

    }
   
}
console.log(grades(12));

// ************* program-30: program to inform the user to eligible to vote or not for input given by user as age  **************** //

function isEligible(n){
    if(n.age>=18){
        console.log(`${n.name} is eligible for VOTE`);
    }else{
        console.log(`${n.name} is not eligible for VOTE`);
    }
}
isEligible({name:"hilbart", age:67});