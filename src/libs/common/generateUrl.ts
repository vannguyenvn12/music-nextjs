export const generateAudioUrl = (audioFile: string) => {
  return `${process.env.NEXT_PUBLIC_BACKEND_URL}/audio/${audioFile}`;
};
