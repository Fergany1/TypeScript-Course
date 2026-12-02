interface Habit {
    readonly id: number;
    name: string;
    from:  Date;
    to: Date;
    duration: number;
    printInfo(): void;
}

const Reading: Habit = {
    id: 1,
    name: 'Reading',
    from: new Date(),
    to: new Date(),
    duration: 60,
    printInfo() {
        return `${this.name} Will Start At ${this.from.toLocaleTimeString()}
        and Ends At ${this.to.toLocaleTimeString()}`
    }
}

console.log(Reading.printInfo())