var age = 30;

console.log(age);


// var - Function Scope

function varScope (){
    if(true){
        var msg ="new Msg";

        console.log(msg);   // Accessible inside the inner block
    }

    console.log(msg); // Accessible within the function and outside the block aswell
}
//console.log(msg);  // Compilation error on the scope of var
varScope();


function letScope(){

    if(true){
        let msgLet="LetMsgLet";
        console.log(msgLet);

        const msgConst="constMsg";
        console.log(msgConst);
    }
   // console.log(msgLet); // compilation Error due to scope limit
  // console.log(msgConst); // compilation Error due to scope limit
}


function blockScope(){

    let msgBlockLet ="chekLet";
    const msgBlockConst ="chkConst";

    if(true){
        console.log(msgBlockLet);
        console.log(msgBlockConst);        
    }
}

blockScope();


