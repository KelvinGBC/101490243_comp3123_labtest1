// Q1_lowerCaseWords.js
function lowerCaseWords(mixedArray) {
    return new Promise((resolve, reject) => {
        if (!Array.isArray(mixedArray)) {
            reject("not an array");
        }

        const filtered = mixedArray.filter(item => typeof item === "string")
                                   .map(word => word.toLowerCase());

        if (filtered.length > 0) {
            resolve(filtered);
        } else {
            reject("No string elements found");
        }
    });
}

// Example usage
const mixedArray = ["Fireball", 20, true, "Lightning", "Water", 40];
lowerCaseWords(mixedArray)
    .then(result => console.log(result))
    .catch(error => console.error(error));
