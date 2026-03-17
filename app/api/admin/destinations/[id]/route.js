import { NextResponse } from 'next/server';
import dbConnect from '@/lib/dbConnect';
import Destination from '@/models/Destination';

// GET single destination
export async function GET(request, { params }) {
  try {
    console.log('========== GET DESTINATION ==========');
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
        return await processGetDestination(idFromUrl);
      }
      
      return NextResponse.json(
        { success: false, message: 'No ID provided' },
        { status: 400 }
      );
    }

    return await processGetDestination(id);
    
  } catch (error) {
    console.error('GET Error:', error);
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}

async function processGetDestination(id) {
  await dbConnect();
  
  const destination = await Destination.findById(id);
  
  if (!destination) {
    return NextResponse.json(
      { success: false, message: 'Destination not found' },
      { status: 404 }
    );
  }
  
  return NextResponse.json(destination);
}

// PUT - Update destination
export async function PUT(request, { params }) {
  try {
    console.log('========== PUT DESTINATION ==========');
    console.log('Request URL:', request.url);
    
    // Await params to get the id
    const { id } = await params;
    console.log('Extracted ID after await:', id);
    
    if (!id) {
      const url = new URL(request.url);
      const idFromUrl = url.pathname.split('/').pop();
      console.log('ID from URL:', idFromUrl);
      
      if (idFromUrl && idFromUrl.length === 24) {
        return await processPutDestination(idFromUrl, request);
      }
      
      return NextResponse.json(
        { success: false, message: 'No ID provided' },
        { status: 400 }
      );
    }

    return await processPutDestination(id, request);
    
  } catch (error) {
    console.error('PUT Error:', error);
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}

async function processPutDestination(id, request) {
  console.log('Processing PUT for ID:', id);
  
  const data = await request.json();
  console.log('Update data:', data);
  
  await dbConnect();
  
  // Check if slug exists for other documents
  if (data.slug) {
    const existing = await Destination.findOne({ 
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
  
  const destination = await Destination.findByIdAndUpdate(
    id, 
    data, 
    { new: true, runValidators: true }
  );
  
  if (!destination) {
    return NextResponse.json(
      { success: false, message: 'Destination not found' },
      { status: 404 }
    );
  }
  
  console.log('Destination updated:', destination.destinationName);
  return NextResponse.json(
    { success: true, data: destination }
  );
}

// DELETE destination
export async function DELETE(request, { params }) {
  try {
    console.log('========== DELETE REQUEST ==========');
    console.log('Request URL:', request.url);
    
    // Await params to get the id
    const { id } = await params;
    console.log('Extracted ID after await:', id);
    
    if (!id) {
      const url = new URL(request.url);
      const idFromUrl = url.pathname.split('/').pop();
      console.log('ID from URL:', idFromUrl);
      
      if (idFromUrl && idFromUrl.length === 24) {
        return await processDelete(idFromUrl);
      }
      
      return NextResponse.json(
        { success: false, message: 'No ID provided' },
        { status: 400 }
      );
    }

    return await processDelete(id);
    
  } catch (error) {
    console.error('DELETE Error:', error);
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}

async function processDelete(id) {
  console.log('Processing delete for ID:', id);
  
  if (id.length !== 24) {
    return NextResponse.json(
      { success: false, message: 'Invalid ID format' },
      { status: 400 }
    );
  }
  
  await dbConnect();
  
  const destination = await Destination.findById(id);
  
  if (!destination) {
    return NextResponse.json(
      { success: false, message: 'Destination not found' },
      { status: 404 }
    );
  }
  
  await Destination.findByIdAndDelete(id);
  
  return NextResponse.json(
    { 
      success: true, 
      message: 'Destination deleted successfully'
    }
  );
}