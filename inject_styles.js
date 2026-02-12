const fs = require('fs');
const path = require('path');

const directoryPath = '/home/akram/Downloads/mockup';
// We will look for <script src="tailwind-config.js"></script> and insert the link AFTER it.
const searchTag = '<script src="tailwind-config.js"></script>';
const linkTag = '\n    <link rel="stylesheet" href="styles.css">';

fs.readdir(directoryPath, (err, files) => {
    if (err) {
        return console.log('Unable to scan directory: ' + err);
    }

    files.forEach((file) => {
        if (path.extname(file) === '.html') {
            const filePath = path.join(directoryPath, file);
            fs.readFile(filePath, 'utf8', (err, data) => {
                if (err) {
                    return console.log(err);
                }

                if (data.includes('href="styles.css"')) {
                    console.log(`Skipped (already linked): ${file}`);
                    return;
                }

                if (data.includes(searchTag)) {
                    const result = data.replace(searchTag, searchTag + linkTag);
                    fs.writeFile(filePath, result, 'utf8', (err) => {
                        if (err) return console.log(err);
                        console.log(`Updated: ${file}`);
                    });
                } else {
                    console.log(`Skipped (anchor not found): ${file}`);
                }
            });
        }
    });
});
