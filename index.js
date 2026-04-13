const express = require('express');
const mongoose = require('mongoose');
const app = express();

app.use(express.json());

// mongoDB connection code
mongoose.connect('mongodb://localhost:27017/tasksDB')
    .then(()=>console.log('mongoDB connected successfully'))
    .catch(err=>console.log(err))


const logger = require('./middleware/logger');
app.use(logger);

const taskRoutes = require('./routes/taskRoutes');
app.use('/api/task',taskRoutes);

// erroe handling
 app.use((err, req, res, next) =>{
    res.status(500).json({
        message : err.message
    });
 });

app.listen(3000, ()=>{
    console.log('server is running at http://localhost:3000');
});

