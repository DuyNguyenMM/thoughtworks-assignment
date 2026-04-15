const randomNumberByLength = (length: number): number => {
    return Math.floor(Math.random() * 10 ** length);
}

const randomAlphabetCharacterByLength = (length: number): string => {
    const chars = 'abcdefghijklmnopqrstuvwxyz';
    let result = '';
    for (let i = 0; i < length; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
}

const findNumberInString = (string: string): number => {
    return Number(string.match(/\d+/g)?.join('')) || 0;
}

// Example: 79 -> 7 + 9 = 16
const sumDigits = (num: number): number => {
    const str = String(Math.abs(Math.trunc(num)));
    let total = 0;
    for (let i = 0; i < str.length; i++) {
        const digit = Number(str[i]);
        total = total + digit;
    }
    return total;
};

// promo code format: xx9-xxx-999 (suffix matches generatePromoCode rules)
const buildPromoCodeFromParts = (
    firstPart: string,
    secondPart: string,
    thirdPart: number,
): string => {
    const lastNumber =
        findNumberInString(firstPart) + findNumberInString(secondPart) + sumDigits(thirdPart);
    if (lastNumber > 10) {
        return firstPart + '-' + secondPart + '-' + thirdPart + (lastNumber % 10).toString();
    }
    return firstPart + '-' + secondPart + '-' + thirdPart + lastNumber.toString();
};

const generatePromoCode = (): string => {
    let firstPart = (randomAlphabetCharacterByLength(2) + randomNumberByLength(1).toString()).toUpperCase();
    let secondPart = randomAlphabetCharacterByLength(3).toUpperCase();
    let thirdPart = randomNumberByLength(2);
    return buildPromoCodeFromParts(firstPart, secondPart, thirdPart);

}

const generateInvalidPromoCode = (): string => {
    let firstPart = (randomAlphabetCharacterByLength(2) + randomNumberByLength(1).toString()).toUpperCase();
    let secondPart = randomAlphabetCharacterByLength(3).toUpperCase();
    let thirdPart = randomNumberByLength(2);
    const lastNumber = findNumberInString(firstPart) + findNumberInString(secondPart) + sumDigits(thirdPart);
    return firstPart + '-' + secondPart + '-' + thirdPart + (lastNumber + 1).toString();
}

const getDiscountFromPromoCode = (promoCode: string): string => {
    const firstPart = promoCode.split('-')[0];
    return findNumberInString(firstPart).toString();
}


export {
    generatePromoCode,
    getDiscountFromPromoCode,
    generateInvalidPromoCode,
};