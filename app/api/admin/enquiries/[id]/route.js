import { NextResponse } from 'next/server';
import dbConnect from '@/lib/dbConnect';
import Enquiry from '@/models/Enquiry';

// GET single enquiry
export async function GET(request, { params }) {
  try {
    const { id } = await params;
    
    await dbConnect();
    
    const enquiry = await Enquiry.findById(id).populate('relatedTour');
    
    if (!enquiry) {
      return NextResponse.json(
        { success: false, message: 'Enquiry not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json(enquiry);
    
  } catch (error) {
    console.error('GET Enquiry Error:', error);
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}

// UPDATE enquiry status
export async function PUT(request, { params }) {
  try {
    const { id } = await params;
    const data = await request.json();
    
    await dbConnect();
    
    const enquiry = await Enquiry.findByIdAndUpdate(
      id, 
      data, 
      { new: true, runValidators: true }
    ).populate('relatedTour');
    
    if (!enquiry) {
      return NextResponse.json(
        { success: false, message: 'Enquiry not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json(
      { success: true, data: enquiry }
    );
    
  } catch (error) {
    console.error('PUT Enquiry Error:', error);
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}

// DELETE enquiry
export async function DELETE(request, { params }) {
  try {
    const { id } = await params;
    
    await dbConnect();
    
    const enquiry = await Enquiry.findByIdAndDelete(id);
    
    if (!enquiry) {
      return NextResponse.json(
        { success: false, message: 'Enquiry not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json(
      { success: true, message: 'Enquiry deleted successfully' }
    );
    
  } catch (error) {
    console.error('DELETE Enquiry Error:', error);
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}