// Type Alias
type Employee = {
    id: number;
    name: string;
    department: string;
    gender: 'Male' | 'Female';
}

type Manager = {
    id: number;
    name: string;
    employees: {}[];
    gender: 'Male' | 'Female';
}

type Staff = Employee | Manager;

function printStaffDetails(
    staff: Staff
    ){
    const title = staff.gender === 'Male' ? 'Mr' : 'Mrs'
    if ('employees' in staff){
        console.log(
            `${title} ${staff.name} and Manages: ${staff.employees.length} Employees`
        )
    } else {
        console.log(
            `${title} ${staff.name} and Works In ${staff.department}`
        )
    }
}

const emp1: Employee = {
    id:1,
    name: 'David',
    department: 'HQ',
    gender: 'Male',
}
const emp2: Employee = {
    id:2,
    name: 'Yehiya',
    department: 'Networking',
    gender: 'Male',
}
const emp3: Employee = {
    id:3,
    name: 'Amr',
    department: 'Translations',
    gender: 'Male',
}
const emp4: Employee = {
    id:3,
    name: 'Lobina',
    department: 'CEO',
    gender: 'Female',
}
const manger1: Manager = {
    id: 1,
    name: 'Osama',
    employees: [emp1, emp2, emp3,emp4],
    gender: 'Male',
}
printStaffDetails(manger1)
printStaffDetails(emp4)