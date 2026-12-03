// interface Book {
//     readonly id: number;
//     title: string;
//     price: number;
//     author: string;
//     genre?: string;
//     // methods
//     printPrice(): void;
//     printInfo(message: string): string;
// }

// const cleanCode: Book = {
//     id: 123,
//     title: 'Clean Code',
//     price: 199,
//     author: 'David',
//     genre: 'Programming',
//     printPrice(){
//         console.log(this.price)
//     },
//     printInfo(message){
//         return(
//             `${this.title} Written By ${this.author} , Note ${message}`
//         )
//     }
// }

// cleanCode.printPrice();
// const result = cleanCode.printInfo('Is A Good Programming Book');
// console.log(result)

// Challenge

// interface Computer {
//     readonly id: number;
//     brand: string;
//     ram: number;
//     storage?: number;
//     upgradeRam(number: number): number;
// }

// const Laptop: Computer = {
//     id: 1,
//     brand: "Laptop",
//     ram: 16,
//     storage: 500,
//     upgradeRam(amount: number) {
//         this.ram += amount;
//         return this.ram
//     },
// }

// interface Ipad extends Computer {
//     ipadId: number;
// }

// const ipad: Ipad = {
//     id: 1,
//     ipadId: 1,
//     brand: "Ipad",
//     ram: 8,
//     storage: 256,
//     upgradeRam( num: number) {
//         this.ram += num;
//         return this.ram
//     }
// }

// console.log(Laptop.upgradeRam(4));
// console.log(ipad.upgradeRam(4+4));

// Challenge-2

// 1- Declaring Interfaces
interface Person {
    name: string;
}

interface DogOwner extends Person {
    dogName: string;
}

interface Manager extends Person {
    managePeople(): void;
    deleteTasks(): void;
}

// 3-Declaring Instances To inherit/extends from the interfaces 
const employee: Person | DogOwner | Manager = getEmployee()
console.log(employee);

// 2-Decaliring Functions
function getEmployee(): Person | DogOwner | Manager{
    const random = Math.random();
    if( random < 0.33){
        return {
            name: 'David'
        }
    } else if (random < 0.66) {
        return{
            name: 'Ahmed',
            dogName: 'Thunder'
        }
    } else {
        return{
            name: 'Bob',
            managePeople: () => console.log("Managing People ..."),
            deleteTasks: () => console.log("Deleting Tasks ..."),   
        }
    }

}

// Challeng-3

function isManager(obj:Person | Manager | DogOwner): obj is DogOwner {
    return 'managePeople' in obj
}

if(isManager(employee)) {
    employee.dogName;
}