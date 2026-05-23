import mongoose from 'mongoose'

const savedToolSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  tool: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Tool',
    required: true
  },
  group: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Group',
    default: null
  }
}, {
  timestamps: true
})

// Ensure a user can't save the same tool twice
savedToolSchema.index({ user: 1, tool: 1 }, { unique: true })

// Indexes for better query performance
savedToolSchema.index({ user: 1, group: 1 })
savedToolSchema.index({ user: 1, isFavorite: 1 })

export default mongoose.model('SavedTool', savedToolSchema)
