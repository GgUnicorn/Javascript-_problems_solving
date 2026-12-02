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

const primeNo=()=>{
    let i,j,k,nums = [];
    let prime=[];
    for(i=1;i<=100;i++){
        nums.push(i);
    }
        console.log(nums);

    for( j=0;j<nums.length;j++){
        let isprime=true;
        if(nums[j]<2){
            isprime=false;
        }

        for(k=2;k<nums[j];k++){
            if(nums[j]%k===0){
                isprime=false;
                break;
            };
        };
        if(isprime){
            
            prime.push(nums[j])
        }
    };
    console.log("prime nos : ", prime);
    let sum = 0;
    for(let a of prime){
        sum+=a;
        // console.log(sum)
    }
console.log("Sum of all 1 to 100 primenos = ",sum);

}
primeNo();

// ************* program-9 : sort the elements of an array in ascending orders || part 1-> using SORT method ************* //

function ascendno(arr){
    arr=[4,2,6,3,7,4,8,1,88,33,66,12];
    arr.sort((a,b)=>a-b)
    console.log(arr);
}
ascendno();

// ************* program-9.1 : sort the elements of an array in ascending orders || part 2-> using brutecode method ************* //

const orderNo=(array)=>{
    array=[4,2,6,3,7,4,8,1,88,33,66,12];
    let temp;
    for(let i=0;i<array.length;i++){
        for(let j=0;j<array.length-1;j++){
            if(array[j]>array[j+1]){
                temp=array[j];
                array[j]=array[j+1];
                array[j+1]=temp;
            }


        }
    }
    console.log(array)
}
orderNo();

// ************* program-10 : Explain what is CallBack Function is? and give me a Example ************* //

function callbackfunc(){
let explain = document.getElementById("explain");
// console.log()
explain.innerHTML=`CALL_BACK_FUNCTION : it is a function that is passed as an argument to the another function and is called or executed inside the function when particular operation or task is needed to be performed `;
}
callbackfunc();

//Example:
const sum=(a,b) => {
    let add = a+b;
    return add;
}
function cal(a,b,sum){
    return sum(a,b);
}
console.log(cal(4,6,sum));