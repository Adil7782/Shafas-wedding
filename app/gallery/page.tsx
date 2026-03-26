import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function GalleryPage() {
  const photos = await prisma.photo.findMany({
    orderBy: { createdAt: "desc" },
    include: { guest: true },
  });

  return (
    <div className="py-6 min-h-[90vh]">
      <h1 className="text-3xl font-serif mb-1 text-stone-800 tracking-tight text-center">
        Our Memories
      </h1>
      <p className="text-stone-500 text-center mb-10 text-sm font-medium">
        {photos.length} {photos.length === 1 ? 'photo' : 'photos'} uploaded
      </p>

      {photos.length === 0 ? (
        <div className="text-center text-stone-400 py-20 bg-stone-50 rounded-2xl border border-stone-100">
          No photos uploaded yet.
        </div>
      ) : (
        <div className="columns-2 sm:columns-3 gap-3 space-y-3">
          {photos.map((photo) => (
            <div key={photo.id} className="break-inside-avoid relative group rounded-2xl overflow-hidden bg-stone-100 shadow-sm border border-stone-200/50">
              <img 
                src={photo.url} 
                alt={`By ${photo.guest.name}`}
                loading="lazy"
                className="w-full h-auto object-cover hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <p className="absolute bottom-4 left-4 text-white text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300 drop-shadow-md">
                {photo.guest.name}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
