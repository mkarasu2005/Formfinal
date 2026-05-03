const express = require('express');
const router = express.Router();
const Employee = require('../models/employee');

router.post('/add', async (req, res) => {
    try {
        const emp = new Employee(req.body);
        await emp.save();
        res.status(201).json({ message: 'Employee added successfully' });
    } catch (err) {
        res.status(500).json(err);
    }
});

router.get('/all', async (req, res) => {
    try {
        const employees = await Employee.find();
        res.json(employees);
    } catch (err) {
        res.status(500).json(err);
    }
});

module.exports = router;
