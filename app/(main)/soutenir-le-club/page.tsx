import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Check, Heart } from 'lucide-react'

const campaignUrl =
  'https://www.helloasso.com/associations/cercle-d-echecs-spiceen/collectes/un-nouveau-cap-pour-le-cercle-d-echecs-spiceen'
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://echecs-lesepesses.fr'

export const metadata: Metadata = {
  title: 'Soutenir le club — Cercle d’Échecs Spicéen',
  description:
    'Aidez le Cercle d’Échecs Spicéen à financer du matériel et l’intervention d’un entraîneur. Chaque don contribue à développer les échecs aux Epesses.',
  alternates: {
    canonical: `${siteUrl}/soutenir-le-club`,
  },
  openGraph: {
    title: 'Soutenir le Cercle d’Échecs Spicéen',
    description:
      'Participez à notre campagne de dons pour franchir un nouveau cap et développer les échecs aux Epesses.',
    url: `${siteUrl}/soutenir-le-club`,
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'Soutenir le Cercle d’Échecs Spicéen',
      },
    ],
  },
}

const projects = [
  'Un échiquier électronique connecté pour projeter les parties',
  'Cinq jeux d’échecs en bois',
  'Un vidéoprojecteur adapté aux cours et aux compétitions',
  'L’intervention d’un entraîneur pendant une année',
]

export default function SoutenirLeClubPage() {
  return (
    <>
      <section className="bg-club-dark py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-club-gold text-xs font-semibold tracking-[0.2em] uppercase mb-3">
            Campagne de dons
          </p>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div>
              <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight mb-6">
                Aidez le Cercle d’Échecs Spicéen à franchir un nouveau cap !
              </h1>
              <p className="text-gray-300 text-lg leading-relaxed mb-8">
                Depuis sa création en mars 2026, le club grandit grâce à l’énergie de ses
                joueurs, de ses bénévoles et de ses partenaires. Aujourd’hui, nous lançons
                une campagne pour mieux équiper le club et accompagner sa progression.
              </p>
              <div className="flex flex-col sm:flex-row sm:items-center gap-5">
                <a
                  href={campaignUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-club-gold text-white font-semibold rounded-lg hover:bg-amber-600 transition-colors"
                >
                  <Heart size={18} aria-hidden="true" />
                  Faire un don sur HelloAsso
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
                <p className="text-gray-300 text-sm">
                  <span className="block text-white font-semibold">Objectif : 3 400 €</span>
                  Chaque don compte.
                </p>
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden bg-black shadow-2xl ring-1 ring-white/10">
              <video
                className="block w-full max-h-[70vh] object-contain"
                controls
                autoPlay
                muted
                playsInline
                preload="metadata"
                aria-label="Vidéo de présentation de la campagne de dons du Cercle d’Échecs Spicéen"
              >
                <source src="/appel-au-don.mp4" type="video/mp4" />
                Votre navigateur ne peut pas lire cette vidéo. Vous pouvez tout de même
                découvrir la campagne et faire un don sur HelloAsso.
              </video>
              <p className="px-4 py-2 text-center text-xs text-gray-300">
                La vidéo démarre sans son. Vous pouvez l’activer avec les commandes du lecteur.
              </p>
              <p className="px-4 pb-3 text-center text-xs text-gray-400">
                Musique : <a href="https://www.silvermansound.com/free-music/moments" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-white">« Moments » de Shane Ivers</a>
                {' '}— <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-white">licence CC BY 4.0</a>.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <p className="text-club-gold text-xs font-semibold tracking-[0.2em] uppercase mb-2">
                Un club qui avance
              </p>
              <h2 className="font-serif text-3xl font-bold text-club-dark mb-5">
                Une belle dynamique, de nouveaux projets
              </h2>
              <p className="text-club-gray leading-relaxed mb-6">
                Après deux tournois non homologués ayant réuni 32 puis 46 participants, le
                club a organisé son premier tournoi homologué : 57 joueurs et 8 clubs
                vendéens étaient au rendez-vous. Le Cercle intervient également dans une
                école et a déjà formé un arbitre et un animateur pour accompagner son
                développement.
              </p>
              <p className="text-club-gray leading-relaxed">
                Votre soutien nous aidera à proposer de meilleures conditions de jeu,
                d’apprentissage et de compétition aux Epesses et dans le Bocage vendéen.
              </p>
            </div>

            <div className="bg-club-card rounded-2xl p-6 sm:p-8">
              <h2 className="font-serif text-2xl font-bold text-club-dark mb-6">
                Votre don contribuera à financer
              </h2>
              <ul className="flex flex-col gap-4">
                {projects.map((project) => (
                  <li key={project} className="flex items-start gap-3 text-club-gray">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber-100 text-club-gold">
                      <Check size={15} aria-hidden="true" />
                    </span>
                    <span className="leading-relaxed">{project}</span>
                  </li>
                ))}
              </ul>
              <a
                href={campaignUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2 text-club-gold font-semibold hover:gap-3 transition-all"
              >
                Participer à la collecte <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-amber-50 py-12 sm:py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-club-dark mb-4">
            Un don, un partage : chaque geste nous aide
          </h2>
          <p className="text-club-gray leading-relaxed mb-6">
            Le club a obtenu un rescrit fiscal. Les dons ouvrent droit, pour les
            particuliers imposables éligibles, à une réduction d’impôt de 66 %, dans les
            limites prévues par la loi. Ainsi, un don de 100 € peut représenter un coût
            réel de 34 € après réduction fiscale, selon la situation du donateur.
          </p>
          <p className="text-club-gray mb-8">
            Vous ne pouvez pas participer financièrement ? Partager cette campagne nous
            aidera déjà beaucoup.
          </p>
          <a
            href={campaignUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-club-gold text-white font-semibold rounded-lg hover:bg-amber-600 transition-colors"
          >
            <Heart size={18} aria-hidden="true" />
            Soutenir la campagne sur HelloAsso
            <ArrowRight size={16} aria-hidden="true" />
          </a>
          <p className="mt-5 text-xs text-club-gray">
            HelloAsso s’ouvrira dans un nouvel onglet.
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-block text-sm text-club-gray underline underline-offset-4 hover:text-club-dark"
          >
            Une question ? Contactez le club.
          </Link>
        </div>
      </section>
    </>
  )
}
