export const putFile = async (file: File, {isPublic = false} = {}) => {
  const {getPresignPostUrl} = await import('./server-actions');

  const {url, key} = await getPresignPostUrl(file.name, file.type, isPublic);

  const body = await file.arrayBuffer();
  const headers = {} as Record<string, string>;
  if (isPublic) {
    headers['Content-Type'] = file.type;
  } else {
    headers['Content-Type'] = 'application/octet-stream';
  }
  const reponse = await fetch(url, {
    method: 'PUT',
    headers,
    body,
  });

  if (!reponse.ok) {
    console.log('Failed to upload file', reponse);
    throw new Error(
      `Failed to upload file "${file.name}", failed with status code ${reponse.status}`,
    );
  }

  const publicUrl = isPublic
    ? `${process.env.NEXT_PRIVATE_AWS_BUCKET_URL}/${key}`
    : undefined;
  return {
    key,
    publicUrl,
  };
};
