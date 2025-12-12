
export async function uploadFile(file: File): Promise<{ url: string; name: string; size: number }> {
  // Mock upload delay
  await new Promise((resolve) => setTimeout(resolve, 500))

  // In a real app, you would upload to Supabase Storage / S3 here.
  // For now, we return a pointer to our local placeholder file.

  // We return the path to the generic placeholder, but keep the original name/size for the UI.
  return {
    url: '/download-placeholder/sample.txt',
    name: file.name,
    size: file.size
  }
}

export async function getDownloadUrl(path: string): Promise<string> {
  // In a real app, this would generate a signed URL (e.g., from Supabase).
  // For now, we just return the public path.
  return path
}
