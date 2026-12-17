# Content gap roadmap — the improvement room beyond backlogs A–E

**Measured 2026-11-03** on `develop` (303 topics / 5,100 MC questions / 46 paper sets), by
reading `src/content/data/**` directly. This doc is the multi-iteration programme view:
`docs/content-backlog-review.md` §2's five backlogs (A–E) are all **closed**, and what
remains is not debt but *headroom* — coverage the product has not grown into yet. Each gap
below is sized from the corpus, with options and a recommended iteration order. Nothing here
is a defect; the gates are green (`validate:content`, `audit:content` 0/0, leak gate HARD).

Read alongside `docs/CONTENT_STYLE.md` (authoring standard), `docs/igcse-pilot-plan.md` /
`docs/igcse-wave2-plan.md` (the wave mechanics this programme reuses), and
`docs/content-backlog-review.md` (the closed backlogs and their audit trail).

---

## 0. Corpus snapshot (the baseline every iteration moves)

| | Count | Note |
|---|---|---|
| Topics | **303** | every one at the 7 notes / 12 flashcards / 15 questions standard — **0 below it** |
| Stage split | **ks3 197 (65%) · igcse 74 (24%) · dp 32 (11%)** | IGCSE spans math, English, biology, chemistry and physics |
| MC questions | **5,100** | every question difficulty-tagged; bands remain relative to the topic |
| Fresh variants on retake | **303 / 303** | generators, authored variant groups, or flashcard-match drills |
| Paper sets | **46 across 19 courses** | 11 courses × 2; eight courses × 3 |
| Figures | **528 SVGs / 547 illustrated notes** | 303/303 topics illustrated; the 20-topic pilot has 3 figures per selected topic |

Per-subject (topics / stages covered):

| subject | topics | stages | variant mechanism |
|---|---|---|---|
| math | 104 | ks3+igcse+dp | generators + variant groups |
| english | 44 | ks3+igcse | flashcard-match drill only |
| chinese | 20 | ks3 | flashcard-match drill only |
| biology | 30 | ks3+igcse | generators + flashcard-match |
| physics | 28 | ks3+igcse | generators + variant groups + flashcard-match |
| chemistry | 31 | ks3+igcse | generators + variant groups + flashcard-match |
| german | 13 | ks3 | flashcard-match drill only |
| ict | 12 | ks3 | flashcard-match drill only |
| history | 11 | ks3 | flashcard-match drill only |
| geography | 10 | ks3 | flashcard-match drill only |

---

## Gap 1 — Stage skew beyond the first IGCSE subject wave

**Status: IGCSE wave 3 CLOSED (2026-10-23); first Biology wave-2 pair CLOSED
(2026-10-28); targeted Chemistry wave CLOSED (2026-11-03); Biology gas-exchange,
respiration and excretion wave CLOSED (2026-12-17).** Physics 0625, Chemistry 0620,
Biology 0610 and English 0500 have dedicated topics, hubs, diagnostics and papers. Biology
covers the previously unhoused Extended digestion and inheritance/selection objectives;
Chemistry now has Periodic Table, formulae/equations and chemical-analysis homes plus its
bounded acids/metals Extended tails. DP remains math-only by design until demand justifies more.

**Remaining size options:**
- Close the subject-specific gaps deferred by `docs/igcse-wave3-plan.md` §4, one subject at
  a time, verifying that each new topic adds exam-level depth rather than repeating KS3.
- DP beyond math (e.g. DP Physics/Biology): larger, later — DP has less search demand than
  IGCSE and the AA/AI pair already anchors the tier.

**Iteration shape:** one subject per wave. Science subjects map onto existing KS3 topics as
prerequisites; English remains skills-assessed rather than topic-syllabused.

## Gap 2 — Illustration density: 243 topics sit at the 1-figure floor

**Measured:** the 20-topic / 40-figure math + English pilot is complete and every new SVG
has been visually reviewed. That leaves **243 topics at the floor**: math 94, english 34,
biology 17, chemistry 15, physics 17, chinese 20, german 13, ict 12, history 11 and
geography 10. The full "1 per note" alternative remains rejected as a single job.

