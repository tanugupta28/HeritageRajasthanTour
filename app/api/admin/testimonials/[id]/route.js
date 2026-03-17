import { NextResponse } from 'next/server';
import dbConnect from '@/lib/dbConnect';
import Testimonial from '@/models/Testimonial';

// GET single testimonial
export async function GET(request, { params }) {
  try {
    const { id } = await params;
    
    await dbConnect();
    
    const testimonial = await Testimonial.findById(id);
    
    if (!testimonial) {
      return NextResponse.json(
        { success: false, message: 'Testimonial not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json(testimonial);
    
  } catch (error) {
    console.error('GET Testimonial Error:', error);
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}

// UPDATE testimonial
export async function PUT(request, { params }) {
  try {
    const { id } = await params;
    const data = await request.json();
    
    await dbConnect();
    
    const testimonial = await Testimonial.findByIdAndUpdate(
      id, 
      data, 
      { new: true, runValidators: true }
    );
    
    if (!testimonial) {
      return NextResponse.json(
        { success: false, message: 'Testimonial not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json(
      { success: true, data: testimonial }
    );
    
  } catch (error) {
    console.error('PUT Testimonial Error:', error);
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}

// DELETE testimonial
export async function DELETE(request, { params }) {
  try {
    const { id } = await params;
    
    await dbConnect();
    
    const testimonial = await Testimonial.findByIdAndDelete(id);
    
    if (!testimonial) {
      return NextResponse.json(
        { success: false, message: 'Testimonial not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json(
      { success: true, message: 'Testimonial deleted successfully' }
    );
    
  } catch (error) {
    console.error('DELETE Testimonial Error:', error);
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}