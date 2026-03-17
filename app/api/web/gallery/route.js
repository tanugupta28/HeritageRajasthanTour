import { NextResponse } from 'next/server';
import dbConnect from '@/lib/dbConnect';
import Gallery from '@/models/Gallery';

export async function GET() {
  try {
    await dbConnect();

    // Sirf active images fetch karo
    const images = await Gallery.find({ status: 'Active' })
      .sort({ createdAt: -1 });

    return NextResponse.json(images);
  } catch (error) {
    console.error('Error fetching gallery:', error);
    return NextResponse.json(
      { error: 'Failed to fetch gallery images' },
      { status: 500 }
    );
  }
}