**Right-sized iteration:** do not automatically expand the pilot. First ship it, observe
use, and keep any later pass targeted to the 2–3 notes per topic where a figure teaches
most. The remaining math/English pool is 128 topics; the other non-science floor is 66
topics, and the one-figure IGCSE science leaves are included in the 49-topic science floor.
Language subjects keep the poster-style exception (backlog review §2.B).

## Gap 3 — Paper depth: premium exhausts at set 2

**Measured:** 11 of 19 courses still have exactly 2 sets. The first batch added set 3 to
`phys-igcse`, `chem-igcse` and `bio-igcse`; the demand-led 2026-10-30 batch adds it to
`math-y8`, `math-dp-ai`, `chin-ks3` and `germ-ks3` (80 marks total). Free-response remains
the highest-value premium surface (AI-marked), and the thinnest.

**Iteration shape:** 11 further set-3 opportunities remain, at 8 questions / 20 marks /
`marks === markscheme.length`, weighted toward under-assessed course topics. Do not author
them as one blanket batch: low current paper usage means discovery and learner value should
be checked first. New set wording must not collide with free-corpus explanations *or vice
versa* — the leak gate treats a shared 48-char window as a leak in either direction.

## Gap 4 — Non-math practice variety: flashcard-match is a recall drill, not a skill

**Measured:** the six generator-less subjects (english, chinese, german, ict, history,
geography = 110 topics) get retake freshness from `flashcard-match` only — term/definition
recall over the topic's own deck. Essay craft, source analysis, map skills, and spoken
English are unmechanized *by design* (backlog review §2.C), so the gap is narrower than it
looks: what is actually missing is **authored variant groups** in those subjects (the
mechanism that closed C for the 26 non-parameterizable math/chem/phys topics).

**Size:** ~26–30 questions per topic × 77 non-language topics — the single largest item
here in authoring hours. **Recommendation: do not do this as a blanket programme.** Do it
per-subject *after* that subject's IGCSE wave lands, when the topics are being re-read
anyway; languages are the standing exception (vocab drilling IS the skill).

## Gap 5 — Difficulty calibration: SETTLED, recorded to stop re-litigation

The 2026-09-19 ruling (backlog review §5.1, `CONTENT_STYLE.md` "How to read the bands",
commit `39e36b6`) stands: the bands are **relative to the topic**, the ramp is enforced by
`audit:content` + `STANDARD_MIX`, all `hard` tags stand, no gate or mix changes. The
"open decision: difficulty-tag ruling" line in recent PROGRESS entries is **stale** — the
decision was taken; only the doc references lingered. No work item here.

---

## Usage reassessment (2026-10-28)

Read-only production analytics was queried directly for 2026-09-29…2026-10-28 and the prior
90-day window. The sample is small and includes some testing, so these are directional
signals, not robust conversion rates. In the last 30 days: **147 total events** across all
tracked hosts, **121 production-host events**, **13 quiz starts / 2 completions**, **0 paper
page views**, and **0 recorded views of the new IGCSE science topics**. The 90-day aggregate
has 109 quiz starts / 7 completions, 7 paper-page views and 27 DP-maths page views. By
subject, maths has 42 starts / 0 completions and mixed review 42 / 0; German has 16 / 5 and
Chinese 5 / 2. Starts and completions can cross the window boundary and test traffic may be
uneven, so do not treat these as true cohort conversion rates. Search Console was unavailable
(no connected browser session); impressions, CTR and query-level demand remain unmeasured.

**Demand-led set-3 selection (2026-10-30):** the refreshed 90-day production raw-event window
(2026-08-01…2026-10-30) contains four `math-y8-set-1` starts across three sessions on
2026-10-29 — the only direct paper-start signal among eligible courses. DP AI has 20 relevant
page views and two integration-quiz starts; Chinese has four pinyin-quiz starts and one 16/16
completion; German has two family/home-quiz starts, one 13/16 completion and two completed
flashcard sessions. These signals selected `math-y8`, `math-dp-ai`, `chin-ks3` and `germ-ks3`.
They remain small, session-clustered and potentially test-contaminated, not evidence of market
size or paid conversion.

## Round 1 evidence review (2026-12-10)

