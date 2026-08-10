class validateError extends Error{
    constructor(message){
        super(message);
    }
}
function validateNotEmpty(input){
    if(input ===""){
        throw new validateError("string can not be empty");
    }
}
validateNotEmpty("");