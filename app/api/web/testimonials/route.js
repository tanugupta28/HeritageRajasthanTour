import { NextResponse } from 'next/server';
import dbConnect from '@/lib/dbConnect';
import Testimonial from '@/models/Testimonial';

export async function GET() {
  try {
    await dbConnect();
    
    // Saare active testimonials fetch karo (koi limit nahi)
    const testimonials = await Testimonial.find({ status: 'Active' })
      .sort({ createdAt: -1 }); // <-- .limit(3) hata diya
    
    return NextResponse.json(testimonials);
    
  } catch (error) {
    console.error('Error fetching testimonials:', error);
    return NextResponse.json(
      { error: 'Failed to fetch testimonials' },
      { status: 500 }
    );
  }
}