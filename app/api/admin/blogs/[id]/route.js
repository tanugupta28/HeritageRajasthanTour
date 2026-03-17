import { NextResponse } from 'next/server';
import dbConnect from '@/lib/dbConnect';
import Blog from '@/models/Blog';

// GET single blog
export async function GET(request, { params }) {
  try {
    const { id } = await params;
    
    await dbConnect();
    
    const blog = await Blog.findById(id);
    
    if (!blog) {
      return NextResponse.json(
        { success: false, message: 'Blog not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json(blog);
    
  } catch (error) {
    console.error('GET Blog Error:', error);
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}

// UPDATE blog
export async function PUT(request, { params }) {
  try {
    const { id } = await params;
    const data = await request.json();
    
    await dbConnect();
    
    // Check if slug exists for other documents
    if (data.slug) {
      const existing = await Blog.findOne({ 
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
    
    const blog = await Blog.findByIdAndUpdate(
      id, 
      data, 
      { new: true, runValidators: true }
    );
    
    if (!blog) {
      return NextResponse.json(
        { success: false, message: 'Blog not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json(
      { success: true, data: blog }
    );
    
  } catch (error) {
    console.error('PUT Blog Error:', error);
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}

// DELETE blog
export async function DELETE(request, { params }) {
  try {
    const { id } = await params;
    
    await dbConnect();
    
    const blog = await Blog.findByIdAndDelete(id);
    
    if (!blog) {
      return NextResponse.json(
        { success: false, message: 'Blog not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json(
      { success: true, message: 'Blog deleted successfully' }
    );
    
  } catch (error) {
    console.error('DELETE Blog Error:', error);
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}