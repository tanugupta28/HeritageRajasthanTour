import { NextResponse } from 'next/server';
import dbConnect from '@/lib/dbConnect';
import Enquiry from '@/models/Enquiry';

// GET all enquiries
export async function GET(request) {
  try {
    await dbConnect();
    
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');
    
    let query = {};
    if (status && status !== 'All') {
      query.status = status;
    }
    
    const enquiries = await Enquiry.find(query)
      .populate('relatedTour', 'tourName slug')
      .sort({ createdAt: -1 });
    
    return NextResponse.json(enquiries);
    
  } catch (error) {
    console.error('GET Enquiries Error:', error);
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}

// POST new enquiry
export async function POST(request) {
  try {
    await dbConnect();
    
    const data = await request.json();
    
    const enquiry = await Enquiry.create(data);
    
    return NextResponse.json(
      { success: true, data: enquiry },
      { status: 201 }
    );
    
  } catch (error) {
    console.error('POST Enquiry Error:', error);
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}