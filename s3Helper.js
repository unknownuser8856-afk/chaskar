// placeholder: in production implement AWS S3 signed upload urls
export const getSignedUploadUrl = async (key)=> {
  return { url: 'https://example.com/upload/' + key, key };
};