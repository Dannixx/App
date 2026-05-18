const Lesson = require('../models/Lesson');

exports.createLesson = async (req, res) => {
    try {
        const lesson = await Lesson.create(req.body);
        res.status(201).json(lesson);
    } catch (error) {
        res.status(500).json(error);
    }
};

exports.getLessons = async (req, res) => {
    try {
        const lessons = await Lesson.find().populate('course');
        res.json(lessons);
    } catch (error) {
        res.status(500).json(error);
    }
};