import mongoose from 'mongoose';

const TourSchema = new mongoose.Schema({
  tourName: { 
    type: String, 
    required: true 
  },
  slug: { 
    type: String, 
    required: true, 
    unique: true 
  },
  destination: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Destination', 
    required: true 
  },
  duration: { 
    type: String, 
    required: true 
  },
  price: { 
    type: Number, 
    required: true 
  },
  featuredImage: { 
    type: String, 
    required: true 
  },
  galleryImages: [{ 
    type: String 
  }],
  tourDescription: { 
    type: String, 
    required: true 
  },
  itinerary: { 
    type: String, 
    required: true 
  },
  highlights: [{ 
    type: String 
  }],
  inclusions: [{ 
    type: String 
  }],
  exclusions: [{ 
    type: String 
  }],
  status: { 
    type: String, 
    enum: ['Active', 'Inactive'], 
    default: 'Active' 
  },
  seoTitle: { 
    type: String 
  },
  seoDescription: { 
    type: String 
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
TourSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

export default mongoose.models.Tour || mongoose.model('Tour', TourSchema);