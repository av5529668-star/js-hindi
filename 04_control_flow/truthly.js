// nullish coalescing operator (??): null undefined

let val1;
//val = 5 ?? 10
//val1 = null ?? 10  here output is 10but see the below case
//val1 = undefined ?? 16  here outptut is 16 only
//val 1 = null ?? 10 ?? 20 here outptu is 10 


console.log(val1);
// terniary operator
// condition ? true : false

const iceTeaPrice = 100 
iceTeaPrice >= 80 ? console.log("less than 80") : console.log("more than 80");
;
// falsy values are false, 0, -0, BigInt On, "", null, undefined, NaN
//truthly values are "0",'false, " ", [], {}, function (){}