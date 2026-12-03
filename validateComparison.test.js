const { expect } = require('chai');
const validateComparison = require('../app/validateComparison');

describe('compare numbers functions', () => {
    it('should return the larger of the two numbers', () => {
        const result = validateComparison.compareNumbers(5, 6);

        expect(result).to.equal(6);
    });

    it('should return 4 when comparing 4 and 3', () => {
        const result = validateComparison.compareNumbers(4, 3);

        expect(result).to.equal(4);
    });

    it('should return "the amounts are equal" when comparing 3 and 3', () => {
        const result = validateComparison.compareNumbers(3, 3);

        expect(result).to.equal('the amounts are equal');
    });

    it('should return an error when value 1 is "a"', () => {
        const result = validateComparison.compareNumbers('a', 5);

        expect(result).to.equal('please enter a number in value 1');
    });

    it('should return an error when value 2 is "a"', () => {
        const result = validateComparison.compareNumbers(5, 'a');

        expect(result).to.equal('please enter a number in value 2');
    });

    it('should return an error when value 1 is empty', () => {
        const result = validateComparison.compareNumbers('', 5);

        expect(result).to.equal('please enter a number in value 1');
    });

    it('should return an error when value 2 is empty', () => {
        const result = validateComparison.compareNumbers(5, '');

        expect(result).to.equal('please enter a number in value 2');
    });

    it('should return 5 when comparing -1 and 5', () => {
        const result = validateComparison.compareNumbers(-1, 5);

        expect(result).to.equal(5);
    });

    it('should return an error when value 1 is "3/4"', () => {
        const result = validateComparison.compareNumbers('3/4', 1);

        expect(result).to.equal('please enter a number in value 1');
    });

    it('should return an error when value 1 is "5b"', () => {
        const result = validateComparison.compareNumbers('5b', 3);

        expect(result).to.equal('please enter a number in value 1');
    });
});