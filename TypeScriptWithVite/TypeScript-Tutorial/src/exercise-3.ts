// Tuples
let tuble1: [string , number] = ['ahmed' , 12]


console.log(`${tuble1[0]} Has ${tuble1[1]} Balls`);

function getStudent(): [number , string , string] {
    return [1 , 'Adam' , 'Good']
}

let student1 = getStudent();
console.log(
    `Student: 
        ID: ${student1[0]}
        Name: ${student1[1]}
        Grade: ${student1[2]}
    `);
