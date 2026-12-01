export type Photo = {
  id: string;
  url: string;
  alt: string;
  author: string;
  authorUrl: string;
  width: number;
  height: number;
};

const fallbackPhotos: Photo[] = [
  { id: "photo-1490750967868-88aa4486c946", url: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1000&q=85", alt: "Peach and pink flowers in soft morning light", author: "Annie Spratt", authorUrl: "https://unsplash.com/@anniespratt", width: 1000, height: 1300 },
  { id: "photo-1470252649378-9c29740c9fa8", url: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1000&q=85", alt: "Golden sun rising over a misty field", author: "Luca Bravo", authorUrl: "https://unsplash.com/@lucabravo", width: 1000, height: 720 },
  { id: "photo-1500530855697-b586d89ba3ee", url: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1000&q=85", alt: "Quiet road winding through a green landscape", author: "Luca Bravo", authorUrl: "https://unsplash.com/@lucabravo", width: 1000, height: 1200 },
  { id: "photo-1470770841072-f978cf4d019e", url: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1000&q=85", alt: "Mountain lake reflecting a cloudy sky", author: "Luca Bravo", authorUrl: "https://unsplash.com/@lucabravo", width: 1000, height: 760 },
  { id: "photo-1441974231531-c6227db76b6e", url: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1000&q=85", alt: "Sunlight falling through a quiet forest", author: "Casey Horner", authorUrl: "https://unsplash.com/@mischievous_penguins", width: 1000, height: 1280 },
  { id: "photo-1500534623283-312aade485b7", url: "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1000&q=85", alt: "Wide open mountains under a soft blue sky", author: "Luca Bravo", authorUrl: "https://unsplash.com/@lucabravo", width: 1000, height: 720 },
  { id: "photo-1490730141103-6cac27aaab94", url: "https://images.unsplash.com/photo-1490730141103-6cac27aaab94?auto=format&fit=crop&w=1000&q=85", alt: "A warm sunset over a calm horizon", author: "Simon Berger", authorUrl: "https://unsplash.com/@8moments", width: 1000, height: 1100 },
  { id: "photo-1518837695005-2083093ee35b", url: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1000&q=85", alt: "Blue ocean waves rolling toward the shore", author: "Alexey Topolyanskiy", authorUrl: "https://unsplash.com/@topoli", width: 1000, height: 740 },
];

export async function getPhotos(page: number): Promise<Photo[]> {
  const accessKey = process.env.UNSPLASH_ACCESS_KEY;
  if (!accessKey) {
    const shift = (Math.max(1, page) - 1) * 4;
    return Array.from({ length: 8 }, (_, index) => fallbackPhotos[(shift + index) % fallbackPhotos.length]);
  }

  const response = await fetch(
    `https://api.unsplash.com/photos?page=${page}&per_page=12&order_by=popular`,
    { headers: { Authorization: `Client-ID ${accessKey}` }, next: { revalidate: 300 } },
  );
  if (!response.ok) throw new Error("Could not load photos from Unsplash");
  const photos = (await response.json()) as Array<{
    id: string;
    alt_description: string | null;
    urls: { regular: string };
    user: { name: string; links: { html: string } };
    width: number;
    height: number;
  }>;
  return photos.map((photo) => ({
    id: photo.id,
    url: photo.urls.regular,
    alt: photo.alt_description ?? "A photo shared on Unsplash",
    author: photo.user.name,
    authorUrl: photo.user.links.html,
    width: photo.width,
    height: photo.height,
  }));
}
