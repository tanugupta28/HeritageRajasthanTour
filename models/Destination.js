import mongoose from 'mongoose';

const DestinationSchema = new mongoose.Schema({
  destinationName: { 
    type: String, 
    required: true 
  },
  slug: { 
    type: String, 
    required: true, 
    unique: true 
  },
  // State, Country, City alag fields
  state: { 
    type: String 
  },
  country: { 
    type: String 
  },
  city: { 
    type: String 
  },
  featuredImage: { 
    type: String, 
    required: true 
  },
  bannerImage: { 
    type: String 
  },
  shortTagline: { 
    type: String 
  },
  description: { 
    type: String, 
    required: true 
  },
  galleryImages: [{ 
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
DestinationSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

export default mongoose.models.Destination || mongoose.model('Destination', DestinationSchema);