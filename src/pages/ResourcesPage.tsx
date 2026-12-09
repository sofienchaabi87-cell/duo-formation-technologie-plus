import React from 'react';
import { ArrowRight, BookOpen, FileCheck2, Snowflake, Users } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { APP_ROUTES } from '../data/routesMeta';
import { Link } from '../router/Router';

const RESOURCE_LINKS = [
  {
    icon: FileCheck2,
    title: 'Préparer un projet de formation financé par la TFP',
    description:
      'Clarifiez les besoins de vos équipes, les formations visées et les pièces à réunir avec l’accompagnement TFP de DUO.',
    label: 'Découvrir la méthode TFP',
    to: APP_ROUTES.methode,
  },
  {
    icon: Snowflake,
    title: 'Fluides frigorigènes à faible PRG et froid industriel',
    description:
      'Retrouvez les thèmes abordés dans le séminaire dédié : choix des fluides, sécurité des installations et efficacité énergétique.',
    label: 'Voir le séminaire froid',
    to: '/seminaires/froid-fluides-faible-prg',
  },
  {
    icon: Users,
    title: 'Choisir entre formation inter et intra-entreprise',
    description:
      'Comparez les formats du catalogue selon le nombre de participants, les besoins métiers et le contexte de vos équipes.',
    label: 'Parcourir les formations courtes',
    to: APP_ROUTES.catalogueFormations,
  },
  {
    icon: BookOpen,
    title: 'Organiser un séminaire professionnel',
    description:
      'Découvrez l’offre d’organisation clé en main, de la préparation du programme à la coordination de l’événement.',
    label: 'Voir l’offre séminaire',
    to: '/services/organisation-seminaire-cle-en-main',
  },
];

export const ResourcesPage: React.FC = () => (
  <div className="page-enter">
    <PageHeader
      badge="Ressources & Guides"
      title="Ressources pratiques pour la formation en entreprise"
      description="Repères et informations pour préparer vos formations, séminaires et démarches TFP en Tunisie. Pour toute règle de financement, vérifiez les conditions en vigueur auprès des organismes officiels."
      breadcrumbs={[{ label: 'Ressources' }]}
    />
    <section className="py-14 lg:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {RESOURCE_LINKS.map(({ icon: Icon, title, description, label, to }) => (
            <article key={to} className="rounded-3xl border border-emerald-950/10 bg-[#F7FAF7] p-6 sm:p-8">
              <Icon className="w-7 h-7 text-[#65B32E] mb-5" aria-hidden="true" />
              <h2 className="text-xl font-extrabold text-[#073317]">{title}</h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-gray-700">{description}</p>
              <Link to={to} className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#073317] hover:text-[#65B32E]">
                {label}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </article>
          ))}
        </div>
        <div className="mt-10 rounded-3xl bg-[#073317] p-6 sm:p-8 text-white">
          <h2 className="text-xl font-extrabold">Vous préparez un plan de formation ?</h2>
          <p className="mt-2 text-sm sm:text-base text-emerald-50/90">
            DUO peut vous aider à identifier les besoins et à étudier les formats adaptés à votre entreprise.
          </p>
          <Link to={APP_ROUTES.contact} className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#8ED448] px-5 py-3 text-sm font-bold text-[#073317]">
            Contacter DUO
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  </div>
);
