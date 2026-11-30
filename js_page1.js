// ************* program-1 : Swapping two numbers ************* //
function  swap(a,b){
    let temp = a;
    a=b;
    b=temp;
    console.log('after swapping : a = ',a, "b = ",b);
}
swap(5,9);

// ************* program-2 : find the largest of 3 numbers ************* //

const findLargeno = (a,b,c) => {
    if(a>b && a>c){
        return "the largest no: ",a;
    }else if(b>a && b>c){
        return " the largest no: ",b;
    }else{
        return "the largest no: ",c;
    }
}
console.log(findLargeno(2,6,3));

// ************* program-3 : even nos from 1 to 100 ************* //

function evenNos(){
    for(let i=1; i<=100; i++){
        if(i%2===0){
            console.log(i);
        }
    }
}
evenNos()
// console.log(evenNos());

// ************* program-4 : check the string is palindrome or not? ************* //

const isPalindrome = (str) => {
    let words=[];
    words = str.split("")
    // if(str.startsWith() === str.slice()){}
    console.log(words);
    let len = words.length;
    for(let i=0; i<len/2; i++){
        if(words[i]===words[len-1-i]){
            console.log(` ${str} is palindrome`);
        }else{
            console.log(` ${str} is not Palindrome`);
        }
    }
}
isPalindrome("madam");

// ************* program-5 : print the element of an array in the reverse order ************* //

const reverseArray=(arr)=>{

return arr.sort((a,b)=>b-a);
}
console.log(reverseArray([2,3,4,5,6]));

// ************* program-6 : print the element of an array present on the even position ************* //

const evenPositionArray =(arr) =>{
    arr= [2,3,4,5,6,7];
    for(let i=0;i<arr.length;i++){
        if(i%2===0){
            console.log(arr[i]);
        }
     
    }
}
evenPositionArray();

// ************* program-7 : print the odd and even nos in array and find sum of all the odd nos and sum of all even nos ************* //

const oddAndEvenNos = (arr)=>{
    arr=[1,2,3,4,5,6,7,8,9,10];
    let sum = 0;
    for(let i of arr){
        if(i%2===0){
            console.log("even Nos: ",i);
            sum+=i;
            console.log("sum of all even nos: ",sum);
        }
    }
    for(let j of arr){
        if(j%2!==0){
            console.log("odd Nos: ",j);
            sum+=j;
            console.log("sum of all odd nos: ",sum);
        }
    }
}
oddAndEvenNos();

// ************* program-8 : find all prime nos from 1 to 100 and their sum ************* //

// const primeNo=()=>{
//     let nums = [];
//     for(let i=1;i<=100;i++){
//         console.log(nums.push(i));
//         for(let j=0)
//     }
// }
// primeNo();