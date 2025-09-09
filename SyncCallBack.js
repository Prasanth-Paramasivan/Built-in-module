function greet(name){
    console.log(`Hello ${name}`)
};

function higherOrderFunction(callBack){
    let name ="Pandian";
    callBack(name);
}

higherOrderFunction(greet)