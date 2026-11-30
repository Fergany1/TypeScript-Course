interface Book {
    readonly id: number;
    title: string;
    price: number;
    author: string;
    genre?: string;
}

const cleanCode: Book = {
    id: 123,
    title: 'Clean Code',
    price: 199,
    author: 'David',
    genre: 'Programming'
}

cleanCode.price = 210;
console.log(cleanCode.price)