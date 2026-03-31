const Person = require('./person');

class Student extends Person {
    constructor(id, name, age, major) {
        super(name, age);
        this.id = id;
        this.major = major;
    }
}

module.exports = Student;