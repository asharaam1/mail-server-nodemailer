const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;
const sendMail = require('./controllers/sendMail');

app.get('/', (req, res) => {
  res.send('Hello, World!');
});

app.get("/mail",sendMail);


const start = async () => {
    try {
        app.listen(PORT, () => {
            console.log(`Server is running on port 3000 ${PORT}`);
        });
    } catch (error) {
        console.error('Error starting the server:', error);
    }
};

start();
