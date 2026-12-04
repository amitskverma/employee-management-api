const employeeService = require('../services/employee.service');
const mongoose = require('mongoose');

const createEmployee = async (req, res) => {

    try {
        const employee = await employeeService.createEmployee(req.body);
        res.status(201).json({
            success: true,
            message: 'Employee created successfully',
            data: req.body
        });
    }
   catch (error) {
    if (error.name === "ValidationError") {
        return res.status(400).json({
            success: false,
            message: error.message
        });
    }

    if (error.code === 11000) {
        return res.status(409).json({
            success: false,
            message: "Email already exists"
        });
    }

    return res.status(500).json({
        success: false,
        message: error.message
    });
}

};


const getAllEmployee = async (req, res) => {
    try {
        const employees = await employeeService.getAllEmployees();
        res.status(200).json({
            success: true,
            message: "Employees fetched successfully",
            data: employees
        });

    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


const getEmployeeByID = async (req, res) => {
    try {
        const id = req.params.id;

        // Validate ID before database query
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid employee ID"
            });
        }

        const employee = await employeeService.getEmployeeByID(id);
        if (!employee) {
            return res.status(404).json({
                success: false,
                message: "Employee not found"
            });
        } res.status(200).json({
            success: true,
            message: "Employee fetched successfully",
            data: employee
        });
    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

const updateById = async (req, res) => {
    try {
        const id = req.params.id;

        console.log(id);
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid employee ID"
            });
        }
        const employee = await employeeService.updateById(id, req.body);

        if (!employee) {
            return res.status(404).json({
                success: false,
                message: "Employee not found"
            });
        } res.status(200).json({
            success: true,
            message: "Employee fetched successfully",
            data: employee
        });
    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

const deleteById = async (req, res) => {
    try {
        const id = req.params.id;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid employee ID"
            });
        }
        console.log("Following ID is delete", id)
        // Call service to delete employee
        const employee = await employeeService.deleteById(id);

        if (!employee) {
            return res.status(404).json({
                success: false,
                message: "Employee not found"
            });
        } res.status(200).json({
            success: true,
            message: "Employee fetched successfully deleted ",
            data: employee.name
        });
    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
}



module.exports = {
    createEmployee,
    getAllEmployee,
    getEmployeeByID,
    updateById,
    deleteById
};