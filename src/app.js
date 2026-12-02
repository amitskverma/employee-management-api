const express = require ('express')

const app = express();
const emp = require('./routes/employee.routes')

//middile ware
app.use(express.json());

const requestLogger = (req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
};
const checkRequest = (req, res, next) => {
    console.log('Request checking middleware');
    next();
};

app.use(requestLogger);
app.use(checkRequest)

app.use('/emp', emp)

app.get('/api/body',(req,res)=>
{
    console.log(req.body)
    res.status(200).json({
    success: true,
    message: 'Employee Management API is running'

    });
});

app.get('/api/employees',(req,res)=>{
    console.log(req.query.deparment)
    console.log(req.query.city)
    return 0;
})

module.exports = app;
