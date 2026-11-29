// Type Alias

// type Employee = {
//     id: number;
//     name: string;
//     department: string;
//     gender: 'Male' | 'Female';
// }

// type Manager = {
//     id: number;
//     name: string;
//     employees: Employee[];
//     gender: 'Male' | 'Female';
// }

// type Staff = Employee | Manager;

// function printStaffDetails(
//     staff: Staff
//     ){
//     const title = staff.gender === 'Male' ? 'Mr' : 'Mrs'
//     if ('employees' in staff){
//         console.log(
//             `${title} ${staff.name} and Manages: ${staff.employees.length} Employees`
//         )
//     } else {
//         console.log(
//             `${title} ${staff.name} and Works In ${staff.department}`
//         )
//     }
// }

// const emp1: Employee = {
//     id:1,
//     name: 'David',
//     department: 'HQ',
//     gender: 'Male',
// }
// const emp2: Employee = {
//     id:2,
//     name: 'Yehiya',
//     department: 'Networking',
//     gender: 'Male',
// }
// const emp3: Employee = {
//     id:3,
//     name: 'Amr',
//     department: 'Translations',
//     gender: 'Male',
// }
// const emp4: Employee = {
//     id:3,
//     name: 'Lobina',
//     department: 'CEO',
//     gender: 'Female',
// }
// const manger1: Manager = {
//     id: 1,
//     name: 'Osama',
//     employees: [emp1, emp2, emp3,emp4],
//     gender: 'Male',
// }
// printStaffDetails(manger1)
// printStaffDetails(emp4)

// Type Intersection
// type Book = {id: number; name: string; price: number};
// type DiscountedBook = Book & {discount: number}

// const book1: Book = {
//     id: 1,
//     name: 'The Pragmatic Programmer',
//     price: 240,
// }
// const book2: Book = {
//     id: 2,
//     name: 'Python Crash Course',
//     price: 200,
// }
// const book3: Book = {
//     id: 3,
//     name: 'Clean Code',
//     price: 220,
// }
// const book4: DiscountedBook = {
//     id: 4,
//     name: 'Introduction To Algorithm',
//     price: 400,
//     discount: 40,
// }

// Type Alias -> Computed Properties
const propName = 'Price';

type Prodcut = {
    [propName]: number
}

let shoes: Prodcut ={ [propName]: 200};
console.log(shoes)