const Employee = require("../models/employee");

const createEmployee = async (employeeData) => {
    const employee = await Employee.create(employeeData);
    return employee;
};

// Get all employees
const getAllEmployees = async () => {
    const employees = await Employee.find();
    return employees;
};

const getEmployeeByID = async (id) =>{
  console.log(id)
  const employees = await Employee.findById(id)
  return employees;
}

const updateById = async (id,employeeData) =>{
  console.log(id)
  const employees = await Employee.findByIdAndUpdate(id,employeeData,{
    
            new: true,
            runValidators: true
        
  })
  return employees;
}

const deleteById = async (id) =>{
   const employees = await Employee.findByIdAndDelete(id)
   return employees;
}


module.exports = {
    createEmployee,
    getAllEmployees,
    getEmployeeByID,
    updateById,
    deleteById
};