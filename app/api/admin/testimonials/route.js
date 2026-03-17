import { NextResponse } from 'next/server';
import dbConnect from '@/lib/dbConnect';
import Testimonial from '@/models/Testimonial';

// GET all testimonials
export async function GET(request) {
  try {
    await dbConnect();
    
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');
    
    let query = {};
    if (status && status !== 'All') {
      query.status = status;
    }
    
    const testimonials = await Testimonial.find(query).sort({ createdAt: -1 });
    
    return NextResponse.json(testimonials);
    
  } catch (error) {
    console.error('GET Testimonials Error:', error);
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}

// POST new testimonial
export async function POST(request) {
  try {
    await dbConnect();
    
    const data = await request.json();
    
    const testimonial = await Testimonial.create(data);
    
    return NextResponse.json(
      { success: true, data: testimonial },
      { status: 201 }
    );
    
  } catch (error) {
    console.error('POST Testimonial Error:', error);
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}