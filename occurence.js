function findOccurrences(str) {
    const charCount = {};

    // Loop through the string to count occurrences of each character
    for (let i = 0; i < str.length; i++) {
        const char = str[i];
        charCount[char] = (charCount[char] || 0) + 1;
    }

    // Format the output
    let result = '';
    for (let char in charCount) {
        result += `${char} - ${charCount[char]}\n`;
    }

    return result.trim();  // Trim to remove the last extra newline
}

// Test case
let input = 'aabbaaaccbb';
console.log(findOccurrences(input));
