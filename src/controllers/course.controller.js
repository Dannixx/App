const Course = require('../models/Course');

exports.createCourse = async (req, res) => {
    try {
        const course = await Course.create(req.body);

        res.status(201).json(course);

    } catch (error) {

        res.status(500).json(error);
    }
};

exports.getCourses = async (req, res) => {

    try {

        const courses = await Course.find();

        res.json(courses);

    } catch (error) {

        res.status(500).json(error);
    }
};

exports.getCourseById = async (req, res) => {

    try {

        const course = await Course.findById(req.params.id);

        res.json(course);

    } catch (error) {

        res.status(500).json(error);
    }
};

exports.updateCourse = async (req, res) => {

    try {

        const course = await Course.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.json(course);

    } catch (error) {

        res.status(500).json(error);
    }
};

exports.deleteCourse = async (req, res) => {

    try {

        await Course.findByIdAndDelete(req.params.id);

        res.json({
            message: 'Curso eliminado'
        });

    } catch (error) {

        res.status(500).json(error);
    }
};