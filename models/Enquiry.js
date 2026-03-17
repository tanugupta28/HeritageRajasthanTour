import mongoose from 'mongoose';

const EnquirySchema = new mongoose.Schema({
  name: { 
    type: String, 
    required: true 
  },
  email: { 
    type: String, 
    required: true 
  },
  phone: { 
    type: String, 
    required: true 
  },
  message: { 
    type: String, 
    required: true 
  },
  relatedTour: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Tour' 
  },
  status: { 
    type: String, 
    enum: ['New', 'Read', 'Replied'], 
    default: 'New' 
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
EnquirySchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

export default mongoose.models.Enquiry || mongoose.model('Enquiry', EnquirySchema);