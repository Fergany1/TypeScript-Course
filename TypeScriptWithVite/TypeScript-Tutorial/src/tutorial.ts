/**TypeScript Practical Course */

// 1 - Type Annotations 
// let someName: string = 'Some Name';
// someName = 'Another Name'; // can change the value as long as it is a String
// // someName = 29; // Type is String can not assigned to Number (ERROR)
// const upperName = someName.toUpperCase()
// console.log(upperName);

// // String
// let greeting: string = 'Hello World';
// greeting = greeting.toLocaleLowerCase()
// console.log(greeting.toLocaleUpperCase())

// // Number
// let Num: number = 200;
// Num = Num + 40;
// console.log(Num)

// // Boolean
// let isTrue: Boolean = true;
// isTrue = false;
// console.log(isTrue)

// let isAdult: boolean = Num >= 300; // Output: Flase
// // isAdult = !isAdult; // Output: True
// console.log(isAdult)

// -----------------------------------------------------------------

// 2 - Union Type 

let unionValue: number | string = 10;
unionValue = '10';

let status: 'Success ✅' | 'Error ❌' | 'Pending 🔃' = 'Pending 🔃';

status = 'Pending 🔃';
status = 'Error ❌';
status = 'Success ✅';
console.log(status)

// 2.1 - Arrays

const books = ['1984' ,'Tale Of The 2 Cities' ,'Alchemist','Can Not Hurt Me'];

let theBook: string | undefined; 

for (let book of books) { // 'of' for arrays[]
    if (book === 'Alchemist'){
        theBook = book;
        theBook = theBook.toLocaleUpperCase();
        break;
    }
}

// the (?) cause we declared a union type for theBook
// so it can be undefined so if it's undefined it returns undefined
console.log(theBook?.length);

// for loop ('in' for objects{})
const product = {title: 'toothbrush' , price: 50};
// for (const key in product){
//     console.log(`${key}: ${product[key]}`)
// }
// for( const key in product){
//     if(Object.hasOwn(product, key)){
//         console.log(`${key}: ${product[key]}`)
//     }
// }
for( const [key, value] of Object.entries(product)){
    console.log(`${key}: ${value}`)
}