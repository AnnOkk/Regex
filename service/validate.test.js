const { validateCardNumber, validateDateFormat, validateDateFormat2, validatePhoneNumber,validateDigit}=require('./validate');  // from where
const {describe,test,expect}=require('@jest/globals');


describe('validateCardNumber ',()=> {
    test('Should return true if card number is valid', () => {
        expect(validateCardNumber('1234 5678 9101')).toBeTruthy()
        expect(validateCardNumber('1234 5678 9101 1121')).toBeTruthy()
        expect(validateCardNumber('1234 5678')).toBeTruthy()



    })
    test('Should return false if card number is not valid', () => {
        expect(validateCardNumber('0')).toBeFalsy();
        expect(validateCardNumber('1234')).toBeFalsy();
        expect(validateCardNumber('12345 789456')).toBeFalsy();
        expect(validateCardNumber('POP6 7894')).toBeFalsy();

    })

});


describe('validateDateFormat ',()=> {
    test('Should return true if date format is valid', () => {
        expect(validateDateFormat('20.11.1993')).toBeTruthy()
        expect(validateDateFormat('20-11-1993')).toBeTruthy()

    })
    test('Should return false if date format is not valid', () => {
        expect(validateDateFormat('00.11.1993')).toBeFalsy()
        expect(validateDateFormat('20.00.1993')).toBeFalsy()
        expect(validateDateFormat('2000-01-01')).toBeFalsy()
        expect(validateDateFormat('01-2000-01')).toBeFalsy()
        expect(validateDateFormat('01.2000.01')).toBeFalsy()


    })

})

describe('validateDateFormat2 ',() => {
    test('Should return true if date format is valid', () => {
        expect(validateDateFormat2('1993.11.20')).toBeTruthy()
        expect(validateDateFormat2('1993-11-20')).toBeTruthy()


    })
    test('Should return false if date format is not valid', () => {
        expect(validateDateFormat2('1993.00.00')).toBeFalsy()
        expect(validateDateFormat2('1993.0.0')).toBeFalsy()
        expect(validateDateFormat2('20.11.1993')).toBeFalsy()
        expect(validateDateFormat2('1993-20-11')).toBeFalsy()
        expect(validateDateFormat2('1993.01.32')).toBeFalsy()
        expect(validateDateFormat2('1993.xx.31')).toBeFalsy()



    })



})

describe('validatePhone number ',() => {
    test('Should return true if telephone number format is valid', () => {
        expect(validatePhoneNumber('+99(99)9999-9999')).toBeTruthy()
        expect(validatePhoneNumber('+7(919)558-1848')).toBeTruthy()


    })
    test('Should return false if telephone number format is not valid', () => {
        expect(validatePhoneNumber('99(99)9999-9999')).toBeFalsy()
        expect(validatePhoneNumber('99(xx)9999-9999')).toBeFalsy()
        expect(validatePhoneNumber('999(99)9999-9999')).toBeFalsy()
        expect(validatePhoneNumber('0')).toBeFalsy()

    })

})

describe('validateDigit ',() => {
    test('Should return true if digit is valid', () => {
        expect(validateDigit('+255')).toBeTruthy()
        expect(validateDigit('255')).toBeTruthy()
        expect(validateDigit('000')).toBeTruthy()
        expect(validateDigit(' 255')).toBeTruthy()




    })
    test('Should return false if digit is not valid', () => {
        expect(validateDigit('-255')).toBeFalsy()
        expect(validateDigit('256')).toBeFalsy()




    })

})




