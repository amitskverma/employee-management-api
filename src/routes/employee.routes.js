const express = require('express')
const router = express.Router();
const employeeController = require('../controllers/employee.controller');

router.post('/', employeeController.createEmployee);
router.get('/',employeeController.getAllEmployee);
router.get("/:id", employeeController.getEmployeeByID);
router.put('/:id', employeeController.updateById);
router.delete('/:id',employeeController.deleteById);

module.exports = router;