Read-only production analytics (11 Nov–10 Dec) found **21 attempt-linked journeys plus one legacy group**. Of the linked attempts, **12 answered question 1 and 6 completed**; topic-page quizzes were 2/5 first answers and 1/5 completions, custom tests 5/10 and 2/10, vocabulary quizzes 5/6 and 3/6. These are **not cohort conversion rates**: all 21 attempts sit in just **three sessions**, the five no-answer maths custom-test starts share one session, and every linked attempt is desktop-classified. Custom-test events also use only `topicId: "custom-test"`, so the actual source topic of an unanswered or incorrect question is unavailable. Do not rank content defects from these numbers; add bounded source-topic detail and accumulate more independent sessions first.

The 90-day production stream contains one AI-help request, rejected as `login_required`, and no successful AI-help or AI-marking events. The synthetic live baseline and its marking-variance findings are recorded in `docs/ai-feedback.md`; there is no real-user helpfulness, retry-outcome or cost verdict yet.

**Round 1 follow-up implemented (2026-12-10):** AI marking now requires shown M-method working and enforces nearest-preceding-M dependencies for A marks; repeatable live marking cases, provider JSON repairs, math-notation normalisation and non-revealing hint prompts address every observed baseline failure class. Custom-test starts/answers carry optional bounded source-topic IDs, and the funnel reports independent sessions plus per-topic first-answer/correctness counts. Discovery work stayed on existing surfaces: chemistry hub copy plus four reviewed topic descriptions target the measured query clusters, `/ks3/math` adds analytics-tagged Year 7/8 custom-test and paper links, `/custom-test?year=7|8|9` preselects the requested year, and `/exams` copy names those assessment routes. No topic, question or paper counts changed. Deployment and fresh usage/Search Console measurement are the next evidence gate; they do not justify another authoring wave by themselves.

Search Console is now connected. For **9 Sep–8 Dec 2026**, Web search reports **19 clicks / 1.13K impressions / 1.7% CTR / average position 27.1**. Non-exclusive query groupings over all 148 visible queries: chemistry **75 queries / 173 impressions**, maths **36 / 56**, DP/IB **17 / 38**, biology **14 / 25**, ICT **5 / 24**. Assessment-intent wording (test/exam/assessment/paper/quiz/worksheet/question/diagnostic/mock) accounts for **67 queries / 110 impressions**. The largest query is `igcse chemistry` (**42 impressions, 0 clicks, position 64.1**); repeated long-tail demand clusters around ion tests, separation, chemical reactions and Year 7/8 maths assessment. This favours improving discovery and query fit of **existing** chemistry and assessment pages, not another automatic topic or paper wave. It does not establish market size or paid demand.

## Round 2 Chemistry targeted pass (2026-12-11)

Implemented locally as a separate, unreleased batch: `/ks3/chemistry` and `/igcse/chemistry` each gained four `CtaLink` shortcuts to existing topics matching the measured query clusters, with stable per-topic `cta_clicked` IDs. Corrected `chem-mixtures-1` so its notes, caption, quiz explanation and SVG no longer claim that crystallisation collects or preserves the solvent; clarified the distinct acidification reasons in `chem-ion-tests-1` and `chem-igcse-chemical-analysis`. No topics, questions or paper sets were added, and the curated course order is unchanged.

Next: release this batch separately, then use `npm run analyze:funnel` (`ctaClicks` plus source-topic buckets) and fresh Search Console page/query data to compare behaviour with the Round 1 baseline. Do not infer a content gap or launch another Chemistry wave from CTA counts alone.

## Round 1 evidence refresh and Round 3 expansion assessment (2026-12-16)

The 30-day production funnel contains **325 attempts / 307 sessions**, but only **eight sessions** have an answer, completion, exam, AI-success or login event. The 308 topic-page starts produced two first answers and one completion; generic browser user agents and zero `crawlerEventsExcluded` mean the raw increase is not a learner-demand baseline. The four exam starts were `math-y8` ×2, `math-y7` ×1 and `chin-ks3` ×1, alongside three diagnostic starts. Year 8 already has its demand-led set 3, so this does not support another paper batch. PROD has no CTA events because the tracked Chemistry shortcuts remain DEV-only. AI evidence is unchanged: one December 8 help request failed `login_required`, with no successful production help or marking events.

