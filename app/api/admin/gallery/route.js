import { NextResponse } from 'next/server';
import dbConnect from '@/lib/dbConnect';
import Gallery from '@/models/Gallery';

// GET all gallery images
export async function GET(request) {
  try {
    await dbConnect();
    
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');
    const status = searchParams.get('status');
    
    let query = {};
    if (category && category !== 'All') {
      query.category = category;
    }
    if (status && status !== 'All') {
      query.status = status;
    }
    
    const images = await Gallery.find(query).sort({ createdAt: -1 });
    
    return NextResponse.json(images);
    
  } catch (error) {
    console.error('GET Gallery Error:', error);
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}

// POST new gallery image
export async function POST(request) {
  try {
    await dbConnect();
    
    const data = await request.json();
    
    const image = await Gallery.create(data);
    
    return NextResponse.json(
      { success: true, data: image },
      { status: 201 }
    );
    
  } catch (error) {
    console.error('POST Gallery Error:', error);
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}