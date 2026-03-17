import { NextResponse } from 'next/server';
import dbConnect from '@/lib/dbConnect';
import Destination from '@/models/Destination';

export async function GET() {
  try {
    await dbConnect();
    
    // Sirf active destinations fetch karo
    const destinations = await Destination.find({ status: 'Active' })
      .select('destinationName slug featuredImage bannerImage shortTagline state country city')
      .limit(8)
      .sort({ createdAt: -1 });
    
    // Ensure featuredImage has full URL
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
    
    const formattedDestinations = destinations.map(dest => {
      const destObj = dest.toObject();
      
      // Add full URL if image path is relative
      if (destObj.featuredImage && !destObj.featuredImage.startsWith('http')) {
        destObj.featuredImage = baseUrl + destObj.featuredImage;
      }
      
      return destObj;
    });
    
    return NextResponse.json(formattedDestinations);
    
  } catch (error) {
    console.error('Error fetching destinations:', error);
    return NextResponse.json(
      { error: 'Failed to fetch destinations' },
      { status: 500 }
    );
  }
}