// ************* program-31: program to seperate all the details of users which contains userid == 3 in the following api [use fetch for getting data from api]  **************** //
// ************* https://jsonplaceholder.typicode.com/users HINT: use filter  **************** //

const getUser = async() => {
    let response = await fetch("https://jsonplaceholder.typicode.com/users");
    // filter((user) => user.id===3);
    let user = await response.json();
    let result = user.filter((user) => user.id === 3);
    console.log("Result : ",result);
}
getUser();

// ************* program-32: program to write a javascript function to get the current date  **************** //

const getDate = () => {
    let currentDate = new Date();
    console.log(currentDate.toISOString());
    console.log(currentDate);

}
getDate();

// ************* program-33: 3.Write a JavaScript program which iterates the integers from 1 to 100. But for multiples of three print "Fizz" instead of the number and for the multiples of five print "Buzz". For numbers which are multiples of both three and five print "FizzBuzz"  **************** //

const mult = () => {
    for(let i=1; i<=100; i++){
        if(i%3 !== 0 && i%5 !==0){
            console.log(i);
        }else if(i%3 === 0 && i%5 !==0){
            console.log("Fizz");
            }else if(i%3 !== 0 && i%5 ===0){
                console.log("Buzz");
                }else if(i%3 === 0 && i%5 ===0){
                    console.log("FizzBuzz");
                }
    }
}
mult();

// ************* program-34: write a javascript program to print all the datas with their id and title in the following api in the format ==> id: id from data title: title from data https://jsonplaceholder.typicode.com/users  **************** //

const getUserDatas = async() => {
    let response = await fetch("https://jsonplaceholder.typicode.com/users");
    let users = await response.json();
    // let result = user.then()
    // console.log(users);
    for(let user of users){
        console.log(`Id : ${user.id} `);
        console.log(`Name : ${user.name}`);
    }
}
getUserDatas();

// ************* program-35: write a javascript program to clone an array using object.assign , JSON.parse and JSON.stringify and spreadoperator  **************** //

const cloneArray = (arr) => {
    let newArray = {...arr}
    console.log(newArray);
}
cloneArray([2,3,4,5,6]);

// ************* program - 35.1 : JSON.parse program       **************** //

const parse = (arr) => {
    let newData = arr.parse();
    console.log(newdata);
}
parse([2,3,4,5,6,2]);