export const generateAudioUrl = (audioFile: string) => {
  return `${process.env.NEXT_PUBLIC_BACKEND_URL}/audio/${audioFile}`;
};

export const generateImageUrl = (coverImage: string) => {
  return `${process.env.NEXT_PUBLIC_BACKEND_URL}/songs/${coverImage}`;
};
