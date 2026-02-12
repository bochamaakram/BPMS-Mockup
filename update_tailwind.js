const fs = require('fs');
const path = require('path');

const directoryPath = '/home/akram/Downloads/mockup';
const configScriptTag = '<script src="tailwind-config.js"></script>';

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

                // Regex to match the specific inline tailwind config script
                // We match <script> followed by anything containing tailwind.config and ending with </script>
                // We use [\s\S]*? to match across multiple lines non-greedily
                const regex = /<script>[\s\S]*?tailwind\.config[\s\S]*?<\/script>/g;

                if (regex.test(data)) {
                    const result = data.replace(regex, configScriptTag);
                    fs.writeFile(filePath, result, 'utf8', (err) => {
                        if (err) return console.log(err);
                        console.log(`Updated: ${file}`);
                    });
                } else {
                    console.log(`Skipped (no inline config): ${file}`);
                }
            });
        }
    });
});
