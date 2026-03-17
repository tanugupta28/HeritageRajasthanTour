import { NextResponse } from 'next/server';
import dbConnect from '@/lib/dbConnect';
import Blog from '@/models/Blog';

// GET all blogs
export async function GET(request) {
  try {
    await dbConnect();
    
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');
    
    let query = {};
    if (status && status !== 'All') {
      query.status = status;
    }
    
    const blogs = await Blog.find(query).sort({ publishDate: -1 });
    
    return NextResponse.json(blogs);
    
  } catch (error) {
    console.error('GET Blogs Error:', error);
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}

// POST new blog
export async function POST(request) {
  try {
    await dbConnect();
    
    const data = await request.json();
    
    // Check if slug exists
    const existing = await Blog.findOne({ slug: data.slug });
    if (existing) {
      return NextResponse.json(
        { success: false, message: 'Slug already exists' },
        { status: 400 }
      );
    }
    
    const blog = await Blog.create(data);
    
    return NextResponse.json(
      { success: true, data: blog },
      { status: 201 }
    );
    
  } catch (error) {
    console.error('POST Blog Error:', error);
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}