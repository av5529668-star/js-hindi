// for of loop
// ["","",""]
//[{},{},{}]
const arr = [1, 2, 3, 4, 5]
for (const num of arr) {
    console.log(num);
    
    
}
const greetings = "Hello world!"
for (const greet of greetings) {
    console.log(`Each char is ${greet}`);
}

// maps// map is not iterable

const map = new Map()
map.set('In', "India")
map.set('USA', "United State of Amerrica")
map.set('Fr',"France")
console.log(map);

for (const key in map) {
    console.log(key);
    
    
    
}


for (const [key,value] of map) {
   // console.log(key, ':-', value);
}

const myObject = {
    'game1' : 'NFS',
    'game2' : 'spiderman'
}
//for (const [key,value] of myObject) {
   // console.log(key, ':-', value);
//}// here objects are not iterable 


