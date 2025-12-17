const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const vaccineSchema = new Schema({
    name: { type: String },
    national: { type: String },
    price: { type: Number }
});

module.exports = mongoose.model('vaccine', vaccineSchema);