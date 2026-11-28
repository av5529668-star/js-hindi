// if statement
const isUserloggedIn = true 
if(isUserloggoedIn){                

}

// === is strict equal to is it chechs the datatype of the variable
const score = 200
if(score > 100){
    let power = "fly"
    console.log(`User power: ${power}`);
    
}
console.log(`User power: ${power}`); // here it is written becoz if we use var instead of the let keyword then this line console is also accessible

const balance = 1000
if(balance > 500) console.log("test");// not a good code writting practice
if (balance > 500) {
    console.log("less than");
}  else if  (balance < 750) {
    console.log("less than 750");
    
}  else {
    console.log("less than 1200");
    
} 

const UserloggedIn = true 
const debitCard = true 
const loggedInFromGoogle = false
const loggedInFromEmail = true


if(userLoggedIn && debitCard && 2==2) {
    console.log("Allow to buy course");
    }

if (loggedInFromGoogle || loggedInFromEmail){
    console.log("User logged in ");
    
}    



