/*switch (key) {
    case value:
        
        break;

    default:
        break;
}*/

const month = July

switch (month) {
    case 1:
        console.log("January");
        break;
    case 2:
        console.log("April");
        break;// it breaks the control flow
    case 3:
        console.log("July");
        break;

    default:
        console.log("default case match");
        
        break;
}