const createEmployee = async (employeeData) => {
  if (!employeeData.name?.trim()) {
    throw new Error('Employee name is required');
  }

  if (!employeeData.email?.trim()) {
    throw new Error('Employee email is required');
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(employeeData.email.trim())) {
    throw new Error('Please provide a valid email address');
  }

  if (!employeeData.department?.trim()) {
    throw new Error('Employee department is required');
  }

  const employee = {
    name: employeeData.name.trim(),
    email: employeeData.email.trim().toLowerCase(),
    department: employeeData.department.trim()
  };


  return employee;
};

module.exports = { createEmployee };