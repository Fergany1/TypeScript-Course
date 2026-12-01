interface Habit {
    readonly id: number;
    name: string;
    from: string;
    to: string;
    duration: string;
    printInfo(): void;
}

const Reading: Habit = {
    id: 1,
    name: 'Reading',
    from: '1:00 PM',
    to: '2:00 PM',
    duration: '60 minutes',
    printInfo() {
        return `${this.name} Will Start At ${this.from} and Ends At ${this.to}`
    }
}

console.log(Reading.printInfo())