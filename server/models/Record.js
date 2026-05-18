const mongoose = require('mongoose');

const RecordSchema = new mongoose.Schema({
    userId: String,
    calories: Number,
    water: Number,
    bmi: Number,
    date: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Record', RecordSchema);