Search Console for **15 Sep–14 Dec** reports **21 clicks / 1.23K impressions / 1.7% CTR / average position 27.9** across 156 queries. `igcse chemistry` remains the largest visible query (**51 impressions, 0 clicks**); `unsaturated meaning in chemistry igcse` entered the top ten (**5 impressions**), while `maths test year 7` earned one click. RUM remains automation-heavy: TTFB **n=793, p50/p75 871/962 ms**; the navigation-timing subset (**n=695**) places p50 request time at **804 ms**. This does not localise a real-user performance defect.

**Round 3 decisions:** keep Biology 0610 at the assessment/planning stage; its deferred §11–13, §16 and §19–20 scope has no fresh usage or search lead over Chemistry. Add no paper set 3 and no blanket illustration or authored-variant wave from this sample. Reassess after the crawler/CTA release reaches PROD and accumulates independent learner sessions.

## Round 2 organic Chemistry query-fit follow-up (2026-12-16)

Retitled `chem-igcse-organic-fuels` to name saturated and unsaturated hydrocarbons explicitly, and revised its existing IGCSE hub shortcut to surface the same distinction plus the bromine-water test. The topic already teaches and assesses the queried concept, so no new topic, question or paper was added. The stable CTA id is unchanged for before/after measurement.

## Round 4 production release and measurement baseline (2026-12-17)

Promoted `1d5e4d0` through PROD CI/CD 50082970317. Live checks confirmed the organic Chemistry title/copy and four tracked IGCSE shortcuts, 403s for `meta-webindexer` on pages and APIs, readable robots and 200s for Googlebot/Applebot/Facebook previews. Current CloudFront S3 logs are arriving with the explicit cookie-free field list. The pre-release 30-day RUM baseline is TTFB n=816, p50/p75 868/959 ms; the navigation-timing subset has request time n=718, p50 802 ms. It still has `crawlerEventsExcluded: 0`, so it is a comparison baseline, not an optimisation mandate. Collect independent post-release CTA, source-topic, AI and Search Console evidence before another discovery/performance wave.

## Round 6 Biology 0610 gas exchange, respiration and excretion (2026-12-17)

The fresh 30-day funnel had 342 attempts across 316 sessions but only 15 first answers and 9 completions, still too few independent learning sessions to select another paper or Chemistry wave. This release therefore uses the explicit curriculum-coverage evidence instead: a coherent, bounded §11–13 gap that does not require instant post-promotion Chemistry data. The official Cambridge 0610 2026–2028 PDF was checked directly for every included objective (11.1.1–11, 12.1.1–2, 12.2.1–3, 12.3.1–7 and 13.1.1–9). All three topics mix Core and Supplement, so none carries a topic-level `level` tag.

Added `bio-igcse-gas-exchange`, `bio-igcse-respiration` and `bio-igcse-excretion` at the full 7-note / 12-flashcard / 15-question standard, with three reviewed original SVGs and pedagogical placement between circulation and coordination. Registry totals are now 307 topics / 5,257 questions / 46 paper sets. No paper set or DP content was added. Remaining Biology reproduction, ecology, disease/drugs and biotechnology coverage stays evidence-gated.

## Targeted IGCSE wave — Chemistry 0620 (implemented 2026-11-03)

**Implementation result:** added all three topics at the full standard with one reviewed SVG
each; added two Extended notes and five questions to acids/bases/salts and two Extended notes
and four questions to metals. `chem-states-1` needed no change because it already housed the
four deferred Supplement objectives. Authored variant groups were confined to the new/reviewed
topics. A fresh production query for 2026-10-04…2026-11-03 found zero Chemistry or Biology
events, so it did not alter the subject decision. Registry totals are now 303 topics / 5,100
questions / 46 papers, with 434 indexable URLs. No paper set or DP content was added.

**Decision: Chemistry before Biology.** Neither subject has a measured demand lead: the
2026-10-28 analytics review found zero views of the new IGCSE science topics, the later
paper-start signal belonged to maths/languages, and Search Console query data remains
unavailable. Do not present this as evidence that Chemistry is more popular. Chemistry wins
on syllabus value and bounded scope: the deferred periodic-table, chemical-analysis and
formulae/equations objectives supply distinct exam skills across Core and Extended, whereas
Biology's remaining gaps form a much larger second wave and its two highest-priority
unhoused Extended topics were already added on 2026-10-28. Reassess if fresh Search Console
or production data shows a clear Biology lead before authoring starts.

