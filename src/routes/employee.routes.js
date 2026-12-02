const express = require('express')
const router = express.Router();
const employeeController = require('../controllers/employee.controller');

// router.post('/',(req,res)=>{
//     res.status(201).json({
//         success: true,
//         message: 'Émploy route Works' 
//     });
// });
router.post('/', employeeController.createEmployee);

module.exports = router;
