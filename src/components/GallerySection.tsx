import React, { useEffect, useMemo, useState } from 'react';
import { Calendar, Camera, ChevronLeft, ChevronRight, ImagePlus, Maximize2, X } from 'lucide-react';
import { GalleryCategory, GalleryPhoto } from '../types';

interface GallerySectionProps {
  photos: GalleryPhoto[];
  onOpenAdminGallery: () => void;
}

const GALLERY_CATEGORIES: ('Toutes' | GalleryCategory)[] = [
  'Toutes',
  'Séminaires',
  'Formations',
  'Ateliers',
  'Événements',
];

export const GallerySection: React.FC<GallerySectionProps> = ({ photos, onOpenAdminGallery }) => {
  const [selectedCategory, setSelectedCategory] = useState<'Toutes' | GalleryCategory>('Toutes');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredPhotos = useMemo(() => {
    if (selectedCategory === 'Toutes') return photos;
    return photos.filter((p) => p.category === selectedCategory);
  }, [photos, selectedCategory]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredPhotos.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredPhotos.length) % filteredPhotos.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, filteredPhotos.length]);

  const activePhoto = lightboxIndex !== null ? filteredPhotos[lightboxIndex] ?? null : null;

  return (
    <section id="galerie" className="py-20 bg-white border-t border-emerald-950/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#65B32E]">
              <Camera className="w-3.5 h-3.5" />
              <span>Espace Galerie</span>
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#073317] mt-2">
              Nos Séminaires &amp; Formations en Images
            </h2>
            <p className="text-gray-600 mt-2 text-sm sm:text-base">
              Découvrez les moments forts de nos conférences, ateliers techniques et sessions intra-entreprises.
            </p>
          </div>

          {photos.length > 0 && (
            <div className="flex flex-wrap items-center gap-2">
              {GALLERY_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(cat);
                    setLightboxIndex(null);
                  }}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-[#073317] text-white shadow'
                      : 'bg-[#F7FAF7] text-[#073317] border border-emerald-950/10 hover:bg-emerald-50'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}
        </div>

        {photos.length === 0 ? (
          <div className="rounded-3xl bg-[#F7FAF7] border-2 border-dashed border-emerald-950/15 p-10 sm:p-14 text-center max-w-3xl mx-auto space-y-4">
            <div className="w-16 h-16 rounded-2xl bg-white border border-emerald-100 text-[#65B32E] flex items-center justify-center mx-auto shadow-sm">
              <Camera className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-extrabold text-[#073317]">Galerie prête pour vos photos</h3>
            <p className="text-sm text-gray-600 max-w-lg mx-auto leading-relaxed">
              Aucune photo n'a encore été publiée. Ajoutez vos photos de séminaires, ateliers pratiques ou remises
              d'attestations directement depuis l'<strong>Espace Admin → Espace Galerie</strong>.
            </p>
            <button
              type="button"
              onClick={onOpenAdminGallery}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#073317] hover:bg-[#65B32E] text-white text-sm font-bold transition-colors cursor-pointer"
            >
              <ImagePlus className="w-4 h-4 text-[#8ED448]" />
              <span>Ajouter des photos (Admin)</span>
            </button>
          </div>
        ) : filteredPhotos.length === 0 ? (
          <div className="rounded-3xl bg-[#F7FAF7] border border-emerald-950/10 p-12 text-center space-y-3">
            <p className="text-sm text-gray-600 font-medium">
              Aucune photo disponible dans la catégorie « {selectedCategory} ».
            </p>
            <button
              type="button"
              onClick={() => setSelectedCategory('Toutes')}
              className="px-4 py-2 rounded-xl bg-[#073317] text-white text-xs font-bold cursor-pointer"
            >
              Afficher toutes les photos
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPhotos.map((photo, index) => (
              <figure
                key={photo.id}
                className="group rounded-3xl overflow-hidden bg-[#F7FAF7] border border-emerald-950/10 premium-card-hover flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  aria-label={`Agrandir la photo : ${photo.title}`}
                  className="relative aspect-[16/10] w-full overflow-hidden bg-emerald-950/5 cursor-pointer block text-left"
                >
                  <img
                    src={photo.imageUrl}
                    alt={photo.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#073317]/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-between p-4">
                    <span className="px-2.5 py-1 rounded-full bg-white/90 text-[#073317] text-[11px] font-bold">
                      {photo.category}
                    </span>
                    <span className="w-9 h-9 rounded-full bg-white/90 text-[#073317] flex items-center justify-center shadow">
                      <Maximize2 className="w-4 h-4" />
                    </span>
                  </div>
                </button>
                <figcaption className="p-5 flex-1 flex flex-col justify-between gap-2">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#65B32E]">
                        {photo.category}
                      </span>
                      {photo.dateLabel && (
                        <span className="inline-flex items-center gap-1 text-[11px] text-gray-500 font-medium">
                          <Calendar className="w-3 h-3 text-[#65B32E]" />
                          {photo.dateLabel}
                        </span>
                      )}
                    </div>
                    <h3 className="font-extrabold text-base text-[#073317] leading-snug">{photo.title}</h3>
                    {photo.caption && (
                      <p className="text-xs text-gray-600 mt-1.5 leading-relaxed">{photo.caption}</p>
                    )}
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>

      {/* LIGHTBOX MODALE */}
      {activePhoto && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxIndex(null);
          }}
        >
          <div className="relative max-w-4xl w-full bg-[#073317] rounded-3xl overflow-hidden shadow-2xl border border-white/15">
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Fermer la photo"
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/50 hover:bg-black/80 text-white flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {filteredPhotos.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((prev) =>
                      prev === null ? null : (prev - 1 + filteredPhotos.length) % filteredPhotos.length
                    )
                  }
                  aria-label="Photo précédente"
                  className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-black/50 hover:bg-black/80 text-white flex items-center justify-center cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((prev) =>
                      prev === null ? null : (prev + 1) % filteredPhotos.length
                    )
                  }
                  aria-label="Photo suivante"
                  className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-black/50 hover:bg-black/80 text-white flex items-center justify-center cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}

            <div className="bg-black flex items-center justify-center max-h-[72vh]">
              <img
                src={activePhoto.imageUrl}
                alt={activePhoto.title}
                className="max-h-[72vh] w-auto object-contain"
              />
            </div>

            <div className="p-5 sm:p-6 text-white flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#8ED448]">
                  {activePhoto.category} {activePhoto.dateLabel ? `• ${activePhoto.dateLabel}` : ''}
                </div>
                <h3 className="text-lg font-extrabold mt-0.5">{activePhoto.title}</h3>
                {activePhoto.caption && (
                  <p className="text-xs sm:text-sm text-emerald-100/80 mt-1">{activePhoto.caption}</p>
                )}
              </div>
              <span className="text-xs font-mono text-emerald-200/80">
                {(lightboxIndex ?? 0) + 1} / {filteredPhotos.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
