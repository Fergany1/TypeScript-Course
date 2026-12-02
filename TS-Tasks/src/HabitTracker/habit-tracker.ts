const Habits: Object[] = [];

interface Habit {
    readonly id: number;
    name: string;
    from:  Date;
    duration: number;
    printInfo(): string;
}

const Reading: Habit = {
    id: 1,
    name: 'Reading',
    from: new Date(),
    duration: 60,
    printInfo() {
        const min = this.duration * 60 * 1000;
        const end = new Date(this.from.getTime() + min).toLocaleTimeString()
        return `${this.name} Starts ${this.from.toLocaleTimeString()} 
        and Ends At ${end}`
    }
}

console.log(Reading.printInfo())