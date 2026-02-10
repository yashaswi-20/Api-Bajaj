
// utils/math.js

const isPrime = (num) => {
    if (num <= 1) return false;
    if (num <= 3) return true;
    if (num % 2 === 0 || num % 3 === 0) return false;
    for (let i = 5; i * i <= num; i += 6) {
        if (num % i === 0 || num % (i + 2) === 0) return false;
    }
    return true;
};

const getGCD = (a, b) => {
    while (b) {
        let temp = b;
        b = a % b;
        a = temp;
    }
    return a;
};

const getLCM = (arr) => {
    if (!arr || arr.length === 0) return 0;
    if (arr.length === 1) return arr[0];

    let result = arr[0];
    for (let i = 1; i < arr.length; i++) {
        result = (result * arr[i]) / getGCD(result, arr[i]);
    }
    return result;
};

const getFibonacci = (n) => {
    if (typeof n !== 'number' || n < 0) return [];
    if (n === 0) return []; 

    const sequence = [0, 1];
    if (n === 1) return [0];
    if (n === 2) return [0, 1];

    while (sequence.length < n) {
        const next = sequence[sequence.length - 1] + sequence[sequence.length - 2];
        sequence.push(next);
    }
    return sequence;
};

module.exports = { isPrime, getGCD, getLCM, getFibonacci };
