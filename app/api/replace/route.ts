import { NextResponse } from 'next/server';
import { v2 as cloudinary } from 'cloudinary';

export async function PUT(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File;
    const publicId = formData.get('publicId') as string;

    if (!file || !publicId) {
      return NextResponse.json(
        { message: 'File and Public ID are required' },
        { status: 400 }
      );
    }

    // Convert file to base64
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const fileBase64 = `data:${file.type};base64,${buffer.toString('base64')}`;

    // Upload new image with the same public ID (this will replace the existing one)
    const result = await cloudinary.uploader.upload(fileBase64, {
      public_id: publicId,
      overwrite: true
    });

    return NextResponse.json(
      { message: 'Image replaced successfully', result },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { message: 'Failed to replace image' },
      { status: 500 }
    );
  }
}