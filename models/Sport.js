const mongoose = require('mongoose');

const sportSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true },
    history: String,
    rules: [String],
    equipment: [String],
    playerPositions: [String],
    trainingLevels: [String],
    olympicHistory: String,
    famousAthletes: [String]
  },
  { timestamps: true }
);

module.exports = mongoose.model('Sport', sportSchema);
