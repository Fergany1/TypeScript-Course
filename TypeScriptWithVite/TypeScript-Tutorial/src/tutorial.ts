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

// let unionValue: number | string = 10;
// unionValue = '10';

// let status: 'Success ✅' | 'Error ❌' | 'Pending 🔃' = 'Pending 🔃';

// status = 'Pending 🔃';
// status = 'Error ❌';
// status = 'Success ✅';
// console.log(status)

// // 2.1 - Arrays

// const books = ['1984' ,'Tale Of The 2 Cities' ,'Alchemist','Can Not Hurt Me'];

// let theBook: string | undefined; 

// for (let book of books) { // 'of' for arrays[]
//     if (book === 'Alchemist'){
//         theBook = book;
//         theBook = theBook.toLocaleUpperCase();
//         break;
//     }
// }

// the (?) cause we declared a union type for theBook
// so it can be undefined so if it's undefined it returns undefined
// console.log(theBook?.length);

// for loop ('in' for objects{})
// const product = {title: 'toothbrush' , price: 50};
// for (const key in product){
//     console.log(`${key}: ${product[key]}`)
// }
// for( const key in product){
//     if(Object.hasOwn(product, key)){
//         console.log(`${key}: ${product[key]}`)
//     }
// }
// for( const [key, value] of Object.entries(product)){
//     console.log(`${key}: ${value}`)
// }
// // --------------------------------------------

// let product1 = {title:'Laptop' , price:100};
// let product2 = {title:'TV' , price:400};
// let product3 = {title:'Cup' };

// let products: {readonly title:string ; price?: number}[] = [product1, product2 , product3]

// console.log(products)

// FUnctions

// function discount(price: number): number{
//     return price * 0.9;
// }

// let finalPrice = discount(100);
// console.log(finalPrice)

// let arrayOfName: string[] = ['Ahmed' , 'Amr', 'Omar' , "Zaki"];

// function isName(name: string): boolean{
//     return  arrayOfName.includes(name)
// }

// let checkedName: string = 'Daivd';

// if (isName(checkedName)){
//     console.log(`${checkedName}: Is In The List`)
// } else {
//     console.log(`${checkedName}: Is Not On The List`)
// }

// function calculatePrice(price: number, discount?: number){
//     return price - (discount || 0);
// }

// let priceAfterDiscount = calculatePrice(100 ,20);
// console.log(`The Price After Discount: ${priceAfterDiscount}`) // OutPut: 80

// function calculateScore(
//     initialScore: number,
//     penaltyPoints: number = 0
// ): number {
//     return initialScore - penaltyPoints;
// }

// let scorePenalty = calculateScore(100,20);
// let scorewithoutPenalty = calculateScore(100);
// console.log(`The Score After Penalty: ${scorePenalty}`) // OutPut: 80
// console.log(`The Score Without Penalty: ${scorewithoutPenalty}`) // OutPut: 100

// function sum(message:string , ...numbers:number[]): string{
//     const doubled = numbers.map((num) => num * 2);
//     console.log(doubled);

//     let total = numbers.reduce((accum , current) => {
//         return accum + current;
//     } , 0)

//     return `${message} ${total}`
// }

// let result = sum('The Total Is ..' , 1,2,3,4,5)
// console.log(result)
// -------------------------------------------------
// function processInput(input: string | number){
//     if (typeof input === "number"){
//         // const multiple = input * 2;
//         // console.log(multiple)
//         console.log(input * 2)
//     } else {
//         // const stringInput = input.toLocaleUpperCase();
//         // console.log(stringInput)
//         console.log(input.toLocaleUpperCase())
//     } 
// }

// processInput("amr");
// processInput(12);
// --------------------------------------------------
/**Function - Objects as Function Parameters */
// function createEmployee({ id }: { id: number }):{
//     id: number;
//     isActive: boolean;
// } {
//     return { id, isActive: id % 2 === 0}
// }

// const first = createEmployee({ id: 1});
// const second = createEmployee({ id: 2});

// console.log(first , second);

// function createStudent( student: {id: number , name: string}) {
//     console.log(
//         `Welcome! ${student.name.toLocaleUpperCase()}`
//     );
// }

// const newStudent ={
//     id: 1,
//     name: 'Ahmed',
//     age: 22
// };
// createStudent(newStudent)
// ---------------------------------------------------------
// function processData(
    //     input: string | number ,
//     config: {reverse: boolean} = {reverse: true}
// ): string | number{
    //     if( typeof input === "number"){
//         return input * input
//     } else {
//         return config.reverse
//             ? input.toUpperCase().split('').reverse().join('')
//             : input.toUpperCase()
//     }
// }
// console.log(processData(10));
// console.log(processData("Hellow Adam"));
// ---------------------------------------------------------
/**Type Alias */

type User = {
    id: number;
    name: string;
    age: number
}

const adam: User = {
    id: 1,
    name: 'Adam',
    age: 29
}
const amr: User = {
    id: 2,
    name: 'Amr',
    age: 20
}
const khaled: User = {
    id: 3,
    name: 'Khaled',
    age: 30
}

function creatUser(user : User): User {
    console.log(`Welcome! ${user.name}`)
    return user;
}

creatUser(adam);
creatUser(amr);
creatUser(khaled);

// type Theme = 'Light' | 'Dark'

// let theme: Theme;
// theme = 'Light'
// theme = 'Dark'

// function setTheme(t: Theme): Theme{
//     return theme = t;
// }

// setTheme('Dark')