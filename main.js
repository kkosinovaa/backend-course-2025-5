const { Command } = require('commander');
const fs = require('fs');
const http = require('http');
const url = require('url');

const program = new Command();

program
    .requiredOption('-h, --host <host>', 'адреса сервера')
    .requiredOption('-p, --port <port>', 'порт сервера')
    .requiredOption('-c, --cache <cache>', 'шлях до директорії, яка містить кешовані дані');
program.parse(process.argv);

const options = program.opts();

if (!fs.existsSync(options.cache)) {
    fs.mkdirSync(options.cache);
    console.log(`Директорію ${options.cache} було успішно створено.`);
}

const server = http.createServer((req, res) => {
    // Тут буде логіка обробки запитів у наступних частинах
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Server is running.');
});
server.listen(options.port, options.host, () => {
    console.log(`Server started at http://${options.host}:${options.port}`);
});
