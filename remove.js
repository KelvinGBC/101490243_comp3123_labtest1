// Q3: remove.js
const fs = require("fs");
const path = require("path");
const logsDir = path.join(__dirname, "Logs");

// Remove logs if exists
if (fs.existsSync(logsDir)) {
    fs.readdirSync(logsDir).forEach(file => {
        console.log(`Deleted: ${file}`);
        fs.unlinkSync(path.join(logsDir, file));
    });

    fs.rmdirSync(logsDir);
    console.log("Logs removed");
} else {
    console.log("Does not exist.");
}
