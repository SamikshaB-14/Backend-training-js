function validatePassword(password) {
    //At least 8 characters
    const minLen = 8;
    if (password.length < minLen) {
        return "Password must be at least 8 characters long.";
    }

    // It should mixture of both uppercase and lowercase letters
    const upperCase = /[A-Z]/.test(password);
    const lowerCase = /[a-z]/.test(password);
    if (!(upperCase && lowerCase)) {
        return "Password must contain both uppercase and lowercase letters.";
    }

    //It should of letters and numbers
    const num = /[0-9]/.test(password);
    if (!num) {
        return "Password must contain at least one number.";
    }

    // If inclusion of at least one special character
    const sChar = /[!@#?]/.test(password);
    if (!sChar) {
        return "Password must contain at least one special character (! @ # ?).";
    }

    //It should not include < or > 
    const ifGreLess = /[<>]/.test(password);
    if(ifGreLess) {
        return "Password should not contain < or > symbol";
    }

    // If all rules are passed
    return "Password is valid!";
}

// Test examples
console.log(validatePassword("Test1234!")); // Password is valid!
console.log(validatePassword("Test123"));   // Password must be at least 8 characters long.
console.log(validatePassword("test1234!")); // Password must contain both uppercase and lowercase letters.
console.log(validatePassword("TEST1234!")); // Password must contain both uppercase and lowercase letters.
console.log(validatePassword("Test@1234")); // Password is valid!
