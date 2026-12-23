# Backend Projects

A curated collection of backend applications built with Node.js and Express. Each project explores a core backend concept in isolation — from real-time communication and file handling to authentication, data streaming, and multi-core scaling. Together they form a practical reference for building production-oriented server-side applications.

---

## Overview

This repository groups several self-contained Node.js projects. Every project lives in its own directory with an independent dependency set and can be run on its own. The collection is intended to demonstrate a working understanding of the Node.js runtime, the Express framework, and common backend patterns.

| Project | Description | Core Technologies |
|---------|-------------|-------------------|
| Chat-App | Real-time chat application using WebSocket-based bidirectional messaging. | Express, Socket.IO |
| Image-Upload | File and image upload service with server-side rendering. | Express, Multer, EJS |
| Node-cluster | Multi-core HTTP server that forks worker processes across available CPUs. | Express, Node Cluster, OS |
| Node-Streams | File streaming and compression using readable/writable streams. | Express, zlib, fs, Streams |
| Short-Url | URL shortener with authentication, access control, and click analytics. | Express, MongoDB, Mongoose, JWT |
| Youtube-Blog | Full-stack blogging platform with users, blogs, and comments. | Express, MongoDB, Mongoose, JWT, Multer, EJS |

---

## Project Structure

```
Backend Projects/
├── Chat-App/              Real-time messaging with Socket.IO
│   ├── public/            Static client assets
│   └── index.js           WebSocket and HTTP server
│
├── Image-Upload/          File upload handling with Multer
│   ├── views/             EJS templates
│   ├── uploads/           Stored upload files
│   └── index.js           Upload routes and storage config
│
├── Node-cluster/          Multi-core scaling with the cluster module
│   ├── app.js             Single-process baseline server
│   └── server.js          Clustered server across CPU cores
│
├── Node-Streams/          Stream processing and gzip compression
│   ├── input.txt          Sample source file
│   └── index.js           Streaming and compression routes
│
├── Short-Url/             URL shortener service
│   ├── controllers/       Request handlers
│   ├── middlewares/       Authentication middleware
│   ├── models/            Mongoose schemas (url, user)
│   ├── routes/            Route definitions
│   ├── service/           Token and auth helpers
│   ├── views/             EJS templates
│   ├── connect.js         Database connection
│   └── index.js           Application entry point
│
└── Youtube-Blog/          Blogging platform
    ├── middlewares/        Authentication middleware
    ├── models/             Mongoose schemas (blog, comment, user)
    ├── routes/             Route definitions
    ├── Service/            Token and auth helpers
    ├── views/              EJS templates and partials
    ├── public/             Static assets and uploads
    └── app.js              Application entry point
```

---

## Technology Stack

- Runtime: Node.js
- Framework: Express.js
- Database: MongoDB with Mongoose
- Real-time: Socket.IO
- Authentication: JSON Web Tokens (JWT), cookie-based sessions
- File Handling: Multer
- Templating: EJS
- Streaming and Compression: Node Streams, zlib

---

## Getting Started

Each project is independent. To run any of them, move into its directory, install dependencies, and start the server.

```bash
# Move into a project directory
cd Chat-App

# Install dependencies
npm install

# Start the development server
npm run dev
```

Projects that use MongoDB require a valid connection string, and those that read configuration from the environment expect a `.env` file in the project directory. Refer to the entry file of each project for the exact variables and port it uses.

---

## Project Details

### Chat-App
A real-time chat server built on Socket.IO. Clients connect over WebSockets and exchange messages that are broadcast to all participants in real time.

### Image-Upload
An Express service that accepts file and image uploads through multipart form data, stores them on disk with unique filenames, and renders an upload interface with EJS.

### Node-cluster
Demonstrates horizontal scaling on a single machine by forking one worker process per CPU core using the native cluster module, allowing the server to handle more concurrent load.

### Node-Streams
Shows efficient handling of large files using readable and writable streams, including on-the-fly gzip compression with zlib, avoiding loading entire files into memory.

### Short-Url
A URL shortener that generates compact links, redirects visitors to the original address, tracks visit history, and protects routes with JWT authentication and role-based access control.

### Youtube-Blog
A full-stack blogging platform supporting user registration and login, blog creation with cover images, and comments. It uses server-side rendering, JWT authentication, and MongoDB for persistence.

---

## Author

Vivek

Backend development with Node.js, Express, and MongoDB.
