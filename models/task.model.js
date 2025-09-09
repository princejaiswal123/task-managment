const mongoose = require('mongoose')

    const taskSchema = new mongoose.Schema({
     title: { type: String, required: true, unique: true },
  description: { type: String, required: true },
     priority: { type: String, enum: ['low', 'medium', 'high'], required: true },
  isCompleted: { type: Boolean, default: false },
     completionDate: { type: Date },
  dueDate: { type: Date },
}, { timestamps: true })
   module.exports = mongoose.model('Task', taskSchema)
