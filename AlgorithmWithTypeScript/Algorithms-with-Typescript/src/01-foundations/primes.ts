function isPrime(number: number): boolean{
    for(let i = 0 ; i < number ; i++){
        if(number % i === 0){
            return false
        }
    }
    return true
}

export function primeNums(number: number): number[]{
    const primes: number[] = [];
    for(let current = 0 ; current < number ; current++){
        if(isPrime(number)){
            primes.push(number)
        }
    }
    return primes
}

console.log(primeNums(2));
