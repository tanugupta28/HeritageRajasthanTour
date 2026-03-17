import mongoose from 'mongoose';

const TestimonialSchema = new mongoose.Schema({
  clientName: { 
    type: String, 
    required: true 
  },
  photo: { 
    type: String 
  },
  review: { 
    type: String, 
    required: true 
  },
  rating: { 
    type: Number, 
    required: true,
    min: 1,
    max: 5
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
TestimonialSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

export default mongoose.models.Testimonial || mongoose.model('Testimonial', TestimonialSchema);