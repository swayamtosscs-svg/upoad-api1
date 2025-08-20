import { NextRequest, NextResponse } from 'next/server';
import cloudinary from '@/utils/cloudinary';

export async function GET(req: NextRequest) {
  try {
    const publicId = req.nextUrl.searchParams.get('publicId');

    if (!publicId) {
      return NextResponse.json(
        { error: 'Public ID is required' },
        { status: 400 }
      );
    }

    // Get details of the resource
    const result = await cloudinary.api.resource(publicId);

    return NextResponse.json(result);
  } catch (error) {
    console.error('Retrieve error:', error);
    return NextResponse.json(
      { error: 'Error retrieving file' },
      { status: 500 }
    );
  }
}