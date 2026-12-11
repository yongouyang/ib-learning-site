import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { TIERS, STUDY_PATH, tierHubPath } from '@/lib/seo/curriculum';
import { subjectSeoName } from '@/lib/seo/meta';
import { metaForTierSubject, tierSubject, tierSubjectSummary, tierSubjects } from '@/lib/seo/hubs';
import { groupTopicsByStage } from '@/lib/topic-groups';
import InlineMath from '@/components/InlineMath';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { CtaLink } from '@/components/CtaLink';
import { ChemistryTopicShortcuts } from '@/components/ChemistryTopicShortcuts';

// Tier×subject hub (docs/seo-technical-plan.md §1.1, step S3): an index of the subject's
// KS3 topic study pages, grouped exactly like the subject page (year, then strand).
// Static params come from the registry-derived hub set, so the sitemap's /ks3/<subject>
// URLs and these routes can never disagree.

export function generateStaticParams() {
  return tierSubjects('ks3').map(({ subject }) => ({ subjectId: subject.id }));
}

export async function generateMetadata(props: { params: Promise<{ subjectId: string }> }): Promise<Metadata> {
  const { subjectId } = await props.params;
  return metaForTierSubject('ks3', subjectId) ?? {};
}

export default async function Ks3SubjectHubPage(props: { params: Promise<{ subjectId: string }> }) {
  const { subjectId } = await props.params;
  const hub = tierSubject('ks3', subjectId);
  if (!hub) notFound();
  const title = `${TIERS.ks3.label} ${subjectSeoName(hub.subject.name)}`;
  const groups = groupTopicsByStage(hub.topics);
  // Single-group hubs skip the group h2 (it would restate the h1), so card titles take the h2 slot to keep heading order sequential.
  const CardTitle = groups.length > 1 ? 'h3' : 'h2';

  return (
    <div className="max-w-3xl mx-auto px-4 py-6">
      <Breadcrumbs
        items={[
          { href: '/', label: 'Home' },
          { href: tierHubPath('ks3'), label: TIERS.ks3.label, hideOnMobile: true },
          { label: title },
        ]}
        currentAsHeading
      />
      <p className="text-base text-gray-600 dark:text-gray-400 mb-6">
        {tierSubjectSummary('ks3', subjectId, hub.topics.length)}
      </p>
      {subjectId === 'chemistry' && <ChemistryTopicShortcuts tier="ks3" topics={hub.topics} />}
      {subjectId === 'math' && (
        <section className="card p-4 mb-6 bg-blue-50/50 dark:bg-blue-950/50 border-blue-200 dark:border-blue-900" aria-labelledby="ks3-maths-tests">
          <h2 id="ks3-maths-tests" className="font-semibold text-gray-900 dark:text-gray-50 mb-1">Year 7 &amp; Year 8 maths tests</h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
            Choose your own topics or try an original 20-question paper. Review every answer and retry your mistakes.
          </p>
          <div className="grid sm:grid-cols-2 gap-2">
            {[
              { href: '/custom-test?year=7', label: 'Build a Year 7 test', ctaId: 'ks3_math_y7_custom_test' },
              { href: '/custom-test?year=8', label: 'Build a Year 8 test', ctaId: 'ks3_math_y8_custom_test' },
              { href: '/exams/math-y7/paper-1', label: 'Year 7 practice paper', ctaId: 'ks3_math_y7_paper' },
              { href: '/exams/math-y8/paper-1', label: 'Year 8 practice paper', ctaId: 'ks3_math_y8_paper' },
            ].map((link) => (
              <CtaLink
                key={link.href}
                href={link.href}
                ctaId={link.ctaId}
                className="min-h-11 flex items-center px-3 py-2 rounded-xl bg-white dark:bg-gray-900 border border-blue-100 dark:border-blue-900 text-sm font-semibold text-blue-700 dark:text-blue-300 hover:border-blue-300 dark:hover:border-blue-700 pressable"
              >
                {link.label}
              </CtaLink>
            ))}
          </div>
        </section>
      )}
      <div className="space-y-6">
        {groups.map((group) => (
          <section key={group.key} aria-label={group.label}>
            {groups.length > 1 && (
              <h2 className="text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400 mb-2">
                {group.label}
                <span className="ml-1.5 font-normal normal-case">({group.topics.length})</span>
              </h2>
            )}
            <div className="space-y-3">
              {group.topics.map((topic) => (
                <Link
                  key={topic.id}
                  href={STUDY_PATH(topic)}
                  className="card p-4 border-l-4 block hover:shadow-md pressable"
                  style={{ borderLeftColor: hub.subject.accentColor }}
                >
                  <CardTitle className="font-semibold text-gray-900 dark:text-gray-50 mb-1">{topic.title}</CardTitle>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    <InlineMath text={topic.description} />
                  </p>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
