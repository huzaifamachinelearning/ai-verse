import mongoose from 'mongoose'

const groupSchema = new mongoose.Schema({
  name: { type: String, required: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  tools: [{ type: mongoose.Schema.Types.ObjectId, ref: 'SavedTool' }]
}, { timestamps: true })

export default mongoose.model('Group', groupSchema)
