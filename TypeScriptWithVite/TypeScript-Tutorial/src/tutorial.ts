/**TypeScript Practical Course */

// 1 - Type Annotations 
let someName: string = 'Some Name';
someName = 'Another Name'; // can change the value as long as it is a String
// someName = 29; // Type is String can not assigned to Number (ERROR)
const upperName = someName.toUpperCase()
console.log(upperName);

