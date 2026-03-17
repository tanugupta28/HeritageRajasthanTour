import { NextResponse } from 'next/server';
import dbConnect from '@/lib/dbConnect';
import Settings from '@/models/Settings';

// GET settings (only one document)
export async function GET() {
  try {
    await dbConnect();
    
    // Get first settings document or create default
    let settings = await Settings.findOne();
    
    if (!settings) {
      settings = await Settings.create({
        websiteName: 'Travel Website',
        socialMedia: {}
      });
    }
    
    return NextResponse.json(settings);
    
  } catch (error) {
    console.error('GET Settings Error:', error);
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}

// UPDATE settings
export async function PUT(request) {
  try {
    await dbConnect();
    
    const data = await request.json();
    
    // Get first settings document or create new
    let settings = await Settings.findOne();
    
    if (!settings) {
      settings = new Settings();
    }
    
    // Update fields
    settings.websiteName = data.websiteName || settings.websiteName;
    settings.logo = data.logo || settings.logo;
    settings.favicon = data.favicon || settings.favicon;
    settings.contactEmail = data.contactEmail || settings.contactEmail;
    settings.contactPhone = data.contactPhone || settings.contactPhone;
    settings.address = data.address || settings.address;
    settings.footerText = data.footerText || settings.footerText;
    
    // Update social media
    settings.socialMedia = {
      ...settings.socialMedia,
      ...data.socialMedia
    };
    
    await settings.save();
    
    return NextResponse.json(
      { success: true, data: settings }
    );
    
  } catch (error) {
    console.error('PUT Settings Error:', error);
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}