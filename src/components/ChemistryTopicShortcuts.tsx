import type { TopicMeta } from '@/content/types';
import { STUDY_PATH } from '@/lib/seo/curriculum';
import { CtaLink } from './CtaLink';

type ChemistryTier = 'ks3' | 'igcse';

const SHORTCUTS = {
  ks3: [
    {
      topicId: 'chem-mixtures-1',
      label: 'Separating mixtures',
      detail: 'Filtration, distillation and chromatography',
      ctaId: 'ks3_chemistry_mixtures',
    },
    {
      topicId: 'chem-changes-1',
      label: 'Chemical reactions & equations',
      detail: 'Physical changes, balanced equations and energy',
      ctaId: 'ks3_chemistry_reactions',
    },
    {
      topicId: 'chem-ion-tests-1',
      label: 'Testing for ions',
      detail: 'Flame, precipitate and gas tests',
      ctaId: 'ks3_chemistry_ion_tests',
    },
    {
      topicId: 'chem-acids-1',
      label: 'Acids, bases & pH',
      detail: 'Indicators, neutralisation and salts',
      ctaId: 'ks3_chemistry_acids',
    },
  ],
  igcse: [
    {
      topicId: 'chem-igcse-chemical-analysis',
      label: 'Chemical analysis & ion tests',
      detail: 'Chromatography, ion tests and gas tests',
      ctaId: 'igcse_chemistry_analysis',
    },
    {
      topicId: 'chem-igcse-acids-bases-salts',
      label: 'Acids, bases and salts',
      detail: 'Reactions, pH and salt preparation',
      ctaId: 'igcse_chemistry_acids',
    },
    {
      topicId: 'chem-igcse-formulae-equations',
      label: 'Formulae and chemical equations',
      detail: 'Formulae, balancing and ionic equations',
      ctaId: 'igcse_chemistry_equations',
    },
    {
      topicId: 'chem-igcse-organic-fuels',
      label: 'Organic fuels, alkanes & alkenes',
      detail: 'Saturated vs unsaturated hydrocarbons, cracking and bromine water',
      ctaId: 'igcse_chemistry_organic_fuels',
    },
  ],
} as const;

export function ChemistryTopicShortcuts({ tier, topics }: { tier: ChemistryTier; topics: TopicMeta[] }) {
  const shortcuts = SHORTCUTS[tier].flatMap((shortcut) => {
    const topic = topics.find((candidate) => candidate.id === shortcut.topicId);
    return topic ? [{ ...shortcut, topic }] : [];
  });
  if (shortcuts.length === 0) return null;

  const headingId = `${tier}-chemistry-shortcuts`;
  return (
    <section className="mb-6" aria-labelledby={headingId}>
      <h2 id={headingId} className="text-lg font-semibold text-gray-900 dark:text-gray-50 mb-3">
        Chemistry topic shortcuts
      </h2>
      <div className="grid sm:grid-cols-2 gap-2">
        {shortcuts.map((shortcut) => (
          <CtaLink
            key={shortcut.topicId}
            href={STUDY_PATH(shortcut.topic)}
            ctaId={shortcut.ctaId}
            className="min-h-11 flex flex-col justify-center px-3 py-2 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 hover:border-blue-300 dark:hover:border-blue-700 pressable"
          >
            <span className="text-sm font-semibold text-gray-900 dark:text-gray-50">{shortcut.label}</span>
            <span className="text-xs text-gray-500 dark:text-gray-400">{shortcut.detail}</span>
          </CtaLink>
        ))}
      </div>
    </section>
  );
}
