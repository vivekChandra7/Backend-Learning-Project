
const express = require('express');

const cluster = require('node:cluster');
const os = require('os');
const numCPUs = os.cpus().length;
// console.log(`Number of CPUs: ${numCPUs}`);
//Agar work primary process hai to worker processes create karo
if (cluster.isPrimary) {
    console.log(`Primary ${process.pid} is running`);
    // Fork workers.
    for (let i = 0; i < numCPUs; i++) {
        cluster.fork();  // Create a worker process
    }
}
else {
    const app = express();  
    const port = 8000;
    app.get('/', (req, res) => {
        res.send({ Message: `Hello FROM EXPRESS SERVER ${process.pid}` });
    });
    app.listen(port, () => {
        console.log(`Example app listening at http://localhost:${port}`);
    });
}
  