### Scope and sequence

1. **Phase 0 — evidence and syllabus check.** Refresh production subject/topic events and
   obtain Search Console queries if access is available; record the window and test-traffic
   caveats. Verify every objective and Core/Supplement badge against the official Cambridge
   0620 2026–2028 PDF. If Biology now has a material demand lead, stop and re-decide rather
   than treating this plan as a commitment.
2. **Phase A — three new topics.** Author `chem-igcse-periodic-table`,
   `chem-igcse-chemical-analysis` and, only if the PDF check confirms enough unhoused Core
   material, `chem-igcse-formulae-equations`. Use the normal 7 notes / 12 flashcards / 15
   questions standard, distinct exam-level treatment rather than KS3 repetition, original
   illustrations where they teach the skill, and pedagogical placement in `order.json`.
3. **Phase B — bounded existing-topic review.** Resolve the four states-of-matter Supplement
   objectives by extending `chem-states-1` or the most appropriate IGCSE host; close the
   acids/metals Extended tails in their existing IGCSE topics. During only these rereads and
   the three new-topic reviews, replace weak one-off MC stems with authored `variantOf`
   groups where another genuinely distinct question improves retrieval or application. No
   corpus-wide variant quota, no new blanket variant-authoring programme, and no singleton
   groups.
4. **Phase C — integrate and verify.** Regenerate the registry; compute count churn from the
   actual topic/paper totals; re-derive every numeric key by hand; rotate correct options;
   check wording against both free and premium corpora. Run the full content, illustration,
   unit, static-build/leak, sitemap and one-project-at-a-time e2e gates. Capture mobile and
   desktop study/quiz states for changed content; waive only the chrome-specific review if
   no app/component changes are needed.

**Exit criteria:** all selected 0620 objectives have an explicit topic home and level tag;
new and reviewed questions are syllabus-correct with no duplicated KS3 treatment; all gates
pass; the wave is committed and promoted separately. No new paper set is included—the two
set-3 batches need evaluation first. Biology is the next IGCSE candidate, prioritising gas
exchange/respiration/excretion, reproduction and ecology only when its own evidence-backed
wave is planned. DP sciences and further 0580 maths remain deferred until demand improves.

## Recommended iteration order

| # | Item | Size | Why first / what it depends on |
|---|---|---|---|
| 1 | **Deploy the Round 1 fixes, then collect attributed funnel and real AI usage** | deployment + measurement | Calibration, source-topic funnels and discovery changes are implemented; fresh independent sessions remain the evidence gate |
| 2 | **Evaluate the existing-chemistry and Y7/Y8 assessment changes before more content** | CTA/funnel + Search Console review | Compare query fit, CTA use and first-question behaviour before selecting Round 2 topics |
| 3 | **Ship and evaluate the current illustration pilot** | 20 topics / 40 figures, done | All figures reviewed; expand only if the live pilot proves useful |
| 4 | **Evaluate the two set-3 batches before another** | usage review | 11 courses remain, but current paper usage is too low to justify a blanket programme; require fresh demand evidence |
| 5 | **Biology 0610 §11–13 CLOSED; assess remaining coverage only after fresh evidence** | three topics shipped 2026-12-17 | Gas exchange, respiration and excretion used explicit syllabus evidence; reproduction, ecology, disease/drugs and biotechnology still require their own case |
| 6 | DP sciences / further 0580 maths waves | open | Deferred: query evidence now exists, but the small signals do not justify a new coverage wave |

**Standing rules for every iteration:** one subject per wave; Phase-0-style validator
hardening first if the wave introduces a new defect class; the count-churn checklist
(`igcse-wave2-plan.md` §7 + AGENTS.md) is computed at integration time, never trusted from
memory; every numeric answer key is re-derived by hand; `correctIndex` rotated across all
four positions; UX pass waived only for content-JSON-only changes, with the waiver reason
recorded in PROGRESS.md.
