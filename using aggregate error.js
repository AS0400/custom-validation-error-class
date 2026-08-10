function validateNotEmpty(input){
    if(input===""){
        throw new AggregateError(
            [new Error("string can not be empty")],
            "validation failed"
        );
    }
}
validateNotEmpty("");