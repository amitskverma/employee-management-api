const mongoose = require("mongoose");

// 1. Create Schema
const employeeSchema = new mongoose.Schema({
    name: { type : String, 
            required: true
          } , 
    email: { type : String, 
             required: true,
             unique: true,
             trim: true,
             lowercase: true
           } , 
    department:{ type : String, 
                 required: true
               } ,
    salary: { type : Number,
              required: true,
              min: 0
            }
});

// 2. Create Model
const Employee = mongoose.model("Employee", employeeSchema);

module.exports =Employee;