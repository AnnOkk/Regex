const validateCardNumber = text =>{
   // const pattern=/^[1-9]{4}(\s\d{4}){3}$/; only 16
    const pattern = /^\d{4}(\s\d{4}){1,3}$/

    return pattern.test(text);
}

const validateDateFormat = text =>{
    const pattern=/^(0[1-9]|[12][0-9]|3[01])[.-](0[1-9]|1[0-2])[.-]\d{4}$/;
    return pattern.test(text);
}

const validateDateFormat2 = text =>{
    const pattern=/^\d{4}[.-](0[1-9]|1[0-2])[.-](0[1-9]|[12][0-9]|3[01])$/;

    return pattern.test(text);
}

const validatePhoneNumber = text =>{
    const pattern = /^\+\d+\(\d{2,}\)\d{3,}-\d{4}$/
    return pattern.test(text);
}

const validateDigit = text =>{
    const pattern = /^ ?\+?([0-1][0-9][0-9]|2[0-5][0-5])$/     // /^\+?(25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9]?[0-9])$/


    return pattern.test(text);
}


module.exports= {validateCardNumber,validateDateFormat,validateDateFormat2,validatePhoneNumber,validateDigit};