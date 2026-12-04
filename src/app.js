const express = require('express')

const app = express();
const emp = require('./routes/employee.routes')

//middile ware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const requestLogger = (req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
};

const checkRequest = (req, res, next) => {
    console.log('Request checking middleware');
    next();
};
const errorHandler = (err, req, res, next) => {
    console.log(err.message);

    res.status(500).json({
        success: false,
        message: "Internal Server Error"
    });
};
app.use(requestLogger);
app.use(checkRequest);

app.use('/emp', emp)

app.get('/api/body', (req, res) => {
    console.log(req.body)
    res.status(200).json({
        success: true,
        message: 'Employee Management API is running'

    });
});
app.get('/test-error', async (req, res) => {
    throw new Error("Something went wrong");
});

app.get('/api/employees', (req, res) => {
    console.log(req.query.deparment)
    console.log(req.query.city)
    return 0;
})


// Error-handling middleware 
app.use(errorHandler);

module.exports = app;
