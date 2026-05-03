const mongoose = require('mongoose');

const employeeSchema = new mongoose.Schema({
    empId: { type: String, required: true },
    name: { type: String, required: true },
    email: { type: String, required: true },
    dept: { type: String, required: true },
    role: { type: String, required: true },
    salary: { type: Number, required: true }
});

module.exports = mongoose.model('Employee', employeeSchema);
