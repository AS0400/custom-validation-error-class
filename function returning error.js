function validateNotEmpty(input){
    if(input === ""){
        return new Error("string can not be empty");
    }
}
let result = validateNotEmpty("");
console.log(result);