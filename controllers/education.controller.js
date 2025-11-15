const Education = require('../models/education.model');

exports.createEducation = async (req, res) => {
  try {
    const { school, program, credential, date } = req.body;
    const newEducation = new Education({ school, program, credential, date });
    await newEducation.save();
    res.json(newEducation);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.getEducations = async (req, res) => {
  try {
    const educations = await Education.find();
    res.json(educations);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getEducationById = async (req, res) => {
  try {
    const education = await Education.findById(req.params.id);
    if (!education) return res.status(404).json({ message: 'Education not found' });
    res.json(education);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateEducation = async (req, res) => {
  try {
    const updatedEducation = await Education.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updatedEducation) return res.status(404).json({ message: 'Education not found' });
    res.json(updatedEducation);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.deleteEducation = async (req, res) => {
  try {
    const deletedEducation = await Education.findByIdAndDelete(req.params.id);
    if (!deletedEducation) return res.status(404).json({ message: 'Education not found' });
    res.json({ message: 'Education deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};