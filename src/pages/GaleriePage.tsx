import React from 'react';
import { GallerySection } from '../components/GallerySection';
import { PageHeader } from '../components/PageHeader';
import { APP_ROUTES } from '../data/routesMeta';
import { useRouter } from '../router/Router';
import { GalleryPhoto } from '../types';

interface GaleriePageProps {
  photos: GalleryPhoto[];
}

export const GaleriePage: React.FC<GaleriePageProps> = ({ photos }) => {
  const { navigate } = useRouter();

  return (
    <div className="page-enter">
      <PageHeader
        badge="Espace Galerie"
        title="Nos Séminaires & Formations en Images"
        description="Découvrez les moments forts de nos conférences, ateliers techniques, remises d'attestations et sessions intra-entreprises."
        breadcrumbs={[{ label: 'Galerie' }]}
      />

      <GallerySection
        photos={photos}
        onOpenAdminGallery={() => navigate(`${APP_ROUTES.admin}?tab=galerie`)}
      />
    </div>
  );
};
