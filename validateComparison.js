function compareNumbers(value1, value2) {
    if (isNaN(value1) || String(value1).trim() === "") {
        return "please enter a number in value 1";
    }
    if (isNaN(value2) || String(value2).trim() === "") {
        return "please enter a number in value 2";
    }

    const val1 = Number(value1);
    const val2 = Number(value2);

    if (val1 > val2) {
        return val1;
    } else if (val1 < val2) {
        return val2;
    } else {
        return "the amounts are equal"
    }
}

module.exports = { compareNumbers };