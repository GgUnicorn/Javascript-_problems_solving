// *************      program-40: Write a program for example of async await   **************** //

const funcAsync = async(a,b) => {
    let response = await fetch("https://jsonplaceholder.typicode.com/users");
    let result = await response.json();
    for(let user of result){
        console.log(`Id : ${user.id} `);
        console.log(`Name : ${user.name}`);
    }
    let add = a+b;    
    let mult = a*b;
    let sub = a-b;
    console.log("Result = ",result);
    console.log("Add = ",add);
    console.log("Multi = ",mult);
    console.log("Sub = ",sub);
}
funcAsync(2,8);

// *************      program-41: Write a program for example of promises in javascript   **************** //


