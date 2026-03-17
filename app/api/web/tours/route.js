import { NextResponse } from 'next/server';
import dbConnect from '@/lib/dbConnect';
import Tour from '@/models/Tour';

export async function GET() {
  try {
    await dbConnect();
    
    const tours = await Tour.find({ status: 'Active' })
      .populate('destination', 'destinationName state country')
      .limit(4)
      .sort({ createdAt: -1 });
    
    // Format data to match frontend expectations
    const formattedTours = tours.map(tour => ({
      _id: tour._id,
      tourName: tour.tourName,
      slug: tour.slug,
      duration: tour.duration,
      price: tour.price,
      rating: tour.rating || 8.0, // default if not present
      image: tour.featuredImage,
      location: tour.destination 
        ? `${tour.destination.city || ''} ${tour.destination.state || ''} ${tour.destination.country || ''}`.trim()
        : 'International',
      tagline: `${tour.duration?.replace(/\s/g, '').toUpperCase()}+${tour.destination?.destinationName?.toUpperCase().replace(/\s/g, '') || ''}`
    }));
    
    return NextResponse.json(formattedTours);
  } catch (error) {
    console.error('Error fetching tours:', error);
    return NextResponse.json({ error: 'Failed to fetch tours' }, { status: 500 });
  }
}