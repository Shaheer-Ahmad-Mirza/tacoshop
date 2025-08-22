const http = require('http');
const fs = require('fs');
const querystring = require('querystring');

const dataFile = 'data.json';

const server = http.createServer((req, res) => {
    if (req.method === 'POST') {
        let body = '';

        req.on('data', chunk => {
            body += chunk.toString();
        });

        req.on('end', () => {
            const formData = querystring.parse(body);

            // Read existing data
            let allData = [];
            try {
                const data = fs.readFileSync(dataFile, 'utf8');
                allData = JSON.parse(data);
            } catch (err) {
                allData = [];
            }

            // Append new data
            allData.push(formData);

            // Save back to JSON
            fs.writeFileSync(dataFile, JSON.stringify(allData, null, 4));

            // Send response
            res.writeHead(200, {'Content-Type': 'text/html'});
            res.end('Your Message has been Sent Successfully!');
        });
    } else {
        // For GET requests, just serve an HTML form (optional)
        res.writeHead(200, {'Content-Type': 'text/html'});
        res.end('<form method="POST"><input name="name"><input name="email"><textarea name="message"></textarea><button type="submit">Send</button></form>');
    }
});

server.listen(8000, () => {
    console.log('Server running at http://localhost:8000');
});
