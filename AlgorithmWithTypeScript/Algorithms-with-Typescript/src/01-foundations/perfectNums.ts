export function isPerfect(num: number): boolean {
    if(num <= 1){
        return false
    }

    let sum = 1;
    const limit = Math.floor(Math.sqrt(num));

    for(let i = 2; i <= limit ; i++){
        if(num % i === 0){
            sum += i;
            const partner = num/i;

            if(partner !== i){
                sum += partner
            }
        }
    }
    return sum === num
}

export function perfectNums(max: number):number[] {
    const perfectN: number[] = []
    for(let current = 2 ; current <= max ; current++){
        if(isPerfect(current)){
            perfectN.push(current)
        }
    }
    return perfectN
}

console.log(perfectNums(10000));
