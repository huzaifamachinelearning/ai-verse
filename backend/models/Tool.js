import mongoose from 'mongoose'

const toolSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  url: {
    type: String,
    required: true,
    trim: true
  },
  overview: {
    type: String,
    required: true,
    trim: true
  },
  
  logo: {
    type: String,
    required: true,
    trim: true
  },
  video: {
    type: String,
    trim: true
  },
  pricingPlan: {
    type: String,
    required: true,
    trim: true
  },
  tags: [{
    type: String,
    trim: true
  }],
  category: {
    type: String,
    required:false,
    
    trim: true
  },
  specialCategory: {
    type: String,
    trim: true
  },
  specialSubcategory: {
    type: String,
    trim: true
  },
  socialMediaLinks: [{
    type: Object,
    trim: true
  }],
  features: [{
    title: {
      type: String,
      required: true,
      trim: true
    },
    description: {
      type: String,
      required: true,
      trim: true
    }
  }],
  pros: [{
    type: String,
    trim: true
  }],
  cons: [{
    type: String,
    trim: true
  }],
  uses: [{
    name: {
      type: String,
      required: true,
      trim: true
    },
    description: {
      type: String,
      required: true,
      trim: true
    }
  }],
  pricing: [{
    planTitle: {
      type: String,
      required: true,
      trim: true
    },
    description: {
      type: String,
      required: true,
      trim: true
    }
  }]
}, {
  timestamps: true
})

// Add indexes for better query performance
toolSchema.index({ name: 1 })
toolSchema.index({ category: 1 })
toolSchema.index({ tags: 1 })
toolSchema.index({ specialCategory: 1 })

export default mongoose.model('Tool', toolSchema)
