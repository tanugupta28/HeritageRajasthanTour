import { NextResponse } from 'next/server';
import dbConnect from '@/lib/dbConnect';
import Tour from '@/models/Tour';

// GET single tour
export async function GET(request, { params }) {
  try {
    console.log('========== GET TOUR ==========');
    console.log('Request URL:', request.url);
    
    // Await params to get the id
    const { id } = await params;
    console.log('Extracted ID after await:', id);
    
    if (!id) {
      // Fallback: try to get ID from URL
      const url = new URL(request.url);
      const idFromUrl = url.pathname.split('/').pop();
      console.log('ID from URL:', idFromUrl);
      
      if (idFromUrl && idFromUrl.length === 24) {
        return await processGetTour(idFromUrl);
      }
      
      return NextResponse.json(
        { success: false, message: 'No ID provided' },
        { status: 400 }
      );
    }

    return await processGetTour(id);
    
  } catch (error) {
    console.error('GET Error:', error);
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}

async function processGetTour(id) {
  await dbConnect();
  
  const tour = await Tour.findById(id).populate('destination');
  
  if (!tour) {
    return NextResponse.json(
      { success: false, message: 'Tour not found' },
      { status: 404 }
    );
  }
  
  return NextResponse.json(tour);
}

// PUT - Update tour
export async function PUT(request, { params }) {
  try {
    console.log('========== PUT TOUR ==========');
    console.log('Request URL:', request.url);
    
    // Await params to get the id
    const { id } = await params;
    console.log('Extracted ID after await:', id);
    
    if (!id) {
      const url = new URL(request.url);
      const idFromUrl = url.pathname.split('/').pop();
      console.log('ID from URL:', idFromUrl);
      
      if (idFromUrl && idFromUrl.length === 24) {
        return await processPutTour(idFromUrl, request);
      }
      
      return NextResponse.json(
        { success: false, message: 'No ID provided' },
        { status: 400 }
      );
    }

    return await processPutTour(id, request);
    
  } catch (error) {
    console.error('PUT Error:', error);
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}

async function processPutTour(id, request) {
  console.log('Processing PUT for ID:', id);
  
  const data = await request.json();
  console.log('Update data:', data);
  
  await dbConnect();
  
  // Check if slug exists for other documents
  if (data.slug) {
    const existing = await Tour.findOne({ 
      slug: data.slug, 
      _id: { $ne: id } 
    });
    
    if (existing) {
      return NextResponse.json(
        { success: false, message: 'Slug already exists' },
        { status: 400 }
      );
    }
  }
  
  const tour = await Tour.findByIdAndUpdate(
    id, 
    data, 
    { new: true, runValidators: true }
  ).populate('destination');
  
  if (!tour) {
    return NextResponse.json(
      { success: false, message: 'Tour not found' },
      { status: 404 }
    );
  }
  
  console.log('Tour updated:', tour.tourName);
  return NextResponse.json(
    { success: true, data: tour }
  );
}

// DELETE tour
export async function DELETE(request, { params }) {
  try {
    console.log('========== DELETE TOUR ==========');
    console.log('Request URL:', request.url);
    
    // Await params to get the id
    const { id } = await params;
    console.log('Extracted ID after await:', id);
    
    if (!id) {
      const url = new URL(request.url);
      const idFromUrl = url.pathname.split('/').pop();
      console.log('ID from URL:', idFromUrl);
      
      if (idFromUrl && idFromUrl.length === 24) {
        return await processDeleteTour(idFromUrl);
      }
      
      return NextResponse.json(
        { success: false, message: 'No ID provided' },
        { status: 400 }
      );
    }

    return await processDeleteTour(id);
    
  } catch (error) {
    console.error('DELETE Error:', error);
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}

async function processDeleteTour(id) {
  console.log('Processing delete for ID:', id);
  
  if (id.length !== 24) {
    return NextResponse.json(
      { success: false, message: 'Invalid ID format' },
      { status: 400 }
    );
  }
  
  await dbConnect();
  
  const tour = await Tour.findById(id);
  
  if (!tour) {
    return NextResponse.json(
      { success: false, message: 'Tour not found' },
      { status: 404 }
    );
  }
  
  await Tour.findByIdAndDelete(id);
  
  return NextResponse.json(
    { 
      success: true, 
      message: 'Tour deleted successfully'
    }
  );
}