import mongoose from 'mongoose';

const SettingsSchema = new mongoose.Schema({
  websiteName: { 
    type: String, 
    required: true,
    default: 'Travel Website'
  },
  logo: { 
    type: String 
  },
  favicon: { 
    type: String 
  },
  contactEmail: { 
    type: String 
  },
  contactPhone: { 
    type: String 
  },
  address: { 
    type: String 
  },
  socialMedia: {
    facebook: { type: String, default: '' },
    twitter: { type: String, default: '' },
    instagram: { type: String, default: '' },
    linkedin: { type: String, default: '' },
    youtube: { type: String, default: '' }
  },
  footerText: { 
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
SettingsSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

export default mongoose.models.Settings || mongoose.model('Settings', SettingsSchema);