import { NextResponse } from 'next/server';
import dbConnect from '@/lib/dbConnect';
import Page from '@/models/Page';

// GET all pages
export async function GET(request) {
  try {
    await dbConnect();
    
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');
    
    let query = {};
    if (status && status !== 'All') {
      query.status = status;
    }
    
    const pages = await Page.find(query).sort({ createdAt: -1 });
    
    return NextResponse.json(pages);
    
  } catch (error) {
    console.error('GET Pages Error:', error);
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}

// POST new page
export async function POST(request) {
  try {
    await dbConnect();
    
    const data = await request.json();
    
    // Check if slug exists
    const existing = await Page.findOne({ slug: data.slug });
    if (existing) {
      return NextResponse.json(
        { success: false, message: 'Slug already exists' },
        { status: 400 }
      );
    }
    
    const page = await Page.create(data);
    
    return NextResponse.json(
      { success: true, data: page },
      { status: 201 }
    );
    
  } catch (error) {
    console.error('POST Page Error:', error);
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}