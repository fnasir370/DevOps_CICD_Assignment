const http = require('http');
console.log("Created by Fatima Nasir");
console.log("This change is on the test branch");
const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Hello! My DevOps CI/CD project is working.');
});

server.listen(3000, () => {
    console.log('Server running at http://localhost:3000');
});
