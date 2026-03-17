import { NextResponse } from 'next/server';
import dbConnect from '@/lib/dbConnect';
import Page from '@/models/Page';

// GET single page
export async function GET(request, { params }) {
  try {
    const { id } = await params;
    
    await dbConnect();
    
    const page = await Page.findById(id);
    
    if (!page) {
      return NextResponse.json(
        { success: false, message: 'Page not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json(page);
    
  } catch (error) {
    console.error('GET Page Error:', error);
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}

// UPDATE page
export async function PUT(request, { params }) {
  try {
    const { id } = await params;
    const data = await request.json();
    
    await dbConnect();
    
    // Check if slug exists for other documents
    if (data.slug) {
      const existing = await Page.findOne({ 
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
    
    const page = await Page.findByIdAndUpdate(
      id, 
      data, 
      { new: true, runValidators: true }
    );
    
    if (!page) {
      return NextResponse.json(
        { success: false, message: 'Page not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json(
      { success: true, data: page }
    );
    
  } catch (error) {
    console.error('PUT Page Error:', error);
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}

// DELETE page
export async function DELETE(request, { params }) {
  try {
    const { id } = await params;
    
    await dbConnect();
    
    const page = await Page.findByIdAndDelete(id);
    
    if (!page) {
      return NextResponse.json(
        { success: false, message: 'Page not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json(
      { success: true, message: 'Page deleted successfully' }
    );
    
  } catch (error) {
    console.error('DELETE Page Error:', error);
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}