const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  id: {
    type: Number,
    unique: true,
    required: true
  },
  title: {
    type: String,
    required: true
  },
  period: {
    type: String,
    required: true
  },
  technologies: [{
    type: String,
    required: true
  }],
  description: {
    type: String,
    required: true
  },
  achievements: [{
    type: String,
    required: true
  }],
  problem: {
    type: String,
    required: true
  },
  solution: {
    type: String,
    required: true
  },
  impact: {
    type: String,
    required: true
  },
  githubLink: {
    type: String,
    required: true
  },
  liveLink: {
    type: String,
    default: "#"
  },
  category: {
    type: String,
    required: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Project', projectSchema);