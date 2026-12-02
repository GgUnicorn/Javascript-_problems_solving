function findNeedle(arr){
    const index = arr.indexOf("needle");
    return index !==-1 ? "found the needle at position " + index : "needle not found";
    
};
const arr = ["tin", "apple", "fruit", "needles", "needle", "heyjunk"];
console.log(findNeedle(arr));