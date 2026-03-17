import { NextResponse } from 'next/server';
import dbConnect from '@/lib/dbConnect';
import Gallery from '@/models/Gallery';

// GET single gallery image
export async function GET(request, { params }) {
  try {
    const { id } = await params;
    
    await dbConnect();
    
    const image = await Gallery.findById(id);
    
    if (!image) {
      return NextResponse.json(
        { success: false, message: 'Image not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json(image);
    
  } catch (error) {
    console.error('GET Gallery Error:', error);
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}

// UPDATE gallery image
export async function PUT(request, { params }) {
  try {
    const { id } = await params;
    const data = await request.json();
    
    await dbConnect();
    
    const image = await Gallery.findByIdAndUpdate(
      id, 
      data, 
      { new: true, runValidators: true }
    );
    
    if (!image) {
      return NextResponse.json(
        { success: false, message: 'Image not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json(
      { success: true, data: image }
    );
    
  } catch (error) {
    console.error('PUT Gallery Error:', error);
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}

// DELETE gallery image
export async function DELETE(request, { params }) {
  try {
    const { id } = await params;
    
    await dbConnect();
    
    const image = await Gallery.findByIdAndDelete(id);
    
    if (!image) {
      return NextResponse.json(
        { success: false, message: 'Image not found' },
        { status: 404 }
      );
    }
    
    // Also delete the physical file (optional)
    // You can add file deletion logic here
    
    return NextResponse.json(
      { success: true, message: 'Image deleted successfully' }
    );
    
  } catch (error) {
    console.error('DELETE Gallery Error:', error);
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}