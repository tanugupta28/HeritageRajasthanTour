import mongoose from 'mongoose';

const GallerySchema = new mongoose.Schema({
  image: { 
    type: String, 
    required: true 
  },
  category: { 
    type: String, 
    enum: ['Tour', 'Destination', 'Office'], 
    required: true,
    default: 'Tour'
  },
  title: { 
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
GallerySchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

export default mongoose.models.Gallery || mongoose.model('Gallery', GallerySchema);