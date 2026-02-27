const express = require('express');
const fs = require('fs');
const statusMonitor = require('express-status-monitor');
const zlib = require('zlib');
const app = express();
const port = 8000;

app.use(statusMonitor());



//zip input.txt file to input.txt.gz
// 🔥 Route to zip file
app.get('/zip', (req, res) => {

    const readStream = fs.createReadStream('./input.txt');
    const writeStream = fs.createWriteStream('./input.txt.gz');

    readStream
        .pipe(zlib.createGzip())
        .pipe(writeStream)
        .on('finish', () => {
            res.send("File successfully zipped ✅");
        })
        .on('error', (err) => {
            console.error(err);
            res.status(500).send("Error while zipping");
        });
});

app.get('/', (req, res) => {

    const readStream = fs.createReadStream('./input.txt', 'utf-8');

    readStream.on('data', (chunk) => {
        res.write(chunk);
    });

    readStream.on('end', () => {
        res.end();
    });

    readStream.on('error', (err) => {
        console.error(err);
        res.status(500).send("File not found");
    });

});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
}); 