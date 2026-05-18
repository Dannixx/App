const Progress = require('../models/Progress');

exports.saveProgress = async (req, res) => {
    try {
        const progress = await Progress.create(req.body);
        res.status(201).json(progress);
    } catch (error) {
        res.status(500).json(error);
    }
};

exports.getProgress = async (req, res) => {
    try {
        const progress = await Progress.find()
        .populate('user')
        .populate('lesson');

        res.json(progress);
    } catch (error) {
        res.status(500).json(error);
    }
};