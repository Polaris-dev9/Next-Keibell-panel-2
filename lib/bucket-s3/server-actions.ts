'use server';

import {
  DeleteObjectCommand,
  GetObjectCommand,
  PutObjectCommand,
  S3Client,
} from '@aws-sdk/client-s3';
import {getSignedUrl} from '@aws-sdk/s3-request-presigner';
import path from 'node:path';
import slugify from 'slugify';

import {alphaid} from './id';

export const getPresignPostUrl = async (
  fileName: string,
  contentType: string,
  isPublic = false,
) => {
  const client = getS3Client();

  const {getSignedUrl} = await import('@aws-sdk/s3-request-presigner');

  // Get the basename and extension for the file
  const {name, ext} = path.parse(fileName);

  let key = `${isPublic ? 'public/' : ''}${alphaid(12)}/${slugify(name)}${ext}`;

  const putObjectCommand = new PutObjectCommand({
    Bucket: process.env.NEXT_BUCKET_NAME,
    Key: key,
    ContentType: contentType,
  });

  const url = await getSignedUrl(client, putObjectCommand, {
    expiresIn: 600,
  });

  return {key, url};
};

export const getPrivateFileUrl = async (key: string, isPublic: boolean) => {
  const client = getS3Client();
  const s3Key = await extractS3KeyFromUrl(key, isPublic);

  if (!s3Key) return;
  const command = new GetObjectCommand({
    Bucket: process.env.NEXT_BUCKET_NAME,
    Key: s3Key,
  });

  const url = await getSignedUrl(client, command, {expiresIn: 3600}); // URL expires in 1 hour
  return url;
};

export const deleteFileFromS3 = async (url: string, isPublic: boolean) => {
  try {
    const client = getS3Client();
    const key = await extractS3KeyFromUrl(url, isPublic);

    if (!key) {
      throw new Error('Invalid S3 URL');
    }

    const command = new DeleteObjectCommand({
      Bucket: process.env.NEXT_BUCKET_NAME,
      Key: key,
    });

    await client.send(command);
  } catch (error) {
    throw new Error('Error deleting item from s3');
  }
};

export const extractS3KeyFromUrl = async (url: string, isPublic: boolean) => {
  const publicPath = 'public/';
  // Check if the URL already starts with 'public/'
  if (url.startsWith(publicPath)) {
    return url; // Already in the correct format, return as is
  }

  // If not, look for the 'public/' path within the URL
  const publicIndex = url.indexOf(`/${publicPath}`);

  if (publicIndex !== -1) {
    // Extract the S3 key starting from the public path
    return url.substring(publicIndex + 1); // `+ 1` to include 'public/'
  }
  // If 'public/' is not found, return null or handle as needed
  if (!isPublic) {
    return url;
  } else {
    return null;
  }
};

const getS3Client = () => {
  const hasCredentials =
    process.env.NEXT_PRIVATE_AWS_ACCESS_KEY_ID &&
    process.env.NEXT_PRIVATE_AWS_SECRET_ACCESS_KEY;

  return new S3Client({
    region: process.env.BUCKET_REGION || 'us-east-1',
    credentials: hasCredentials
      ? {
          accessKeyId: String(process.env.NEXT_PRIVATE_AWS_ACCESS_KEY_ID),
          secretAccessKey: String(
            process.env.NEXT_PRIVATE_AWS_SECRET_ACCESS_KEY,
          ),
        }
      : undefined,
  });
};
