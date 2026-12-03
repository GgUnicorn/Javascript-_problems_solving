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

// ************* program-12 : program to calculate multiplication and division of Two Numbers ************* //

