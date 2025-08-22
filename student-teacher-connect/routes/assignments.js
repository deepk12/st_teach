const express = require('express');
const router = express.Router();
const Assignment = require('../models/assignment');

// GET all assignments
router.get('/', async (req, res) => {
  try {
    const assignments = await Assignment.find();
    res.json(assignments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST a new assignment
router.post('/', async (req, res) => {
  const assignment = new Assignment({
    title: req.body.title,
    description: req.body.description,
    deadline: req.body.deadline,
    subject: req.body.subject
  });

  try {
    const newAssignment = await assignment.save();
    res.status(201).json(newAssignment);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;