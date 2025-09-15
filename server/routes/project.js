const express = require('express');
const router = express.Router();
const Project = require('../models/Project');

// Create project
router.post('/', async (req, res) => {
  const { title, desc, link } = req.body;
  const newProject = new Project({ title, desc, link });
  await newProject.save();
  res.json({ message: 'Project saved' });
});

// Get all projects
router.get('/', async (req, res) => {
  const projects = await Project.find();
  res.json(projects);
});

module.exports = router;
