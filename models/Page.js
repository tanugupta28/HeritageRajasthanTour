import mongoose from 'mongoose';

const PageSchema = new mongoose.Schema({
  pageTitle: { 
    type: String, 
    required: true 
  },
  slug: { 
    type: String, 
    required: true, 
    unique: true 
  },
  pageContent: { 
    type: String, 
    required: true 
  },
  seoTitle: { 
    type: String 
  },
  seoDescription: { 
    type: String 
  },
  status: { 
    type: String, 
    enum: ['Active', 'Inactive'], 
    default: 'Active' 
  },
  createdAt: { 
    type: Date, 
    default: Date.now 
  },
  updatedAt: { 
    type: Date, 
    default: Date.now 
  }
});

// Update karte waqt updatedAt field change karo
PageSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

export default mongoose.models.Page || mongoose.model('Page', PageSchema);