// function stringToArray(string){
//     return string.split(" ");
// }

// console.log(stringToArray("I Love Arrays they are my favourite"));

// ****************  Reversed sequence   ***************** //
// function reverseSequence(n){
//     let arr = [];
//     for (let i = n; i>0; i--){
//         arr.push(i);
//     }
//     return arr;
// }
// console.log(reverseSequence(5));

// ****************  Sentence Smash   ***************** //
// function smash(words) {
//     return words.join(" ");
// }
// console.log(smash(["hello", "world", "this", "is", "great"]));

// ****************  two sum  ***************** //

// var twoSum = function(nums, target) {
    
//     for(let i=0; i<nums.length; i++){
//         for(let j=i+1; j<nums.length; j++){
//             if(nums[i]+nums[j]===target){
//                 return [i,j];
                
//             }
//         }
//     }
   
// };
// console.log(twoSum([3,7,4,2,15,10,9], 9))


// let strs = ["hello", "head", "hell", "world", "this", "is", "great"];
// const word = strs.map((item) => item.split(''));
// console.log(word);

// ****************  Returning Strings  ***************** //

// function greet(name){
//   return `Hello, ${name} how are you doing today?`
// }
// console.log(greet("John"))

// ****************  Beginner Series #1 School Paperwork  ***************** //

// const paperwork = (n, m) => {return n>0 || m>0 ? n*m : 0 };
// console.log(paperwork(5,5));

// const litres = (time) => {return Math.floor(time*0.5)};
// console.log(litres(7.8));

// function isIsogram(str){
//     let arr = [];
//     let i;
//     arr=str.split("")
//     for(i=0;i<arr.length;i++){
//         for(let j=i+1;j<arr.length;j++){
//         // console.log(arr[i])
//         console.log(arr[i] !== arr.includes(arr[j])? false : true)
//     }}
//     console.log(arr[0])
//     return arr.includes(arr)
// }

// console.log(isIsogram("Hello"));

// function isIsogram(str){
//   let arr=[];
//   arr = str.split("")
//   return arr.includes(arr)
// }

// const isIsogram = (str) => {
//     console.log(str.length, new Set(str.toLowerCase()).size , new Set(str))
// return str.length === new Set(str.toLowerCase()).size;    
// }
// console.log(isIsogram("Dermatoglyphics"));

// ****************  Sum of two lowest positive integers  ***************** //
const sumTwoSmallestNumbers = (numbers) => {
    let arr = numbers.sort((a,b) => a-b);
    console.log(numbers, arr);
    return arr[0]+arr[1];
}
console.log(sumTwoSmallestNumbers([19, 5, 42, 2, 77]));