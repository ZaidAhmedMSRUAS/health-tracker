const express = require('express');

const Record = require('../models/Record');

const router = express.Router();

router.post('/', async (req, res) => {

    try {

        const record = new Record(req.body);

        await record.save();

        res.status(201).json(record);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

});

router.get('/', async (req, res) => {

    try {

        const records = await Record.find();

        res.json(records);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

});

module.exports = router;