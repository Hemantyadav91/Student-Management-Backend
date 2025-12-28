const Student = require('../models/Student');
const User = require('../models/User');

// Get all students (Admin only)
exports.getAllStudents = async (req, res) => {
  try {
    const students = await Student.find().populate('userId', 'name email');
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Create student (Admin only)
exports.createStudent = async (req, res) => {
  try {
    const { name, age, city, email, password } = req.body;

    // Create user account first
    const hashedPassword = await require('bcryptjs').hash(password, 10);
    
    const user = new User({
      name,
      email,
      password: hashedPassword,
      role: 'student'
    });
    
    await user.save();

    // Create student profile
    const student = new Student({
      name,
      age,
      city,
      userId: user._id
    });

    await student.save();

    res.status(201).json({ 
      message: 'Student created successfully',
      student 
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Update student (Admin only)
exports.updateStudent = async (req, res) => {
  try {
    const { name, age, city } = req.body;
    
    const student = await Student.findByIdAndUpdate(
      req.params.id,
      { name, age, city },
      { new: true, runValidators: true }
    );

    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    res.json({ message: 'Student updated successfully', student });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Delete student (Admin only)
exports.deleteStudent = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    // Delete user account too
    await User.findByIdAndDelete(student.userId);
    await Student.findByIdAndDelete(req.params.id);

    res.json({ message: 'Student deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};