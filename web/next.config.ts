import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // A stray lockfile in a parent directory otherwise misleads root detection.
  turbopack: { root: __dirname },
  experimental: {
    // Default is 1 MB. Job photo uploads go through a Server Action, and
    // Vercel's own Function request body cap is a hard 4.5 MB regardless of
    // this setting, so 4 MB leaves headroom for multipart overhead while
    // staying under that ceiling. Keep in lockstep with MAX_PHOTO_BYTES in
    // app/jobs/actions.ts and the job-photos bucket's file_size_limit.
    serverActions: { bodySizeLimit: "4mb" },
  },
};

export default nextConfig;

