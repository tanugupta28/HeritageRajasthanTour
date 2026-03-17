import mongoose from 'mongoose';

const BlogSchema = new mongoose.Schema({
  blogTitle: { 
    type: String, 
    required: true 
  },
  slug: { 
    type: String, 
    required: true, 
    unique: true 
  },
  category: { 
    type: String, 
    required: true 
  },
  smallImage: { 
    type: String, 
    required: true 
  },
  bigImage: { 
    type: String, 
    required: true 
  },
  content: { 
    type: String, 
    required: true 
  },
  status: { 
    type: String, 
    enum: ['Draft', 'Published'], 
    default: 'Draft' 
  },
  seoTitle: { 
    type: String 
  },
  seoDescription: { 
    type: String 
  },
  publishDate: { 
    type: Date, 
    default: Date.now 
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
BlogSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

export default mongoose.models.Blog || mongoose.model('Blog', BlogSchema);