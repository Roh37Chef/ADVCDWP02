const express = require('express');
const router = express.Router();
const studentController = require('../controllers/studentController');

router.get('/', studentController.getAllStudents);
router.get('/:id', studentController.getOneStudent);
router.post('/', studentController.addStudent);
router.delete('/:id', studentController.deleteStudent);

module.exports = router;