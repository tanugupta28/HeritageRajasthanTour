import { NextResponse } from 'next/server';
import dbConnect from '@/lib/dbConnect';
import Blog from '@/models/Blog';

export async function GET(request) {
  try {
    await dbConnect();
    // Get only published blogs, sort by publishDate desc
    const blogs = await Blog.find({ status: 'Published' })
      .sort({ publishDate: -1 })
      .limit(3); // Limit to 3 for homepage
    return NextResponse.json(blogs);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch blogs' }, { status: 500 });
  }
}