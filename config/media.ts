export const mediaConfig = {
  limits: {
    image: {
      maxSizeBytes: 8 * 1024 * 1024, // 8 MB
      maxSizeLabel: "8 MB",
      allowedMimeTypes: [
        "image/jpeg",
        "image/png",
        "image/webp",
        "image/avif"
      ] as const,
    },
    video: {
      maxSizeBytes: 20 * 1024 * 1024, // 20 MB
      maxSizeLabel: "20 MB",
      allowedMimeTypes: [
        "video/mp4",
        "video/webm"
      ] as const,
    }
  },
  batch: {
    maxFilesPerUpload: 20,
  },
  paths: {
    bucket: "royal-media",
    imagePrefix: "gallery/images",
    videoPrefix: "gallery/videos",
    posterPrefix: "posters"
  }
} as const;

export type AllowedImageMimeType = typeof mediaConfig.limits.image.allowedMimeTypes[number];
export type AllowedVideoMimeType = typeof mediaConfig.limits.video.allowedMimeTypes[number];
export type AllowedMimeType = AllowedImageMimeType | AllowedVideoMimeType;
