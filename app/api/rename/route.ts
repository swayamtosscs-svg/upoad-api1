import { NextResponse } from 'next/server';
import { v2 as cloudinary } from 'cloudinary';

export async function PATCH(request: Request) {
  try {
    const { publicId, newPublicId } = await request.json();

    if (!publicId || !newPublicId) {
      return NextResponse.json(
        { message: 'Public ID and new Public ID are required' },
        { status: 400 }
      );
    }

    const result = await cloudinary.uploader.rename(publicId, newPublicId);

    return NextResponse.json(
      { message: 'Image renamed successfully', result },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { message: 'Failed to rename image' },
      { status: 500 }
    );
  }
}