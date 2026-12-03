// ************* program-11 : program to remove duplicates or repeated from an array ************* //

const dupRemove=(arr)=>{
    let newarr=[...new Set(arr)]
    console.log(newarr);
}
dupRemove([2,3,4,2,6,3,4,7,9]);

// ************* program-12 : program to display a current day and time ************* //

const daytime = ()=>{
    let day = new Date();
    console.log("Date : ",day.getDate())
    console.log("Day : ",day.getDay())
    console.log("Time : ",day.getHours(),":",day.getMinutes());
}
daytime();

// ************* program-13 : program to calculate multiplication and division of Two Numbers ************* //

function mulDiv(a,b){
let mult = a*b;
let div = a/b;
console.log(mult,div);
}
mulDiv(5,4);

// ************* program-14 : program to get a website URL (loading page) ************* //
const getwebURL = () => {
    let currentWeb = window.location.href;
    console.log("URL : ",currentWeb );
}
getwebURL();

// ************* program-14 : program to get a website URL (loading page) part - 1 ************* //
const getURL = () => {
    let url = new URL(window.location.href);
    console.log("Domain : ",url.hostname);
    console.log("Path : ",url.pathname);
    console.log("Query parameter value",url.searchParams);
}
getURL();

// ************* program-15 : program to get a difference between given no and 13 and if no is greater than 13 then return the absolute difference ************* //

const calc = (n) => {
    let sub = n-13;
    // console.log("Diffence : ", n-13);
    if(n>13){
        console.log("Double the Absolute difference : ",Math.abs(sub)*2);
    }else{
        console.log("Diffence : ", sub);
    }
}
calc(18);

// ************* program-16 : program to compute the sum of the two given integer if the two values are same then return triple their sum ************* //

const sumCalc = (a,b) => {
    let sum = a+b;
    if(a===b){
        console.log("Result : ",sum*3);
    }else{
        console.log("Result : ",sum);
    }
    // return a===b ? sum*3 : sum;
    
}
// console.log(sumCalc(5,5));
sumCalc(3,3);

// ************* program-17 : program to compare the two arrays and form a third array with value which are same in the two arrays ************* //

const compareArray = () => {
    const arr1 = [1,2,3,4,5,6,7];
    const arr2 = [3,4,5,6,7,8,9];
    let result = [];
    for(let i of arr1){
        for(let j of arr2){
            if(i===j){
                result.push(i);
            }
            // result = arr1.map((i) => i === j ? result.push(i):"");
        }
    }
    console.log(result);
}
compareArray();

// ************* program-18 : program to form an array with an no which are divisible by 6 but not by 9  from 1 to 150 ************* //

const divBysix = () => {
    let arr = [];
    for(let i=1; i<=150; i++){
        if(i % 6 === 0 && i % 9 !==0){
            arr.push(i);
        }
    }
    console.log(arr);
}
divBysix();

// ************* program-19 : program to remove a character at a specified position of a given string and return the new string  ************* //

const removeChar = (str, position) => {
    let newStr = str.slice(0, position)+str.slice(position+1);   //hello,3 => hel + o = o/p => helo
    return newStr;
}
console.log(removeChar("Hello",3));         //Helo

// ************* program-20 : program to create a new string from given string changing the position of the first and last characters and string length must be greater than or equal to 1  ************* //

const newStrfunc = (str) => {
    let len = str.length;
    if(len<=1){
        return str;
    }
    console.log(str.slice(len-1)+str.slice(1,len-1)+str.slice(0,1))
}
newStrfunc("cat");                              ///o/p => tac
console.log(newStrfunc("a"));                   /// o/p => a