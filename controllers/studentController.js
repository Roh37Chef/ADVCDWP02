const fs = require('fs');
const path = require('path');
const Student = require('../models/student');

const dataPath = path.join(__dirname, '../data/studentData.json');

const readData = () => {
    try {
        const data = fs.readFileSync(dataPath, 'utf8');
        return JSON.parse(data || '[]');
    } catch (err) {
        return [];
    }
};

const writeData = (data) => {
    fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));
};

const getAllStudents = (req, res) => {
    res.json(readData());
};

const getOneStudent = (req, res) => {
    const students = readData();
    const student = students.find(s => s.id === req.params.id);
    student ? res.json(student) : res.status(404).json({ message: "Student not found" });
};

const addStudent = (req, res) => {
    const students = readData();
    const { id, name, age, major } = req.body;
    const newStudent = new Student(id, name, age, major);
    students.push(newStudent);
    writeData(students);
    res.status(201).json(newStudent);
};

const deleteStudent = (req, res) => {
    let students = readData();
    const filtered = students.filter(s => s.id !== req.params.id);
    if (students.length !== filtered.length) {
        writeData(filtered);
        res.json({ message: "Student deleted" });
    } else {
        res.status(404).json({ message: "Student not found" });
    }
};

module.exports = { getAllStudents, getOneStudent, addStudent, deleteStudent };