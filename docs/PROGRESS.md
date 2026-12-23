# IBLearn Progress Log

> Append-only journal of work sessions. **Newest entry at the top.**

---

## 2026-12-23 — Patch parse5 and selector-parser vulnerabilities
Git HEAD: `389dc50` (develop, tree dirty: dependency fix + prior progress entry)
Done: diagnosed nightly 51302784961: OSV failed on parse5 8.0.1 and postcss-selector-parser 7.1.6; Semgrep passed. Updated the lockfile to parse5 8.1.1/entities 9.0.0 and postcss-selector-parser 7.2.1 via a ^7.1.8 override; no ignores. Updated osv-scanner.toml and AGENTS.md history.
Verified: npm ci; OSV 2.5.0 no issues; Semgrep 0; registry/content 0/0; illustrations/layout; 1895 unit; lint 0 errors (35 baseline); 11 Lambda bundles; parse5 low-surrogate and selector parsing checks. Static 439 URLs / 1,189 pages + sitemap/leak PASS; Desktop 168/4 skipped, iPhone 155/17, iPad 156/16, journeys 322 PASS.
Next: commit/push this dependency fix when requested and confirm CI/nightly OSV goes green; continue post-release Chemistry CTA, source-topic, AI and Search Console evidence plus cleaner RUM and the premium legal chain.
Notes: dependency/history changes only; UX review not applicable. No local Terraform apply or production writes. Prior PROGRESS.md edits preserved.

---

## 2026-12-18 — Round 4 production release and Round 6 Biology 0610 wave
Git HEAD: `389dc50` (develop + main, tree clean before this entry)
Done: Round 4 promoted `1d5e4d0` through PROD CI/CD 50082970317; organic Chemistry copy/CTAs, crawler blocking and cookie-free CloudFront S3 logging verified live. Round 6 added `bio-igcse-gas-exchange`, `bio-igcse-respiration` and `bio-igcse-excretion` with 7 notes / 12 flashcards / 15 questions and one reviewed SVG each; registry is 307 topics / 5,257 questions / 46 papers. Released through DEV CI/CD 50092039981 and PROD CI/CD 50095367927.
Verified: Round 6 registry/content 0/0, illustrations/layout, 1895 unit, tsc, lint 0 errors (35 baseline), Semgrep/OSV, 11 Lambdas. Static 439 URLs / 1,189 pages + sitemap/leak/link PASS; Desktop 168/4 skipped, iPhone 155/17, iPad 156/16, journeys 322 PASS. Nine new-topic 320px pages and eight light/dark UX shots PASS. DEV/PROD serve `389dc50`; all new surfaces/images and health topicCount 307 PASS.
Next: collect independent post-release Chemistry CTA, source-topic, AI and Search Console evidence plus cleaner RUM; assess remaining Biology reproduction/ecology/disease coverage only with fresh evidence; continue the premium legal chain.
Notes: Round 6 used explicit 0610 §11–13 coverage because 342 attempts/316 sessions yielded only 15 first answers/9 completions. All three topics mix Core/Supplement and have no level tag. RUM baseline: TTFB n=816 p50/p75 868/959 ms, request n=718 p50 802 ms, with 0 crawler exclusions pre-release. UX chrome review waived for content/SVG-only changes; figures were simplified after mobile capture. Initial one-worker journey stopped at 13/322 without failures, then the CI-standard four-worker run passed. Two custom overflow h1 waits timed out; final HTTP-200 + scrollWidth sweep passed 9/9. No local Terraform apply.

---

## 2026-12-17 — Patch vulnerable semver and Vite dependencies
Git HEAD: `707b0ab` (develop, tree dirty: dependency lockfile + prior progress entry)
Done: diagnosed CI 49826432320: build, browser, illustration and Semgrep jobs passed; OSV failed on semver 6.3.1/7.8.5 and blocked DEV. Updated `package-lock.json` to semver 6.3.2/7.8.6 and Vite 8.4.4, also fixing the newer GHSA-p4f5-76q4-ffq7; recorded the scan history in `osv-scanner.toml`.
Verified: `npm ci`, registry, content 0/0, illustrations/layout, 1895 unit, production build, 11 Lambda bundles, lint 0 errors (35 baseline), Semgrep/OSV and internal-link audit PASS. Static 436 URLs / 1,180 pages + sitemap/leak PASS. Static Desktop 168 passed / 4 skipped, iPhone 155/17, iPad 156/16, journeys 319 PASS.
Next: commit/push this dependency fix when requested and rerun DEV CI; after deployment smoke the organic Chemistry hub/study copy, then collect clean independent CTA, source-topic, AI and RUM evidence.
Notes: npm hit the documented Arborist `edgesOut` defect; the established `--legacy-peer-deps` update + plain install workaround succeeded. No application source/content changes, production writes or local Terraform apply. Prior PROGRESS.md edits preserved.

---

## 2026-12-16 — Rounds 1–3 evidence and organic Chemistry query fit
Git HEAD: `a8ebfbf` (develop, tree dirty: Round 2 copy + evidence/roadmap entries)
Done: reviewed 30-day production funnels, AI events, assessment use, RUM and 15 Sep–14 Dec Search Console. Retitled `chem-igcse-organic-fuels` and revised its hub shortcut for saturated/unsaturated hydrocarbon intent; stable CTA id and all content counts unchanged. Recorded Round 3 decisions in `content-gap-roadmap.md`: Biology remains scoped, with no new paper, blanket illustration or variant wave supported by this sample.
Verified: registry, content 0/0, illustrations/layout, 1895 unit, tsc, lint 0 errors (35 baseline), static 436 URLs / 1,180 pages + sitemap/leak PASS. Static Desktop 168 passed / 4 skipped, iPhone 155/17, iPad 156/16, journeys 319 PASS. 147-page 375px overflow PASS; eight mobile/desktop light/dark UX shots reviewed with no findings/waivers. CI 49826432320: build, Semgrep, all browser/journey and illustration jobs PASS; OSV failed on dev-only semver 6.3.1/7.8.5 (GHSA-rfgr-cjwv-66j6), so deploy-dev was skipped and DEV remains `a8ebfbf`.
Next: patch semver to 6.3.2/7.8.6, verify OSV, push and rerun DEV CI; after deployment smoke the organic Chemistry hub/study copy, then collect clean independent CTA, source-topic, AI and RUM evidence before selecting another content or performance wave.
Notes: commit `707b0ab` was pushed; OSV is the only failed CI job and predated this push in the nightly scan. Only eight 30-day sessions showed meaningful activity; four exam starts do not justify another set-3 batch, and production AI still has no successful interaction. Raw funnel/RUM growth remains automation-heavy. Read-only production queries only; no production writes or local Terraform apply. Prior PROGRESS.md edits preserved.

---

## 2026-12-15 — DEV crawler blocking and v2 log delivery verified
Git HEAD: `a8ebfbf` (develop, tree clean before this entry)
Done: deployed the logging-v2 fix through DEV CI/CD 49323484099. Live `meta-webindexer` requests receive 403 on pages and APIs; robots stays readable, Googlebot/Applebot/Facebook previews return 200. CloudWatch now delivers real CloudFront logs to the private DEV S3 bucket.
Verified: all CI gates, Terraform apply, smoke and live SEO PASS; DEV serves `a8ebfbf`. Two real log objects (38,044 and 7,001 bytes) contain blocked `/login`, quiz, `/` and `/api/auth/me` requests, with no `cs(Cookie)` field. 1895 unit, tsc, lint 0 errors (35 baseline) passed before push.
Next: promote `a8ebfbf` to main when requested and apply the same smoke/log verification to PROD. Observe cleaner real-user RUM; resume Chemistry and AI-quality work.
Notes: the 15-minute watcher initially used invalid JMESPath `Size>0`; corrected to `Size > 0`, which found the delivered files. That timeout was not a delivery failure. No local apply or production-data writes.

---

## 2026-12-14 — Fix CloudFront logging in the Hong Kong region
Git HEAD: `96c21b8` (develop, tree dirty: logging-v2 fix)
Done: diagnosed DEV CI/CD 49314187086: legacy CloudFront S3 logging rejected both distributions because legacy logging does not support opt-in `ap-east-1`; ACL and IAM checks were valid. Replaced it with standard logging v2 CloudWatch delivery source/destination/link in `us-east-1`, source-scoped S3 write policy, explicit cookie-free fields, provider aliases and delivery smoke checks.
Verified: 1895 unit; tsc; lint 0 errors (35 baseline); Terraform fmt/validate; seven crawler tests. Live `describe-configuration-templates` confirms every field and w3c. Targeted plan: 6 add / 16 change / 4 destroy, with only the two obsolete ACL + two ownership resources removed.
Next: commit/push the fix when requested, monitor DEV apply/smoke, then confirm actual S3 log delivery before PROD promotion.
Notes: no local apply. The failed CI apply created log buckets and edge functions but stopped before site sync; no local Terraform changes were made. Existing site traffic stayed available.

---

## 2026-12-14 — AI crawler blocking and 30-day edge logs
Git HEAD: `6725822` (develop, tree dirty: prior entries + crawler implementation)
Done: added the shared 18-agent AI training/search/fetcher blocklist (`src/lib/ai-crawlers.json`), robots disallows and CloudFront 403 enforcement on every behavior while preserving `/robots.txt`, Google/Bing, Applebot and Facebook previews. Added server-derived crawler markers, learner/RUM/funnel/journey exclusion with `crawlerEventsExcluded`, private cookie-free CloudFront logs with 30-day lifecycle expiry, deploy smoke checks, privacy/SEO docs and regression tests.
Verified: 1894 unit; tsc; lint 0 errors (35 baseline); content 0/0; illustrations/layout; Semgrep/OSV; 11 Lambdas; static 436 URLs + sitemap/leak PASS. Static Desktop 168 passed / 4 skipped, including the 43 analytics/app/SEO cases. Edge snippet tests cover every token and allowed bots. Terraform fmt/validate PASS; read-only targeted plan 16 add / 19 change / 0 destroy.
Next: commit/push and deploy through CI when requested; verify live 403 + readable robots, log delivery and cleaner real-user RUM, then promote after DEV evidence. Resume Chemistry and AI-quality work.
Notes: no local apply, production writes or deploy. UX review waived: no visual layout/chrome changes. UA blocking is spoofable; WAF Bot Control remains unenabled by decision. Terraform plan includes the usual shared Lambda environment diffs; CI supplies secrets. Prior `docs/PROGRESS.md` edits were preserved.

---

## 2026-12-14 — Production crawler traffic and login investigation
Git HEAD: `6725822` (develop, tree dirty: prior deployment entry + this entry)
Done: read-only investigation of the exact last 24 hours of production raw analytics, auth sessions, OTP counters, Lambda metrics and CloudFront configuration. Found 658 page views across 657 sessions, 1,330 performance events and no answers/completions; eight sessions self-identified as `meta-webindexer/1.1`.
Verified: 656/658 views were direct; 303 quiz + 303 flashcard page views produced automatic starts but zero learning completions. Performance was 660 TTFB + 659 FCP + 9 CLS + 2 LCP + 0 INP. `/login` had 33 views but 0 OTP events, 0 retained OTP counters and 0 new auth sessions. One Google session supplied the only visibly human journey.
Next: decide whether to exclude identified crawlers from RUM/funnel reports; enable edge request logging if source/IP attribution is required. Continue collecting real-user Chemistry and AI evidence.
Notes: surge began 2026-12-13 after negligible Dec 11/12 traffic; crawler p50 TTFB 859 ms is not a real-user baseline. `test=true` excludes Playwright only. CloudFront access logging/WAF are disabled; historical analytics IP buckets had expired, so most source IPs cannot be attributed. No production writes, code changes or local Terraform apply.

---

## 2026-12-11 — Chemistry Round 2 released on DEV
Git HEAD: `6725822` (develop, tree dirty: this deployment entry)
Done: committed/pushed `6725822` and deployed Chemistry Round 2 through DEV CI/CD 48799482756. Added the four-per-hub tracked shortcuts, Chemistry content/SVG corrections and per-CTA funnel reporting; no content counts changed.
Verified: all build/security/device/journey/illustration gates, deploy smoke and live SEO PASS. DEV serves `6725822`; health checks OK. Live 375px smoke passed four shortcuts per hub, both corrected study pages, the updated SVG and no overflow. `ks3_chemistry_mixtures` + `igcse_chemistry_analysis` each returned 204 and persisted; `analyze:funnel --include-test` exposed both IDs.
Next: collect independent real-user Chemistry CTA/source-topic and Search Console evidence; promote `6725822` to main when requested. Continue real AI and TTFB observation before another enhancement wave.
Notes: PROD remains `ba0eceb`. One smoke listener missed a navigation-time response; persistence and pre-armed `waitForResponse` proved both CTA deliveries. QA events are marked `test=true`; no local Terraform apply.

---

## 2026-12-11 — Round 1 released; Chemistry Round 2 targeted pass
Git HEAD: `ba0eceb` (develop + main, tree dirty: Chemistry Round 2 + this entry)
Done: released Round 1 through DEV CI/CD 48790805528 and PROD CI/CD 48793959096. Added four tracked topic shortcuts to each Chemistry hub; corrected crystallisation solvent claims in `chem-mixtures-1` notes/quiz/SVG and acidification explanations in `chem-ion-tests-1` + `chem-igcse-chemical-analysis`. Added per-CTA click/session reporting to `analyze:funnel`. No content counts changed.
Verified: both release runs passed all gates, deploy smoke and live SEO; DEV/PROD serve `ba0eceb`. Live Chemistry copy, Year 7 CTA/prefill and 204 start/answer events with `math-yr7-angles` attribution PASS. Chemistry registry/content 0/0, illustrations/layout, 1885 unit, tsc, lint 0 errors (35 baseline), Semgrep/OSV, static 436 URLs + sitemap/leak and internal-link audit PASS. Static Desktop 166/4 skipped plus both initial unrelated failures cleared after the correct blank-Stripe-key rebuild; iPhone 155/17, iPad 156/16 and journeys 319 PASS. 147-page 320px overflow PASS; 16 UX shots reviewed, the SVG contradiction fixed/rechecked, no findings/waivers.
Next: release Chemistry Round 2 separately when requested. Collect independent real-user CTA/funnel, AI outcome, Search Console and TTFB evidence before another content or performance wave.
Notes: Chemistry Round 2 is local/uncommitted and not in either deployment. Live smoke analytics are marked `test=true`; the 30-day default report excludes 24 marked QA events and has no real CTA clicks yet. No local Terraform apply.

---

## 2026-12-10 — Round 1 AI, funnel and discovery follow-up
Git HEAD: `a801daf` (develop, tree dirty: follow-up + prior entries)
Done: tightened AI M/A marking policy, provider JSON repair and help notation/hints; added repeatable live marking evaluation. Added custom-test source-topic events and session/per-topic funnel reports. Revised chemistry hub/topic discovery copy; added measured Year 7/8 maths test links, year-prefilled builders and clearer exams copy. No topic/question/paper count changes.
Verified: registry/content 0/0, 1884 unit, tsc, lint 0 errors (35 baseline), 11 Lambdas. Static 436 URLs + sitemap/leak PASS. Desktop full 166 passed/4 skipped; its one wrong test expectation was corrected, final custom-test 5/5 and exams/SEO 19/19 PASS. iPhone 154/17 skipped, iPad 155/16, journeys 319 PASS. Live marking 32/32 with 28/28 determinate agreements; help 12/12. Forty UX shots reviewed; one copy finding fixed and rechecked, no findings/waivers.
Next: commit/push when requested and deploy through CI; collect attributed funnels, assessment CTA use, real AI outcomes and fresh Search Console data before selecting Round 2 topics.
Notes: borderline biology marking remains variable and documented; real-learner AI quality is still unmeasured. No production writes, deploy or local Terraform apply.

---

## 2026-12-10 — Round 1 content evidence and live AI baseline
Git HEAD: `a801daf` (develop, tree dirty: Round 1 docs + prior deployment entry)
Done: reviewed 30/90-day production funnels and raw attempt aggregates, Search Console, 12 live AI-help outputs and 29 live marking calls. Recorded results in `content-gap-roadmap.md` and `ai-feedback.md`.
Verified: 21 linked attempts came from only 3 sessions; 12 answered question 1 and 6 completed, so no general abandonment inference. Search (9 Sep–8 Dec): 19 clicks / 1.13K impressions; chemistry and assessment intent lead. Help facts were correct but `\(...\)` rendering and an over-revealing hint failed review. Answer-only maths marking varied across 2/1/0 marks.
Next: fix and rerun AI marking/help calibration; add source-topic funnel detail for custom tests; review existing chemistry discovery/content and Y7/Y8 assessment entry points before Round 2 depth work.
Notes: no production writes, content changes or local Terraform apply. Real-user AI quality remains unmeasured: one 90-day help request failed login; no successful marking/help events. Search groupings are non-exclusive and directional.

---

## 2026-12-10 — Biology and navigation diagnostics released
Git HEAD: `a801daf` (develop + main, tree dirty: this deployment entry)
Done: committed/pushed `a801daf`, deployed through DEV CI/CD 48336537313, then fast-forwarded main and deployed through PROD CI/CD 48340185050. Released 304 topics / 5,212 questions, the offline reconnect fix, mobile overflow/test fixes and TTFB phase diagnostics.
Verified: both CI runs passed build, security, all e2e/illustration jobs, deploy smoke and live SEO. DEV and PROD serve `a801daf`; public Ecosystems study renders seven illustrations and its quiz four choices without overflow. Live TTFB posts returned 204 and raw DEV/PROD rows persisted `navigationTiming`; the analysis command reports their phase percentiles. Progress and analytics health are OK.
Next: collect fresh real-user TTFB phase data before changing cache or performance code; resume live AI quality and first-question funnel review.
Notes: QA telemetry is marked `test=true` and excluded by default. Reconnect coverage used five real-route local browser runs plus full static/dev suites, not a disposable live-account offline test. No local Terraform apply.

---

## 2026-12-09 — Biology release, reconnect sync and navigation diagnostics
Git HEAD: `62229da` (develop, tree dirty: Biology, sync/telemetry fixes, tests and docs)
Done: carried the 304-topic / 5,212-question Year 7 Biology batch forward; fixed the reconnect race where an online event during an in-flight sync waited for backoff, with unit and repeated browser regressions. Rewrote `math-dp-ai-functions` q19 to preserve piecewise evaluation without 320px overflow. Made mobile breadcrumb checks wait for exactly one settled nav. Added optional bounded TTFB redirect/worker/DNS/connect/TLS/request/response/transfer phases, report percentiles, schema coverage and privacy/design docs; no cache policy change.
Verified: registry/content 0/0, illustrations/layout, 1873 unit, tsc, lint 0 errors (35 baseline), 11 Lambdas, Semgrep/OSV PASS. Static 436 URLs / 1,180 pages + leak PASS. Static Desktop 166/4 skipped, iPhone 153/17, iPad 154/16, journeys 319 PASS. Dev Desktop 160/10 skipped, iPhone 148/22, iPad 149/21 PASS. Full 320px overflow sweep 912/912 PASS; offline reconnect 5/5 PASS. Four privacy screenshots reviewed by a fresh UX agent, no findings.
Next: commit/push, watch CI, live-smoke Biology/sync/telemetry and promote main. Collect fresh TTFB phase data before any optimisation; resume live AI quality and first-question funnel review.
Notes: cold local production navigations measured ~200–300ms and service-worker repeats 2–3ms, so existing aggregates do not localise the slow cohort. New phase data is diagnostic, not evidence of an optimisation. No local Terraform apply.

---

## 2026-12-07 — Year 7 Biology calibration and ecosystem foundations
Git HEAD: `62229da` (develop, tree dirty: Biology content, illustrations, tests and progress entries)
Done: recalibrated `bio-practical-1`, `bio-cell-1` and `bio-body-1` for Year 7, retaining labelled extension ideas and replacing three over-advanced body questions. Added 45 authored same-skill variants: each existing topic is now 30 questions / 15 pairs, with matching difficulty and distinct answer positions within each pair. Mapped and added `bio-yr7-ecosystems` (7 notes / 12 flashcards / 15 questions / 7 SVGs), distinct from Year 9 energy transfer, biomes, cycles and advanced conservation. Registry is now 304 topics / 5,212 questions; updated count pins and full clickable journeys.
Verified: registry, content 0/0, illustrations/layout, 1870 unit, tsc, lint 0 errors (35 baseline), 11 Lambdas, Semgrep/OSV PASS. Static 436 URLs / 1,180 pages + leak PASS. Static Desktop 166/4 skipped, iPhone 153/17, iPad 154/16, journeys 319 PASS. All seven new PNGs visually reviewed; one overlap fixed and rerendered. Focused 320px overflow: 12/12 changed Biology pages PASS.
  Dev Desktop 158 passed / 2 failed / 10 skipped: error-order flake passed alone; offline-sync fails alone too. Dev iPhone 147/1/22 and iPad 147/2/21: duplicate-breadcrumb strict-mode locator plus an iPad AI-feedback fill timeout. Dev journeys reached 12/319 with all four changed topic journeys completed before the local timeout; none failed.
Next: commit/push when requested and let CI establish a clean deploy. Triage the unrelated dev-only progress-sync and duplicate-breadcrumb failures and the pre-existing 320px `math-dp-ai-functions` quiz-badge overflow. Resume live AI quality and first-question funnel review.
Notes: four new numeric answers were hand-derived. Full 320px sweep checked 910/912 pages and found two unrelated load timeouts plus that maths overflow. UX chrome review waived: content/SVG/test changes only. No deploy or local Terraform apply.

---

## 2026-12-06 — Production operations and performance verification
Git HEAD: `62229da` (develop, tree dirty: progress entries)
Done: read-only production verification. Support bot is Active with its 5-minute rule enabled; 457 runs since 2026-12-05 were all ok, with 0 Lambda errors/throttles and 0 per-signal errors. The real 2026-11-26 traffic-drop alert logged `newAlerts:1, delivered:1`, proving Resend API acceptance (not inbox receipt). Analytics, contact and content health passed; no production runtime-error or AI-quota events occurred on 2026-12-05/06.
Verified: 7d RUM excluded 25 test events: TTFB n=56 p50/p75 1062/1192 ms; FCP n=54 p50/p75 1832/2272 ms. Post-deploy RUM has only 3 TTFB samples (p50 923 ms), insufficient for a verdict. Synthetic Chromium hit HKG54-P1 with TTFB 475 ms on `/` and 214/143 ms on two cache misses; automation is marked test=true.
Next: collect more post-deploy RUM before changing performance code; investigate the persistent ~1s RUM TTFB if sufficient samples confirm it. Resume live AI quality and first-question funnel review.
Notes: no application, infrastructure or production-data changes; no local Terraform apply.

---

## 2026-12-05 — CloudFront Asian edges and operational alerts
Git HEAD: `62229da` (develop + main, tree dirty: this deployment verification)
Done: proved Hong Kong requests hit CloudFront Phoenix because both distributions used PriceClass_100; changed the shared default to PriceClass_200 for Asian edges and pinned it with tests. Added anonymous-only runtime-error and AI-quota events, excluding message/stack/account data and opted-in journeys. Activated both support-bot detectors with production/non-test-only alert aggregates so DEV/QA cannot alert production. Updated architecture, support and privacy docs. Committed/pushed `62229da`, deployed through DEV CI/CD 47499104024, then fast-forwarded main and deployed through PROD CI/CD 47526614299.
Verified: content 0/0, 1870 unit (`--maxWorkers=2`), tsc, lint 0 errors (35 baseline), illustrations/layout, 11 Lambdas, Terraform fmt/validate and read-only in-place price-class plan, static 435 URLs + leak, Semgrep/OSV PASS. Both CI runs passed build, security, all e2e/illustration jobs, deploy smoke and live SEO. DEV serves `62229da` with PriceClass_200 and HKG61-P1; cold TTFB 415 ms, three warm hits 51–89 ms. PROD serves `62229da` with PriceClass_200 and HKG54-P1; cold TTFB 214 ms, three warm hits 38–63 ms.
  Static Desktop 166/4 skipped, iPhone 153/17; iPad 152/16 with two load timeouts passed in a focused 8-test rerun; journeys 312 with two timeouts passed in isolation. Final full unit run had no competing browser work.
Next: observe fresh real-user TTFB/FCP plus production alert ingestion. Resume live AI quality and first-question funnel review.
Notes: no local Terraform apply. UX chrome review waived: no visible layout change. Repeated default-worker Vitest runs exhausted local resources; the final run used two workers, with failures recorded above rather than hidden. Real-production alert delivery remains unverified; QA events are deliberately excluded from alert aggregates.

---

## 2026-12-04 — Year 7 coverage and dependency security release
Git HEAD: `a9c44ce` (develop + main, tree dirty: this deployment entry)
Done: overrode cross-spawn to ^7.1.0 and minimatch to ^11.0.8 (resolved 7.1.2/11.0.10), clearing five OSV findings. Deployed the completed 27-topic Year 7 mixed written coverage and security fix through DEV and PROD CI/CD.
Verified: OSV/Semgrep clean; registry/content 0/0, 1864 unit, tsc, lint 0 errors (35 baseline), illustrations/layout, 11 Lambdas, static 435 URLs + leak PASS. Static Desktop 165/4 skipped, iPhone 152/17, iPad 153/16, journeys 314 PASS.
  DEV CI/CD 47362106896 and PROD 47365211738 all gates + deploy smoke/live SEO PASS. Both serve `a9c44ce`; each live API returned exactly three public written candidates for all 27 topics (81 unique, no set 2), and Chromium completed the Volume and Surface Area mixed exam through the written model answer.
Next: resume real-usage and live AI quality review.
Notes: no local Terraform apply. Live browser smoke used anonymous local progress; automation analytics remain marked test=true.

---

## 2026-12-01 — Complete Year 7 mixed written coverage
Git HEAD: `4588e9a` (develop, tree dirty: written bank, tests and progress entries)
Done: added 39 original public written questions across the final 13 Year 7 maths topics. All 27 topics now support mixed exams with three public candidates each: 73 custom-bank questions plus eight free-set-1 questions, 81 API candidates overall. Expanded `MIXED_EXAM_TOPIC_IDS`, added registry-wide API coverage assertions and a Volume and Surface Area browser journey.
Verified: validate:content, audit:content 0/0, registry, 1864 unit, tsc, lint 0 errors (35 baseline), illustrations/layout, 11 Lambdas, 29 numerical checks and 382 strict KaTeX spans PASS. Static 435 URLs + leak PASS; Desktop 165/4 skipped, iPhone 152/17, iPad 153/16, journeys 314 PASS. Semgrep PASS.
Next: commit/push when requested, watch CI and live-smoke the 27-topic coverage; triage OSV GHSA-ghv9-86vm-4v8m (`cross-spawn` 7.0.6 → 7.1.0), then resume real-usage and live AI quality review.
Notes: OSV failed on that unrelated pre-existing dev dependency; no dependency changes made. The original eight topics retain two bank questions plus one free-set-1 candidate. No app/component changes, so no UX-agent review required; no deploy or local Terraform apply.

---

## 2026-11-30 — Production-only analytics deployed
Git HEAD: `4588e9a` (develop + main, tree dirty: this deployment entry)
Done: committed/pushed production-only analytics to develop, deployed through DEV CI/CD 46425755326, passed live smoke, fast-forwarded main, and deployed through PROD CI/CD 46429106560.
Verified: both runs all gates + deploy smoke/live SEO PASS. DEV and PROD serve `4588e9a`; analytics health OK. Authenticated DEV/PROD summaries expose only octavlearning.com and reconcile totals; DEV dashboard scope/no-split/375px overflow checks PASS. PROD 30d read: 168 page views, 142 performance events, 19 test events excluded.
Next: observe the scheduled daily email and new referrer accumulation; resume real-usage and live AI quality review.
Notes: temporary smoke sessions deleted; no OTP email, account changes, event deletion/rewrite, or local Terraform apply. Legacy missing path/referrer caveats remain as recorded below.

---

## 2026-11-30 — Production-only analytics reporting
Git HEAD: `c6d2ce4` (develop, tree dirty: analytics changes + this entry)
Done: reviewed live prod raw events; confirmed dev/prod share one table and performance counts are metric samples, not visits. Admin summary + daily email now fold production raw events only, exclude marked automation, and rank pages by page_view only. New raw rows retain normalized referrers; legacy gaps are explicit. Fixed long-path mobile overflow/wrapping.
Verified: live 30d read 167 page views/140 performance events/19 test events excluded; 1864 unit, tsc, changed-file lint 0 errors (1 existing effect warning), 11 Lambdas, static 435 URLs + leak, dev + static analytics e2e 7/7 each PASS. Four mobile/desktop light/dark UX shots reviewed; finding fixed, final no findings.
Next: deploy through CI when requested; verify admin summary + scheduled email live and that new referrer data accumulates. Resume real-usage and live AI quality review.
Notes: no events deleted or rewritten; no deploy/local Terraform apply. Older raw rows lack referrers, and 108 legacy page views lack paths, so those breakdowns are unavailable rather than mixed with dev. Unmarked legacy QA remains indistinguishable from real traffic.

---

## 2026-11-29 — Year 7 assessment quality and KS3 metadata
Git HEAD: `d3ce851` (develop + main, tree dirty: this progress entry)
Done: rotated 546 questions across 51 Year 7 topics; strengthened the position gate over 53 banks and 250 same-skill groups. Added 18 public written questions for six maths topics, expanding mixed written coverage to 14/27. Tagged 208 questions across 26 KS3 sets; all 216 KS3 paper questions now have reviewed topic ids with validation.
Verified: 1863 unit, tsc, lint 0 errors (35 baseline), content 0/0, illustrations/layout, 11 Lambdas, static 435 URLs + leak, Semgrep/OSV. Static Desktop 165/4 skipped, iPhone 152/17, iPad 153/16, journeys 314 PASS. Dev CI 46264479243 and prod 46265907783 PASS; dev/prod API smoke returned 18 written candidates across all six new topics.
Next: collect real usage and run live AI quality; consider the remaining 13 maths written topics only after demand review.
Notes: all 1,042 Year 7 MC answers and choice sets verified unchanged. UX chrome review waived: no app/component changes; the new decimals journey passed all three devices. No local Terraform apply.

---

## 2026-11-29 — Learning-journey production hardening verified
Git HEAD: `b0942d8` (develop + main, tree dirty: Year 7 assessment batch)
Done: deployed opt-in learning journeys and the privacy/scale hardening to dev and prod. Verified deployed IAM and confirmed SNS alarms; disposable-account smoke covered 1,205-event export in 500/500/205 pages, concurrent ingest/opt-out with zero residual rows, and account deletion with complete user/event cleanup on both environments.
Verified: dev CI/CD 46163823207 and prod 46259003203 PASS; both live builds `b0942d8`; write/erasure alarms OK; all dev/prod smoke checks PASS.
Next: finish Year 7 choice rotation, six-topic written coverage and KS3 paper tagging; then resume real-usage analysis and live AI quality.
Notes: temporary users/sessions/events were removed; no real-user account deletion, OTP email or local Terraform apply.

---

## 2026-11-28 — Learning-journey privacy and scale hardening
Git HEAD: `eba2438` (develop, tree dirty)
Done: closed opt-out/delete versus in-flight ingest races with strong session/user reads, post-write consent revalidation and targeted cleanup; account deletion now disables collection first. Added 500-row cursor exports, 100-key/25-item bounded batch erasure with retries, least-privilege IAM updates, and CloudWatch write/erasure alarms through the confirmed operations SNS topic.
Verified: 1858 unit, tsc, lint 0 errors (35 baseline), 11 Lambdas, Terraform fmt/validate, static 435 URLs + leak, Semgrep/OSV PASS. Focused dev auth/analytics 20 PASS; static Desktop 164/4 skipped, iPhone 151/17, iPad 151/16 plus one unrelated flashcard timeout that passed its isolated rerun, journeys 314 PASS.
Next: commit/push when requested, watch dev CI, live-smoke opt-in/ingest/export/opt-out and verify the new IAM/alarms; then promote to main.
Notes: no local apply/deploy or visible UI change. Regression coverage includes paused writes during opt-out/account deletion and 1,205-event export/erasure; persistent batch failures stop after six attempts and alert.

---

## 2026-11-28 — Dev learning-journey live smoke
Git HEAD: `eba2438` (develop, tree dirty: this progress entry)
Done: verified CI/CD 46032445381 and dev serving `eba2438`; completed the pending opt-in journey smoke on an allowlisted test account.
Verified: analytics health OK; real Chromium Account opt-in, quiz `quiz_started` ingest 204, export attribution/minimization, and `analyze:journey --include-test` (2 events + attempt) PASS. Account opt-out erased all journey rows, final report was empty with opt-in false, and logout/session cleanup passed.
Next: resume MC rotation, maths written coverage, KS3 tagging and live AI quality; promote learning journeys to main when requested.
Notes: used a temporary DynamoDB-backed session; no OTP email or account-deletion test. Anonymous QA raw/aggregate rows remain marked `test=true` and excluded by default; no production deploy or local Terraform apply.

---

## 2026-11-27 — Opt-in account-linked learning journeys
Git HEAD: `7ac5bd5` (develop, tree dirty)
Done: added the separate 90d `octav-learning-journey-events` store, server-derived user/profile attribution, idempotent/range/paginated DB operations and least-privilege IAM. Anonymous analytics remain unchanged; linked events require explicit Account opt-in, exclude free-form/sensitive fields, and support export/opt-out/account erasure. Added `analyze:journey`, privacy/design docs and dummy-only e2e budget override.
Verified: 1847 unit, tsc, lint 0 errors (35 baseline), Terraform fmt/validate, 11 Lambdas, content 0/0, illustrations/layout, static 435 URLs + leak.
  Full static: Desktop 164/4 skipped, iPhone 151/17, iPad 152/16; focused dev + 19-test static ingest-budget reproduction PASS.
Next: deploy develop through CI, opt in a test account, live-smoke health/ingest/export/erasure + `analyze:journey`; then resume MC rotation, maths written coverage, KS3 tagging and live AI quality.
Notes: no local apply/deploy or production data change. No pre-login backfill/offline queue; missing events remain unknown. Eight mobile/desktop light/dark UX shots reviewed, no findings/waivers. `ANALYTICS_TEST_MODE` cannot relax DynamoDB rate limits.

---

## 2026-11-26 — Automated analytics separation and Year 7 assessment audit
Git HEAD: `7ac5bd5` (develop + main, tree dirty: this progress entry)
Done: marked browser-automation events `test=true`, persisted them in both analytics adapters, and made raw performance/funnel reports exclude them by default (`--include-test` restores them). Added LCP/CLS browser coverage; promoted `3cc3a12` + `7ac5bd5` to production.
  Audited 64 Year 7 topics / 1206 questions: 37/53 choice topics need position review; maths mixed written covers 8/27 topics; KS3 paper topic tagging is the main exam-metadata gap.
Verified: 1824 unit, tsc, lint 0 errors (35 baseline), 11 Lambdas, content 0/0, static 435 URLs + leak, 6 dev + 6 static analytics e2e PASS.
  CI/CD 45834202583 + 45836933037 PASS. Live dev/prod 204s + LCP/CLS PASS; dev perf 10 + funnel 1 excluded/restored, prod perf 4.
Next: rotate MC choices and strengthen the position gate; add three written questions each for six uncovered maths topics; tag KS3 paper questions; collect real usage and run live AI quality.
Notes: unmarked legacy QA remains included. English year tags are deliberately absent to preserve strand grouping. No Year 7 content changed; this was not an arithmetic answer-key audit.

---

## 2026-11-25 — Performance rollout and funnel separation
Git HEAD: `a11f1c7` (develop + main, tree dirty)
Done: fresh dev Web Vitals 204s report TTFB/FCP at `/`; promoted `a11f1c7` to production.
  Audited raw 30-day funnel events; `analyze:funnel` now separates 12 attempt-linked journeys
  from five legacy groups, with explicit legacy buckets, a test-traffic caveat and regressions.
Verified: CI/CD 45629548051 + production smoke/live SEO PASS; prod `a11f1c7`, analytics health OK.
  1819 unit, tsc, lint 0 errors (35 baseline), content 0/0 (5152), illustrations/layout,
  static 435 URLs + leak PASS; live segmented funnel report PASS.
Next: commit/push the funnel fix when requested; collect real production Web Vitals before
  optimising; rerun the funnel beyond the single QA session; run live AI quality with credentials.
Notes: funnel edits are local/uncommitted. No browser surface changed; local e2e not run. All
  12 linked attempts share one anonymous session/Mac UAs, so no learner abandonment inference.
  Headless dev samples delivered TTFB/FCP; LCP/CLS were not observed during the wait.

---

## 2026-11-24 — Dev telemetry launch and raw-path fix
Git HEAD: `53b433d` (develop, tree dirty)
Done: committed/pushed performance telemetry; dev CI/CD 45402120528 passed and dev served `53b433d`. Real dev ingestion returned 204 and the report queried live data. Smoke found raw rows omitted `urlPath`; both storage adapters now persist the normalized path, and pre-fix rows stay in overall metrics without a false `undefined` path bucket.
Verified: focused 37 unit (storage/handler/parity/performance), tsc, changed-file lint and 11 Lambda builds PASS. Legacy live sample reports no path bucket as intended.
Next: push this fix, watch dev CI/CD, then generate a fresh dev sample and verify its path is `/`; collect real-user samples before optimisation. Continue funnel/live-AI-quality review.
Notes: unrelated markscheme-audit edits remain uncommitted and untouched.

---

## 2026-11-24 — Production release and page-performance telemetry
Git HEAD: `057c610` (develop + main, tree dirty)
Done: promoted targeted revision/retry to production. Added anonymous Next.js Web Vitals events (TTFB/FCP/LCP/CLS/INP, rating/navigation type/path), schema bounds, dashboard labels and privacy/taxonomy updates. Added `analyze:performance` with p50/p75/p95 by metric, navigation type and path.
Verified: dev + prod targeted revision/retry/full-topic/similar-practice journeys on Desktop/iPhone PASS with ingest stubbed; CI/CD 45398076162 + deploy-prod + live SEO PASS; prod serves `057c610`. 1816 full unit + final focused 51 PASS, tsc, lint 0 errors (35 baseline), 11 Lambdas, static 435 URLs + leak PASS; performance e2e Desktop/iPhone dev + static PASS; live report query PASS (0 pre-launch samples).
Next: watch dev CI/CD and smoke real performance ingestion; collect real-user samples, then run `AWS_PROFILE=ib-learning-site npm run analyze:performance -- --days=30 --host=octavlearning.com` before choosing optimisation work. Continue funnel/live-AI-quality review.
Notes: no visible UI changed, so UX screenshot review not required. Single synthetic cold-load samples only: desktop `/subjects/math` TTFB 990ms/LCP 2428ms; other LCP 1112–1916ms and CLS 0. Do not treat these as statistically meaningful or as an optimisation mandate.

---

## 2026-11-23 — Targeted revision and retry improvement
Git HEAD: `2324112` (develop, tree dirty)
Done: production-smoked Progress and all 165 questions in the eleven revised Year 7 German/Chinese quizzes on desktop plus key iPhone rejection/speech paths; no product defect found. Notebook snapshots now open one-skill quizzes with a full-topic exit; retry results show corrected count, correction-rate gain and the next action, with similar practice after a clean retry.
Verified: 1808 unit, tsc, lint 0 errors (35 baseline), registry/content 0/0, illustrations/layout, static 435 URLs + leak PASS. Static suites: 163 Desktop/4 skipped, 150 iPhone/17, 151 iPad/16; journeys 313 PASS plus one isolated illustration-timeout PASS; final focused static 2 Desktop + 2 iPhone PASS. Semgrep/OSV and link audit PASS.
Next: commit/push develop when requested, watch dev and smoke the targeted-revision loop, then promote main. Continue attempt-funnel and live AI-quality review when credentials are available.
Notes: twelve mobile/desktop light/dark screenshots reviewed by a fresh UX agent; no findings/waivers. Captures stay in ux-screenshots/revision-funnel. Unrelated markscheme-audit edits retained and untouched.

---

## 2026-11-22 — Scannable Progress overview
Git HEAD: `aa0adb9` (develop, tree dirty)
Done: added KS3/IGCSE/IB DP summary filters, collapsed subject and year/stage disclosures, and per-group started/average summaries; moved Practice below progress, labelled flashcard mastery and fixed row contrast/wording. Added Progress overview e2e coverage.
Verified: 1806 unit, tsc, lint 0 errors (35 baseline), content 0/0, illustration SVG checks, static 435 URLs + leak PASS. Affected static suites: 35 Desktop + 23 iPhone + 3 iPad PASS; 4 custom-test + 5 progress-sync Desktop PASS. Sixteen light/dark screenshots; final fresh UX review no findings/waivers.
Next: watch the corrected dev deployment and dev-smoke with the next requested release.
Notes: initial dev CI passed 155 Desktop tests but one legacy sync assertion expected an expanded topic; updated it for nested disclosures and reran 5/5 PASS. Earlier full static run stopped at 79/166 — timing failures passed focused reruns. Illustration-layout audit timed out locally; no illustration files changed. Unrelated markscheme-audit edits retained.

---

## 2026-11-22 — Replace Chinese radical-only typing prompt
Git HEAD: `51ce2be` (develop, tree dirty)
Done: replaced the Year 7 water-radical question with a full-character prompt for “river” (`河`), retaining its question ID; documented that Chinese typed questions must ask for complete characters or words rather than isolated radicals/components.
Verified: check:registry, validate:content, audit:content 0/0 (5152), language-quiz 6 tests PASS.
Next: watch the dev deployment and live-smoke the replacement; review further learner feedback on typed questions.
Notes: local content/docs change only; unrelated markscheme-audit edits retained and untouched.

---

## 2026-11-22 — Year 7 German and Chinese typed quizzes
Git HEAD: `a9f79f6` (develop, tree dirty)
Done: rewrote all 165 questions across five German and six Chinese Year 7 topics for typed
  target-language recall; removed their MC templates. German enforces full phrases/articles with
  minor-spelling reminders; Chinese accepts curated Simplified/Traditional forms and rejects
  pinyin/English. Added speech, typed AI-help requests, answerMode sync, Mistakes/print support,
  auto-expanding responses and mobile feedback scrolling; updated privacy/content guidance.
Verified: 1806 unit, tsc, lint 0 errors (35 baseline), content audit 0/0, illustrations/layout,
  11 Lambdas, static 435 URLs + leak PASS, overflow 147 PASS. Static Desktop 159/4 skipped,
  iPad 147/16, journeys 314; final language/vocab/speech 14 Desktop +14 iPhone PASS. Full iPhone
  runs each retained 1 unrelated maths/timing failure; all failed specs passed focused reruns.
  Sixteen settled UX screenshots + Mistakes/print reviewed; all findings fixed, no waivers.
Next: commit/push develop when requested, watch dev deploy and live smoke, then promote main.
Notes: screenshots stay in /tmp/octav-year7-language-ux. Unrelated markscheme-audit edits retained.

---

## 2026-11-21 — Typed German recall and language speech
Git HEAD: `eeb762d` (develop, tree dirty)
Done: added German/Mandarin flashcard pronunciation with accessible playback errors; replaced all
  13 German vocabulary multiple-choice quizzes with typed answers, exact article enforcement,
  minor-spelling reminders, saved text responses, review labels and post-answer pronunciation.
Verified: 1794 unit, tsc, lint 0 errors (35 baseline); content 0/0; illustrations/layout; static
  435 URLs + leak PASS; static e2e Desktop 155/4 skipped, iPhone 142/17, iPad 143/16, journeys 314.
  Speech + typed UX screenshots reviewed in both themes/sizes; final reviews no findings/waivers.
Next: commit/push develop, watch dev deploy, smoke test, then promote to main and watch production.
Notes: browser voice quality remains device-dependent. Unrelated markscheme-audit edits retained.

---

## 2026-11-21 — English-to-German vocabulary quizzes
Git HEAD: `b8fb8d5` (develop, tree dirty)
Done: reversed all 13 vocabulary quizzes to ask for the German translation of concise English
  prompts, with German choices and comparable term/article distractors. Teaching notes stay in
  explanations; updated unit and browser coverage in vocabulary-quiz files.
Verified: 1776 unit, tsc, lint 0 errors (35 baseline warnings); validate:content; audit:content
  0/0 (5152); static 435 URLs + leak PASS; German e2e 3 Desktop + 3 iPhone on dev and static.
  Twelve light/dark Desktop/mobile screenshots, fresh UX review no findings or waivers.
Next: watch the dev deploy and validate the reversed quizzes; promote to main after validation.
Notes: no content, registry or schema changes. Unrelated markscheme-audit working-tree changes retained.

---

## 2026-11-20 — German vocabulary quiz production release
Git HEAD: `b8fb8d5` (develop + main, tree dirty)
Done: validated all 13 German vocabulary quizzes on dev, promoted develop to main, and deployed
  production; dev and prod both serve `b8fb8d5`.
Verified: CI/CD 44735916421 all gates + deploy-prod + live SEO PASS; 26 dev and 26 prod complete
  Desktop/iPhone journeys, entry links, metadata, non-German exclusion, results/review, shuffle,
  no overflow or browser page errors. One prod iPhone transition-timing retry; school-life then
  passed three focused reruns and all remaining topics passed.
Next: review real usage before English-to-German recall or extending quizzes to other languages.
Notes: live analytics ingestion was stubbed during browser validation; no UX changes or waivers.
  Unrelated markscheme-audit working-tree changes were retained and not included in the release.

---

## 2026-11-19 — Next.js security-gate repair
Git HEAD: `08fb6d9` (develop, tree dirty)
Done: upgraded next + eslint-config-next from 16.4.2/16.4.3 to 16.4.6 and refreshed the
  lockfile, clearing GHSA-mfr8-8qww-v76h and GHSA-vc7v-qv4w-wrv8 without an OSV ignore.
  Updated the dependency history in AGENTS.md and osv-scanner.toml; no application code changed.
Verified: security:sca no issues; npm ci dry-run; 1775 unit tests; next build (1207 pages);
  validate:content; audit:content 0/0 (5152); lint 0 errors (35 baseline warnings); diff check.
Next: commit/push this fix and confirm CI/CD and the nightly OSV scan return to green.
Notes: failed run 44331889282 had green build-and-test and all e2e jobs; only OSV-Scanner failed,
  which also skipped deploy-dev. E2e was not rerun locally for this dependency-only patch.
  Unrelated working-tree changes from the markscheme-audit session were retained.

---

## 2026-11-18 — German topic vocabulary quizzes
Git HEAD: `f2e12a3` (develop, tree dirty)
Done: added German-only `/vocabulary-quiz` routes for all 13 topics; each builds 12 untimed
  multiple-choice questions from its own flashcards with comparable distractors, examples,
  scoring, mistake retries and shuffled sets. Added topic/study/flashcard links, analytics,
  noindex metadata, accessible headings and unit/e2e coverage.
Verified: 1775 unit, tsc, lint 0 errors (35 baseline warnings); content audit 0/0 (5152);
  illustrations/layout; static 435 URLs + leak PASS; Desktop 148/4 skipped, iPhone 135/17,
  iPad 136/16, journeys 314 PASS; 24 UX screenshots, no overflow or remaining review findings.
Next: consider English-to-German recall or extending the quiz to other language subjects after usage review.
Notes: no content or registry changes; no UX waivers. Unrelated working-tree changes were retained.

---

## 2026-11-14 — Markscheme coverage audit and revision QA
Git HEAD: `f2e12a3` (develop, tree dirty)
Done: added `audit:ai:markscheme-coverage` with injectable judgments, two unit cases and live
  clean/defective fixtures; reran independence plus coverage over 371 FR questions / 920 points.
  Hand review waived two independence candidates and one coverage candidate; no content defects
  confirmed. Updated the AI-audit guidance and measurements.
Verified: all six live fixtures; 1769 unit, tsc, lint 0 errors (35 baseline warnings); content
  audit 0/0 (5152); static 435 URLs + leak PASS; focused static revision/AI/sync journeys 22
  Desktop + 17 iPhone PASS. Live AI quality NOT run: `FEEDBACK_PROVIDER` is unset locally.
Next: run `evaluate:ai-help` when real provider configuration is available; strengthen the
  revision loop's next action and retry improvement. Production-usage analysis stays deferred.
Notes: no content, registry or data-migration changes. Reports remain gitignored under
  tools/data/ai-audit. No user-visible surface changed, so no UX screenshot pass was required.

---

## 2026-11-13 — Release closeout and mixed-exam navigation fix
Git HEAD: `44cf6cf` (develop + main, tree dirty)
Done: promoted the answer-key/custom-exam batch to production. Live smoke found the written
  results/breadcrumb exits retaining mixed-exam state; wired the existing builder reset through
  PaperRunner/Breadcrumbs and added a two-exit regression. Final production build is `44cf6cf`.
Verified: 12 focused live-dev tests on Desktop/iPhone; 205 rotated questions preserved their answer
  text/choice sets; content audit 0/0 (5152); 1767 unit, tsc, lint 0 errors (35 baseline warnings);
  static 435 URLs + leak PASS; mixed-exam dev/static regressions 3+3 per device. CI/CD 43432022524,
  43435667437 and 43437888269 all passed. Final prod mixed-exam smoke passed on Desktop/iPhone.
Next: collect new attempt-linked funnel data and run live AI quality when provider credentials
  are available; review real usage before another content or custom-exam expansion.
Notes: no data migration. Production smoke blocked analytics events. UX review of 16 screenshots
  found no issues and no waivers.

---

## 2026-11-11 — Answer-key balance and richer custom exams
Git HEAD: `599f67d` (develop, tree dirty)
Done: rotated choices in all 11 fixed-position banks without changing correct answers; added the
  `answer_position` content-audit gate. Added 16 public custom written questions, giving three
  candidates per supported topic with no premium-paper import. Expanded negative-numbers and
  factors-multiples to 28 questions each (15 skill groups; 7/7/7/7 answer positions).
Verified: registry generate/check, content/audit 0/0 (5152 questions), 1767 unit, tsc,
  lint 0 errors (35 baseline warnings), illustrations/layout, 11 Lambdas, static 435 URLs + leak PASS.
  Static e2e Desktop 144/4 skipped, iPhone 131/17, iPad 132/16, journeys 314; overflow 147 PASS.
  Ten focused dev browser tests passed, including forced-repeat written-question avoidance.
Next: review/commit/push this batch; verify rotated choices and written non-repetition on dev.
  Collect new attempt-linked funnel data and run live AI quality when provider credentials are available.
Notes: custom banks live in data/custom-tests, require topicIds and have no 20-mark total; set 1 stays
  20 marks and set 2 stays premium. Previous commit 599f67d completed CI and deploy-dev successfully.

---

## 2026-11-10 — Custom-test templates and non-repetition
Git HEAD: `61d9d90` (develop, tree dirty)
Done: custom MC tests now include templates through bounded `pool-1`…`pool-4` API draws;
  `custom-test-history.ts` balances topics, prefers unseen authored IDs/generated content,
  and recycles oldest-first. Written selection uses detailed exam history, one per topic.
  Added five history unit cases, API pool coverage and a forced-repeat browser regression.
Verified: registry generate/check, content/audit 0/0, 1764 unit, tsc, lint 0 errors
  (35 baseline warnings), illustrations/layout, 11 Lambdas, static 435 URLs + leak PASS.
  Static e2e Desktop 143/4 skipped, iPhone 130/17, iPad 131/16, journeys 314;
  overflow 909 PASS in isolation (parallel run had load timeouts only); 20 UX shots clean.
Next: review/commit/deploy this and the maths batch; expand negative-numbers/factors-multiples.
  Add more custom written questions so history avoidance can go beyond the one-per-topic fallback;
  rebalance percentages' 25/0/0/0 answer positions; collect funnel and live AI quality data.
Notes: all changes remain uncommitted/undeployed. Personal history stays client-side; the public
  API receives only the seeded candidate-pool request. UX review had no issues or waivers.

---

## 2026-11-10 — Production promotion and Year 7 maths bank expansion
Git HEAD: `61d9d90` (develop, tree dirty)
Done: fast-forwarded main to `61d9d90`; production run 42809382102 and live build/routes verified.
  Expanded `math-yr7-calculations` and `math-yr7-decimals` from 15 to 28 questions (+26),
  with same-skill variant groups and difficulty E2E assertions decoupled from bank size.
Verified: registry generate/check, content/audit 0/0, 1758 unit, tsc, lint 0 errors
  (35 baseline warnings), illustrations/layout, 11 Lambdas, static 435 URLs + leak PASS.
  Static e2e Desktop 142/4 skipped, iPhone 129/17, iPad 130/16, journeys 314; overflow 909 PASS.
  Fifty seeded sessions/topic kept 16 slots and reached all variants; 16 shots both widths/themes clean.
Next: review/commit/deploy this batch; expand negative-numbers and factors-multiples next.
  Rebalance percentages' 25/0/0/0 answer positions; collect new funnel data and run live AI quality.
Notes: maths batch is uncommitted and not deployed. Chrome UX pass waived (content/test-only);
  screenshot review found no issues or waivers. Production promotion is complete.

---

## 2026-11-09 — Exam funnel, AI quality telemetry and printable revision
Git HEAD: `e097a82` (develop, tree dirty)
Done: joined quiz start/answer/completion/review/retry events by anonymous attempt ID;
  fixed grouped-reseed duplicate starts, retry timers and custom-retry result duplication.
  Added `analyze:funnel`; AI success/failure/rating/retry-outcome + token/latency logging,
  `evaluate:ai-help`; printable unresolved-mistake sheets with no new progress store.
Verified: 1758 unit; tsc/lint 0 errors (35 baseline warnings); content/audit, illustrations/
  layout, 11 Lambdas, static 435 URLs + leak PASS. Static e2e Desktop 142/4 skipped,
  iPhone 129/17, iPad 130/16, journeys 314; overflow 147 pages PASS. Fresh UX review's
  print-overflow/focus/target findings fixed and rechecked; no waivers.
Next: commit/deploy, then collect attempt-linked funnel data and review AI ratings/outcomes;
  run the live AI quality sample when real provider credentials are available.
Notes: 30d production had five legacy groups and no question-position events, so no new
  abandonment cause was inferred. Live AI quality was NOT run; dummy harness only. No migration.

---

## 2026-11-08 — E2E journey parallelisation measured
Git HEAD: `37d980e` (develop, tree dirty)
Done: split illustration/full-topic suites from device projects into four-worker CI
  `e2e-journeys` gate; reduced motion everywhere; kept full desktop coverage plus mobile
  samples. Removed illustration serial mode; both deploys require the new job.
Verified: before iPad JSON 398.4s; after main 89.4s + parallel journeys 65.6s = 155.0s
  (61.1% total saving, 77.6% main-run saving). Main Desktop 141, iPhone 128, iPad 129;
  journeys 314 all PASS. 1754 unit, lint 0 errors, static build/sitemap/leak PASS.
Next: confirm the new CI job/deploy gate on this push; continue normal feature validation.
Notes: measurement JSON lives outside the repo under /tmp. No application code changed.

---

## 2026-11-08 — Custom-test Back navigation fix
Git HEAD: `4797210` (develop, tree dirty)
Done: added an explicit reset callback to shared quiz back links; `/custom-test` now clears
  active question/results state before same-route navigation, preserving builder selections.
Verified: reproduced broken Back on dev; new question-1 + results regression passes locally
  and static. 1754 unit; build/leak green. Desktop e2e 453, iPhone 440, iPad 439 + 14 isolated.
Next: verify both exits on dev after CI deploy, then continue normal rollout monitoring.
Notes: iPad AI-marking/full-topic timeouts passed in isolation. No data changes required.

---

## 2026-11-08 — Exam preparation Phase 4
Git HEAD: `c88f921` (develop, tree dirty)
Done: added Year 7 mixed custom exams (MC then topic-tagged written section) through the
  existing content API and PaperRunner; detailed written results sync with answers, ticks,
  AI comments and legacy aggregate compatibility. Added read-only review and exam history.
Verified: 1754/1754 unit; static build + 435 sitemap URLs + leak HARD/TIGHT; content/audit,
  illustrations/layout, Lambda, overflow, tsc, lint 0 errors; final UX review clean. Static
  e2e Desktop 452/4 skipped, iPhone 439/17, iPad 440/16 — all green.
Next: monitor CI/dev deployment and real mixed-exam/AI-help usage; consider more reviewed
  topicId mappings before extending mixed exams. Continue Search Console/funnel evaluation.
Notes: custom journey preserves navigation/focus and post-completion review is read-only.
  No production data migration; old exam records stay summary-only.

---

## 2026-11-08 — Exam preparation Phase 3
Git HEAD: `078d3bc` (develop, tree dirty)
Done: added post-answer AI help (simpler/hint/example/why-wrong) to topic/custom quizzes;
  separate `/api/ai-help` + 60/1000 monthly quota through feedback Lambda, grounded topic
  notes, no stored chat; dummy/e2e, analytics, privacy §6.7 and mobile a11y/scroll handling.
Verified: 1751/1751 unit; static build + 435 sitemap URLs + leak HARD/TIGHT; content/audit,
  illustrations/layout, Lambda, overflow, tsc and lint 0 errors; UX review clean. Desktop
  273 + isolated illustration 303/papers 4; iPhone rerun 312/1; iPad rerun 314 all PASS.
Next: Phase 4 mixed written exams, per-question exam-result history and review; then final
  quality/deploy verification. Continue queued Search Console/funnel evaluation.
Notes: programmatic scrolling made immediate to avoid quiz races; illustration decode waits
  raised to 30s after varying valid-image timeouts. No production data migration required.

---

## 2026-11-08 — Exam preparation Phase 2
Git HEAD: `4b754d9` (develop, tree dirty)
Done: added `/mistakes`, derived from attempts with legacy-safe snapshots, two-correct
  resolution and first/latest improvement; weak-topic custom tests and Progress links.
  No second mistake store or migration; cross-subject attempts retain real subjects.
Verified: 1747/1747 unit; static build + 435 sitemap URLs + leak HARD/TIGHT; content/audit,
  illustrations/layout, Lambda, overflow, tsc and lint 0 errors. Desktop e2e 449/4 skipped;
  iPhone timeout rerun 312/1; iPad 266 + isolated illustration rerun 303/303; UX review clean.
Next: Phase 3 contextual AI help with a separate quota/provider contract and privacy update;
  then Phase 4 richer written exams. Continue queued Search Console/funnel evaluation.
Notes: iOS illustration/mixed-review timeouts passed in isolation; mixed-review now uses the
  shared `completeQuiz` helper. No commit/push yet in this entry; no production data changes.

---

## 2026-11-07 — Exam preparation Phase 1
Git HEAD: `c4ac793` (develop, tree dirty)
Done: documented `exam-preparation-implementation-plan.md`; added `/custom-test` with
  subject/year/topic/count/difficulty/timing controls and server-side balanced draws;
  shared quizzes now review exact answers, retry mistakes and drill similar variants.
  New attempts optionally sync selected choices + question snapshots; legacy rows unchanged.
Verified: 1742/1742 unit; static build + 435 sitemap URLs + leak HARD/TIGHT; content/audit,
  illustrations/layout, Lambda builds, tsc, links and 375px overflow PASS; lint 0 errors
  (35 baseline warnings). Static e2e: Desktop 447/4 skipped, iPhone 434/17, iPad 435/16.
Next: Phase 2 derived mistake notebook, weak-topic test creation and retry improvement;
  then Phase 3 contextual AI help. Continue queued analytics/funnel and SEO evaluation.
Notes: fresh UX review passed 12 screenshots at 375/1280, light/dark; Test/Quiz/Exam wording
  and Test replacing Review in main nav consciously retained. Pre-existing analytics/planning
  edits preserved. No commit, push or deploy; no data migration required.

---

## 2026-11-06 — Develop and main CI restored
Git HEAD: `c4ac793` (develop, tree dirty)
Done: committed and pushed the Playwright 1.64.1 upgrade; fast-forwarded main to the
  same commit, restoring both branches and deploying dev and prod successfully.
Verified: develop run 42225768258 and main run 42228565172 both SUCCESS; build,
  Semgrep, OSV, illustrations, all three e2e devices and the applicable deploy green.
Next: deploy the queued analytics work and continue the question-funnel analysis;
  obtain Search Console data and evaluate the illustration/set-3 batches before more content.
Notes: unrelated pre-existing analytics and planning edits remain uncommitted and untouched.

---

## 2026-11-05 — Playwright Ubuntu 26.04 CI compatibility
Git HEAD: `99a1c1a` (develop, tree dirty)
Done: upgraded `@playwright/test`, `playwright` and `playwright-core` from 1.60.0
  to 1.64.1 in package.json/package-lock.json; 1.64.1 explicitly supports ubuntu26.04,
  fixing the four CI jobs that failed before browser installation completed.
Verified: Chromium install PASS; illustrations + layout PASS; 1736/1736 unit;
  Desktop Chrome e2e 439 passed/10 skipped with `--workers=1`; diff check PASS.
Next: commit and push the dependency upgrade, then confirm the develop CI/CD run;
  deploy the queued analytics work and continue the question-funnel analysis.
Notes: dependency-only change; no UX review needed; pre-existing workspace edits preserved.

---

## 2026-11-04 — Quiz abandonment investigation and question funnel
Git HEAD: `99a1c1a` (develop, tree dirty)
Done: queried 90d production raw events by session: 14 maths/mixed sessions (9 mixed,
  5 topic), 21 starts/0 completions; topic starts double on the initial grouped reseed.
  Static maths + mixed-review journeys complete on Desktop/iPhone, so no general blocker.
  Added anonymous `quiz_question_answered` (position/total/correct/source) to both flows,
  schema/report labels, callback position data, taxonomy docs and unit/e2e coverage.
Verified: 1736/1736 unit; tsc PASS; focused eslint 0 errors (6 baseline warnings);
  build:static 434 URLs + leak HARD/TIGHT; focused static e2e 2/2 Desktop + 2/2 iPhone.
Next: deploy site + analytics Lambda together, then compare sessions reaching Q1/each step/
  results; keep Search Console and illustration/set-3 evaluation ahead of more content.
Notes: starts remain mount/redraw events; Try Again still completes without a new start or
  timer reset. No UX change/waiver needed. No commit/push/deploy; production data unchanged.

---

## 2026-11-03 — IGCSE Chemistry targeted gap wave shipped
Git HEAD: `d06bbd9` (develop, tree dirty)
Done: added `chem-igcse-periodic-table`, `chem-igcse-formulae-equations` and
  `chem-igcse-chemical-analysis` (7 notes/12 cards/15 q + reviewed SVG each); Extended acids
  (+2 notes/+5 q) and metals (+2 notes/+4 q); registry 303 topics/5,100 q/46 papers.
Verified: official 0620 PDF mapping; content + audit 0/0; illustrations + layout PASS;
  1736/1736 unit; tsc + focused eslint clean; build:static 434 URLs + leak HARD/TIGHT;
  static e2e Desktop 445/4 skipped; three new study pages iPhone 3/3; overflow 375px PASS.
Next: investigate maths + mixed-review completion; obtain Search Console data; evaluate
  illustration/set-3 batches; assess Biology only after discovery review. DP sciences and
  further 0580 maths stay deferred.
Notes: 30d production Chemistry/Biology events 0, so no demand lead claimed. States needed no
  change. Variant groups stayed subject-local. Chrome UX pass waived (content-only); 12 study
  + 4 answered-quiz shots reviewed. No commit/push/deploy.

---

## 2026-11-03 — Main promoted; targeted Chemistry wave planned
Git HEAD: `d06bbd9` (develop, tree dirty — docs only)
Done: fast-forwarded and pushed `main` from `0450702` to `d06bbd9`; selected the next
  IGCSE gap wave in `content-gap-roadmap.md`: Chemistry 0620 periodic table, chemical
  analysis, conditional formulae/equations, plus bounded states/acids/metals rereads.
Verified: branch fast-forward and push succeeded; local `main` and `origin/main` matched at
  `d06bbd9` before returning to develop. Docs-only planning change; no tests rerun.
Next: refresh demand/Search Console evidence and verify the official 0620 PDF before
  authoring; investigate maths + mixed-review completion; evaluate illustration/set-3 batches.
Notes: no Chemistry-vs-Biology demand advantage is measured; Chemistry is selected for
  syllabus value and bounded scope. Variants belong only to this subject review. Biology is
  next IGCSE candidate; DP sciences and further 0580 maths remain deferred.

---

## 2026-10-31 — Minimatch OSV findings fixed
Git HEAD: `3f020cf` (develop, tree dirty)
Done: added a root npm override for transitive `minimatch`, replacing vulnerable
  3.1.5 and 10.2.6 copies with 11.0.3; no suppression added. Development-only
  ESLint dependency paths were affected; no application source changed.
Verified: OSV scanner clean (root + tools); npm audit 0; 1736/1736 unit tests;
  full ESLint 0 errors (35 pre-existing warnings).
Next: push and confirm the GitHub OSV gate; investigate maths + mixed-review
  completion; obtain Search Console data; evaluate illustration/set-3 batches.
Notes: e2e not rerun (development dependency-only change). No commit/push/deploy.

---

## 2026-10-30 — Demand-led paper set 3 batch
Git HEAD: `b1d4e6d` (develop, tree dirty)
Done: added `math-y8`/`math-dp-ai`/`chin-ks3`/`germ-ks3` set 3 (8 q / 20 marks each;
  46 papers / 920 points: M177/A201/B542). Refreshed 90d production analytics selected the
  four: only direct paper starts were Year 8 (4 across 3 sessions); DP AI had 20 relevant
  page views; Chinese/German had completed quizzes. Registry, count pins and roadmap updated;
  all numeric keys re-derived; premium/free wording collisions 0.
Verified: registry check; content + audit 0/0; illustrations + layout PASS; 1736/1736 unit;
  tsc + focused eslint clean; build:static 431 URLs + leak HARD/TIGHT; static e2e Desktop
  442/4 skipped; exams/papers iPhone + iPad 9/9 each; all 4 premium pages at 1280/375px
  (0 KaTeX errors/overflow), plus a complete Year 8 answer→review→results run.
Next: investigate maths + mixed-review completion; obtain Search Console data; evaluate the
  illustration pilot and both set-3 batches before more; next subject-specific IGCSE gap wave.
Notes: demand is small, session-clustered and possibly test traffic, not market-size evidence.
  Content-only UX pass waived (no chrome); direct browser smoke used. No commit/push/deploy.

---

## 2026-10-28 — IGCSE science set 3, illustration pilot and Biology wave 2
Git HEAD: `0450702` (develop, tree dirty)
Done: added `phys-igcse`/`chem-igcse`/`bio-igcse` set 3 (8 q / 20 marks each; 42 papers /
  840 points), 40 SVGs across 10 maths + 10 English topics, and Extended digestion /
  inheritance topics + 2 SVGs. Registry: 300 topics / 5,046 MC questions; all new keys
  reviewed, paper wording collisions 0; roadmap refreshed with measured usage/next queue.
Verified: content + audit 0/0; illustrations + layout PASS; 1736/1736 unit; tsc clean;
  lint 0 errors (35 baseline warnings); build:static 431 URLs + leak HARD/TIGHT; 11 Lambdas;
  overflow 900 PASS; static e2e Desktop 442/4 skipped, iPhone 429/17, iPad 430/16.
Next: investigate maths + mixed-review completion; obtain Search Console data; evaluate the
  pilot, then one demand-led set-3 batch. DP sciences/further maths stay deferred.
Notes: content-only UX waived; 42 SVGs + 16 shots reviewed; small phone labels waived
  (captions + alt text carry the takeaway). 30d analytics: 147 events/121 prod, 0 paper or
  new-science views; Search Console unavailable. No commit/push/deploy. LaTeX hits benign.

---

## 2026-10-25 — CI security findings and Playwright install timeout fixed
Git HEAD: `038d238` (develop, tree dirty)
Done: bumped zod 4.4.3→4.6.7 and transitive undici 7.30.0→7.30.1, clearing
  four new OSV findings without suppressions; raised both Chromium install step
  timeouts from 8→15 min after apt mirror downloads timed out Desktop Chrome CI.
Verified: npm ci + npm audit 0; osv-scanner clean (root + tools); Semgrep 0;
  validate:content + audit:content 0/0; illustrations + layout PASS; unit
  1736/1736; lint 0 errors (35 pre-existing warnings); next build PASS;
  Desktop Chrome e2e --workers=1: 434 passed / 10 skipped / 0 failed.
Next: push and confirm the GitHub OSV + all-device e2e gates, then promote
  develop→main. Resume paper set 3 / illustration-density / Biology wave 2.
Notes: the Ubuntu apt timeout cannot be exercised locally; 15 min remains a
  bounded install step. Static e2e was not rerun in this session.

---

## 2026-10-23 — IGCSE wave 3d: English 0500 (10 topics + 2 skill-drill sets) shipped
Git HEAD: `aef1098` (develop; content commit — this entry rides on top)
Done: completed the in-flight wave 3d per `docs/igcse-wave3-plan.md` §3d (Phase A's 10
  topic JSONs + 10 SVGs + strand plumbing found on disk from an unrecorded prior session).
  **Parent review (3-agent swarm, all 150 MC keys independently re-derived, exam facts
  verified against the official 0500 2027–2029 syllabus PDF): 0 wrong keys**; fixed
  3 wrong-exam-fact prose claims (directed-writing "largest tariff" superlative — Section B
  composition is 40 marks > 1(b)'s 35; extended-response q2 "poetry belongs to Section B";
  accuracy-style P1 2(a) objectives are W1–W3 not W1–W4), 1 ambiguous-key stem
  (comprehension q5 now asks the "most economical quotation"), 8 difficulty retags
  (all topics still 3–5 hard), 1 KS3-ref nit. **Phase B (parent): papers
  `eng-igcse-set-1` (P1-flavoured, free) + `set-2` (P2-flavoured, premium)** — original
  passages (rooftop beekeeper ~210w; "In praise of boredom" ~215w, the UCLan boredom
  research is real), 8 q / 20 marks each, point-based B-markschemes, skill-drill copy
  (never "mock paper"); leak pre-check via audit-leaks window primitives: **0 collisions**
  vs the 345-file corpus. Integration: `eng-igcse` in courses.ts, order.json 34→44,
  registry 298 topics / 39 papers, strand ⇒ english in validate-content (AGENTS.md
  taxonomy + CONTENT_STYLE strand rows updated to match). Count churn: english 34→44,
  papers 37→39, topicCount 288→298, markscheme 740→780 (M144/A176/B460), courses 18→19,
  exams paper links 24→25 + free-response links 37→39, papers set rows/lock rows 37/18→39/19.
Verified: generate:registry + check:registry ✓, validate:content ✓, audit:content **0/0**
  (298 topics / 5,016 questions), validate:illustrations + layout ✓, **1736/1736** unit,
  tsc ✓, eslint clean on touched paths, build:static ✓ (leak HARD+TIGHTENED,
  verify:sitemaps **429 URLs**, +16 indexable incl. the new /igcse/english hub),
  audit:overflow --all PASS (894 pages, 375px), churned e2e (exams/papers/diagnostics/
  seo/app) **46/46** Desktop Chrome `--workers=1`, **test:e2e:static Desktop Chrome
  `--workers=1`: 440 passed / 4 skipped / 0 failed**.
Next: illustration-density pass (math+english first), paper set 3 per course. Biology
  wave-2 additions recorded in plan §4. Promotion develop→main pending user decision.
Notes: **UX pass WAIVED** (content-JSON-only wave) — 4 spot screenshots in
  `ux-screenshots/content/wave3d/` (igcse/english hub mobile; p1-summary study mobile
  light; directed-writing study desktop dark; narrative quiz mobile) + 4 of 10 new SVGs
  eyeballed (paper-structure, summary-funnel, timed-arc, formality-spectrum) — all
  clean/accurate. The ≥5-distinct-topics paper convention bends for English skill drills
  (plan §3d positions the sets by exam skill, not topic). No `$` anywhere in the new
  content, so no display-math measuring needed.

---

## 2026-10-23 — Security sweep: 10 OSV findings cleared (next 16.4.2, vitest 4.1.12, vite 8.3.5)
Git HEAD: `1517719` (develop; dep-bump commit — this entry rides on top)
Done: nightly Security Scan was red 2026-10-21/22/23 (OSV-Scanner job; Semgrep green).
  Bumped next ^16.3.8→^16.4.2 (GHSA-2464-fhr4-w9xw + GHSA-673q-mjm6-r5xr 9.5 RCEs,
  GHSA-p3m5-59mp-jv5r 8.2 DoS — all server-runtime, no exposure in the static export,
  but the gate doesn't care), vitest + @vitest/coverage-v8 →^4.1.12 (@vitest/mocker
  2 CVEs), transitive vite 8.0.16→8.3.5 (5 CVEs), eslint-config-next →^16.4.2 to track.
  Removed the stale GHSA-vfj7-8cjw-p6xm braces ignore — advisory re-scoped upstream
  (modified 2026-10-02), no longer matches braces@3.0.3; scanner flagged it as an
  unused ignore. npm 10.9.8 arborist crashes (edgesOut null) on vitest 4.1.12's
  optional peer @vitest/browser-playwright@5.0.5 — workaround: --legacy-peer-deps,
  then plain `npm install` to restore peer-only lock entries (npm ci verified);
  recorded in AGENTS.md.
Verified: in a CLEAN worktree at HEAD+changes (working tree holds the in-flight
  English 0500 wave): osv-scanner clean; npm ci from scratch ✓; unit 1735/1735 ✓;
  next build ✓ (16.4.2 Turbopack, 1128 pages); lint 0 errors (35 pre-existing
  warnings; react-hooks plugin unchanged 7.1.1); e2e --workers=1 per project:
  Desktop Chrome 434/434 ✓. iPhone SE 3 failed / iPad Pro 2 failed, chased:
  2 were load flakes (pass in isolation); the deterministic one (mobile-navigation
  breadcrumb strict-mode — 2 navs transiently during dev cold-compile hydration)
  reproduces IDENTICALLY at the same commit with OLD deps → pre-existing local
  dev-mode race, not the bump; CI green at this commit (CI retries: 2, local 0).
Next: **wave 3d — English 0500 (10 topics + 2 sets) is IN FLIGHT in the working
  tree** (10 topic JSONs + 10 SVGs + schema/courses/order edits; registry NOT yet
  regenerated → topic-order/diagnostics/exams unit specs fail on the dirty tree
  until `generate:registry` + count churn run). Then: illustration-density pass
  (math+english first), paper set 3 per course. Biology wave-2 additions in plan §4.
Notes: new local e2e flake class — mobile-navigation "long topic titles" strict-mode
  (duplicate breadcrumb nav during dev-mode hydration under cold compile; SSR HTML
  has 1 nav, warm server never reproduces, static export unaffected). Not user-facing.
  Watch tonight's nightly scan (03:17 UTC) for green.

---

## 2026-10-13 — IGCSE wave 3c: Biology 0610 (14 topics + 2 paper sets) shipped
Git HEAD: `bfd823f` (develop; content commit — this entry rides on top)
Done: executed `docs/igcse-wave3-plan.md` §3c. **Found Phase A already complete on disk
  from an unrecorded prior session** (14 untracked topic JSONs + 14 SVGs, structurally
  sound: 7/12/15, correctIndex ~4/4/4/3, ≥3 hard each) and continued from there. **Phase 0
  (parent duty): every badge cross-checked against the official Cambridge PDF** (0610
  2026–2028, Version 1 — `/tmp/0610-syllabus.pdf`, layout-mode column extraction — the
  plain-text "Core Supplement" merged header means single-column, NOT all-Core; column
  position decides). Verdicts: all 3 extended tags HOLD (circulation-extended = §9.1–9.4
  Supp; genetics-extended = §4.1.4 + §17.1–17.3 Supp — **mitosis incl. stem cells is
  Supplement-only in 2026–2028**, a change from older versions; homeostasis-extended =
  §14.1.8–10 / 14.2.5–9 / 14.3.5–6 / 14.4.3–8 Supp); `bio-igcse-plant-physiology`
  correctly UNTAGGED (teaches Core 14.5 tropism definitions → MIXED). **Parent review
  (3-agent swarm, 210 keys hand-re-derived): 1 wrong key found + fixed**
  (molecules-enzymes q15 correctIndex 2→1 — key contradicted its own explanation) + 14
  minors fixed (Supplement-2.2.3 label on cells n7, syllabus-citation offsets in
  photosynthesis/homeostasis/heart-circulation, dangling cross-ref to a nonexistent
  Extended digestion topic, 1 difficulty tag, "red blood cells never leave the blood").
  One swarm claim REJECTED (translocation 8.4 = Supplement-only, confirmed by column
  position). **Phase B (parent)**: papers `bio-igcse-set-1` (Core, free) + `set-2`
  (Extended, premium), 8 q / 20 marks each; leak pre-check via the audit's window
  primitives caught 66 collisions across 5 questions (mostly vs bio-ks3-set-1 + the new
  free topics) — reworded on the premium side, re-checked 0. **3 display-math blocks
  clipped at 320px** (cells formula + worked example, photosynthesis symbol equation) —
  re-authored to FIT (syllabus-worded labels; the equation to unicode prose per the
  bio-photosynthesis-1 corpus convention); re-measured 0. Integration: order.json 14→28,
  `bio-igcse` in courses.ts after bio-ks3, registry 288 topics / 37 papers. Count churn:
  biology 14→28, papers 35→37, topicCount 274→288, markscheme 700→740 (M144/A176/B420),
  courses 17→18 — plus a NEW churn class: `seo.spec.ts`'s no-hub negative case
  (biology→geography) and `app.spec.ts`'s biology-page substring locators (strict-mode
  collision with the new topic titles → role+exact locators); both recorded in AGENTS.md.
Verified: generate:registry + check:registry ✓, validate:content ✓, audit:content **0/0**
  (288 topics / 4,866 questions), validate:illustrations + layout ✓, **1735/1735** unit
  tests, tsc ✓, eslint clean on touched paths, `build:static` ✓ (leak gate HARD,
  verify:sitemaps **413 URLs** all live+indexable, 681 noindex excluded),
  audit:overflow --all PASS (864 pages, 375px), measure-display-math 320px: 0 clipped,
  42-page sweep (14 topics × 3 surfaces) 0 `.katex-error` / 0 overflow, e2e churned specs
  12/12 + seo 14/14 (Desktop Chrome, `--workers=1`), **`test:e2e:static` Desktop Chrome
  `--workers=1`: 429 passed / 4 skipped / 1 failed → the failure was the app.spec.ts
  locator defect above (real test bug, not content), fixed and re-run 20/20 green**.
Next: **wave 3d — English 0500 (10 topics + 2 sets)** per plan §3d (last wave-3 subject;
  its strand field and 2027–2029 window are settled in §1). Roadmap afterwards:
  illustration-density pass (math+english first), paper set 3 per course. Biology wave-2
  additions recorded in plan §4: Extended digestion (Supp 7.4.6–8, 7.5.3–5) and Extended
  inheritance (17.4.13–18, 18.1.9–10, 18.3.4–6) have no topic home.
Notes: **UX pass WAIVED** (content-JSON-only wave) — 4 spot screenshots in
  `ux-screenshots/content/wave3c/` (igcse/biology hub mobile — picks up the subject
  automatically; study cells mobile light; study homeostasis-extended desktop dark; quiz
  inheritance mobile) all clean. New capture script `scripts/capture-wave3c-ux.mjs`
  (42-page sweep + spots, against the built export). Illustration visual review: 4 of 14
  new SVGs eyeballed (heart, reflex arc, DNA, Punnett) — accurate. The 0610 PDF +
  extracted text are in /tmp — re-download for any recheck (URL in the wave plan's
  research notes; cambridgeinternational.org/Images/697203-2026-2028-syllabus.pdf).

---

## 2026-10-11 — IGCSE wave 3b: Chemistry 0620 (15 topics + 2 paper sets) shipped
Git HEAD: `75b95e8` (develop; content commit — this entry rides on top)
Done: executed `docs/igcse-wave3-plan.md` §3b. **Phase 0 (parent duty, new this wave):
  every 0620 Core/Supplement badge cross-checked against the official Cambridge PDF**
  (2026–2028, Version 2 Aug 2026 — `Images/697205-…-syllabus.pdf`). Verdicts: 9 predictions
  held; `mole-calculations`, `redox`, `energetics` are **MIXED** (Aᵣ/Mᵣ, O₂-transfer redox
  and exo/endothermic definitions are Core in 2026–2028) → `level` omitted per the
  never-tag-a-mixed-topic rule; topic 14 confirmed MIXED → **split executed**:
  `chem-igcse-organic-reactions` (Core) + `chem-igcse-organic-extended` (Extended). 15
  topics, `level` only on bonding-extended/equilibrium/organic-extended. **3a leftovers
  closed**: H₀ = 2.2×10⁻¹⁸ s⁻¹ confirmed verbatim (6.2.3 Supp 10); Kelvin↔°C conversion
  confirmed Core (2.1.3 Core 2) — no physics fixes needed. **Phase A**: 4-agent swarm;
  quota 403 killed 3 agents mid-run, resumed cleanly after reset (agent-4's finding: the
  brief's checker snippet had a `yield`-in-`forEach` syntax bug — fixed to `yield*`, worth
  fixing in the template). Each topic 7/12/15 + 1 SVG, correctIndex ~4/4/4/3, keys
  hand-derived + node-verified by children, spot-verified by parent. **Phase B (parent)**:
  papers `chem-igcse-set-1` (Core-leaning, free) + `set-2` (Extended-leaning, premium),
  8 q / 20 marks each, all keys node-verified; leak pre-check via the audit's own window
  primitives caught ONE collision (set-2 q3's "more energy is released than absorbed" vs
  the energetics note) — reworded on the premium side, re-checked 0. Integration:
  order.json 13→28, `chem-igcse` in courses.ts after chem-ks3, registry 274 topics / 35
  papers. Count churn: chemistry 13→28, papers 33→35, topicCount 259→274, markscheme
  660→700 (M142/A174/B384), courses 16→17 — the AGENTS.md list missed `exams.spec.ts:104`
  and the unit diagnostics/exams course lists (grep the old number, as it says).
  **Two parent-side fixes**: (1) `courseCodeFor` stripped `t.level` from the slug, so
  `chem-igcse-bonding` and `-bonding-extended` both derived `CHEM-IGCSE-0620-BONDING` —
  level tokens now KEPT (verified: only the two new ids carried one, so nothing existing
  changes); (2) **13 display-math blocks clipped at 320px** (caught by the 4-shot UX spot
  review, measured with `measure-display-math.mjs`) — re-authored to FIT (symbolic forms +
  prose labels, two `aligned` breaks, the two hydration equations moved to unicode prose
  per the chem corpus convention); re-measured 0 clipped.
Verified: generate:registry + check:registry ✓, validate:content ✓, audit:content **0/0**
  (274 topics / 4,656 questions), validate:illustrations + layout ✓, **1735/1735** unit
  tests (exit-code-checked log, not tail-piped), tsc ✓, eslint clean on touched paths,
  `build:static` ✓ (leak gate HARD, verify:sitemaps **393 URLs** all live+indexable, 648
  noindex excluded), audit:overflow --all PASS (822 pages, 375px), measure-display-math
  320px: 0 clipped on the three math-heavy topics, 45-page sweep (15 topics × 3 surfaces)
  0 `.katex-error` / 0 overflow, e2e churned specs 12/12 + seo 14/14 (Desktop Chrome,
  `--workers=1`), **`test:e2e:static` Desktop Chrome `--workers=1`: 400 passed / 4 skipped,
  2 failed → both re-run green in isolation (283 passed)**: one was a real defect fixed
  (`full-topic-journey`'s h3 substring locator matched both "Atomic Structure" and the new
  "Atomic Structure & Isotopes" → `exact: true`), the other a load flake (illustrations
  serial chain scroll timeout on a chinese topic; the "14 did not run" was its cascade).
Next: **wave 3c — Biology 0610 (14 topics + 2 sets)** per plan §3c (its topic-14 swap is
  already resolved in the plan); then 3d English 0500. Roadmap afterwards:
  illustration-density pass (math+english first), paper set 3 per course. The plan doc's
  status line now records 3a+3b.
Notes: **UX pass WAIVED** (content-JSON-only wave) — 4 spot screenshots in
  `ux-screenshots/content/wave3b/` (igcse/chemistry hub mobile — picks up the subject
  automatically; study mobile light; study desktop dark; quiz mobile) all clean after the
  display-math fixes. The `/tmp/check-topic.mjs` self-check snippet (KaTeX-parse +
  non-ASCII-in-math + rotation/counts) caught everything pre-merge this wave — **zero
  parent-side LaTeX fixes needed, vs 61 in 3a**. Cluster D flagged one optional recheck
  (older 0620 versions listed a "lubricating fraction" — omitted per the verified 2026–2028
  list). Full-page Playwright screenshots composite fixed elements oddly — the blank bands
  in one capture were an artifact; viewport screenshots + span counts are the real check.

---

## 2026-09-28 — IGCSE wave 3a: Physics 0625 (14 topics + 2 paper sets) shipped
Git HEAD: `2ff2895` (develop, pushed; tree clean)
Done: executed `docs/igcse-wave3-plan.md` §3a. **14 new physics topics**
  (`phys-igcse-*`, stage igcse, course 0625) authored by a 4-agent swarm resumed after the
  2026-09-27 quota 403: motion/forces/moments-pressure/dynamics-momentum, energy-work-power/
  thermal-particle-model/thermal-properties, waves-sound/light/nuclear/space,
  electrical-quantities/circuits/electromagnetism — each 7 notes/12 flashcards/15 questions
  (≥3 hard, correctIndex ~4/4/4/3), one SVG figure per topic, all numeric keys hand-derived +
  `node -e` re-verified by the children AND spot-verified by the parent. Level tag only on
  `phys-igcse-dynamics-momentum` (extended) per the locked convention. Overlap guards held (no
  hydraulics/Archimedes/latent heat/dark matter). Papers: `phys-igcse-set-1` (Core, free) +
  `set-2` (Extended, premium), 20 marks each. Integration: order.json 14→28, `phys-igcse` in
  courses.ts after phys-ks3. Count churn: physics 14→28, papers 31→33, topicCount 245→259,
  markscheme points 620→660 (M135/A169/B356), course pins 15→16 in exams/papers/diagnostics
  specs. **Docs commit `16cdfdc` (content-gap-roadmap.md + igcse-wave3-plan.md + backlog pointer)
  had no entry of its own** — recorded here.
Verified: generate:registry + check:registry ✓, validate:content ✓, audit:content **0/0** (259
  topics / 4,431 questions), validate:illustrations + layout ✓, **1735/1735** unit tests, tsc ✓,
  lint 35w/0e (baseline), build:static incl. verify:sitemaps + audit:leaks ✓, audit:overflow
  --all (777 pages) PASS, e2e:static ×3 projects (401/388/389 passed, `--workers=1`). UX pass
  WAIVED (content-JSON-only); 4 spot screenshots `ux-screenshots/content/wave3a/` (hub, study
  mobile light, study desktop dark, quiz mobile) all clean.
Next: **wave 3b — Chemistry 0620 (14 topics + 2 sets)** per plan §3b; then 3c Biology 0610,
  3d English 0500. Roadmap afterwards: illustration-density pass (math+english first),
  paper set 3 per course, difficulty-calibration advisory.
Notes: parent-side fix needed post-swarm — 61 audit:content errors from non-ASCII inside math
  spans (`°`→`^\circ`, `kg·m/s`→`kg m/s` in `\text{}`); children had checked KaTeX-parses but
  not the ASCII rule. Add to future authoring prompts: run the audit's non-ASCII check, and note
  my simple `$`-toggle fixer mis-tracks `$$` display spans (caught the last one by hand).
  Topic URLs are `/subjects/physics/<id>/study` (NOT tier-qualified) — first screenshot pass
  404'd on guessed `/igcse/physics/...` paths. Two child-reported syllabus ambiguities to
  spot-check against the syllabus PDF at 3b kickoff: exact H₀ value Cambridge quotes (used
  2.2e-18 s⁻¹) and whether Kelvin conversion is Core or Supplement (plan said Core).

---
Git HEAD: `24a5d50` (develop, pushed; tree clean)
Done: **(1) found why dev/prod had been stuck on `7d5bcd0`: the Semgrep job failed on BOTH
  `643ff37` and `1c909d1`** (one blocking finding, `unknown-value-with-script-tag` on
  `tests/unit/analytics-report-html.test.ts:117` — a false positive: the hardcoded `NOW_MS`
  timestamp sits next to the test's deliberate `<script>` XSS fixture). Suppressed with the
  repo's standard `nosemgrep` + justification (the `contact-http-handler.test.ts:256`
  precedent) → `fcb34a9`, CI green, deploy-dev ran. **Support bot is live and working:**
  first run `{"ok":true,"polled":4,"newAlerts":4,"delivered":4}` and the 5-minute-later run
  `polled:4, newAlerts:0, skipped:4` — the dedup key works. **(2) #5 — the mobile
  breadcrumb/pill collision.** The fixed account/theme pill (layout.tsx, `fixed top-4
  right-4`, measured 90px wide, so x=269 at 375px / x=214 at 320px) overlays the
  breadcrumb's FIRST line on every mobile page; a long trail's crumb slid beneath it.
  Fixed at the component: `Breadcrumbs` nav gains `max-sm:pr-28` (22px clearance at both
  widths), so the first line wraps instead — no per-page `hideOnMobile` whack-a-mole, and
  the linked middle crumbs stay in the prerendered HTML (the ladder SEO crawl links are
  unaffected). Guard: `mobile-navigation.spec.ts` asserts every first-line crumb ends left
  of the pill on study/quiz/flashcards of the corpus-derived longest title — proven failing
  pre-fix (293 > 214) and passing post-fix; phones only (the pill is `md:hidden` — the first
  version of the assertion hung 30s on iPad Pro waiting for a pill that does not exist).
Verified: semgrep (the CI invocation, all 4 packs) **0 findings**; **1735/1735** unit; tsc
  clean; eslint clean on touched paths; mobile-navigation **5 passed / 4 skipped / 0 failed**
  across all three projects (`--workers=1`); `build:static` green (verify:sitemaps + leak
  gate HARD); audit:overflow PASS (99 pages, 375px). UX-review pass (fresh-context subagent,
  32 shots: corpus longest/shortest titles × study/quiz/flashcards + ladder wall/overview +
  /progress, mobile+desktop × light+dark): **SHIP WITH NOTES, no P0/P1**.
Next: (1) promote develop → main once the `24a5d50` deploy verifies on dev (carries the
  support bot, ladder links, and this fix; the bot's Lambda/table are already live — the
  dev deploy applies the shared terraform root). (2) legal chain → re-open prod billing
  (`BILLING_DISABLED_ENVS`) + footer /pricing link (the last orphan). (3) support-bot v1.1
  backlog (CloudWatch polling, DeepSeek triage, webhook). Open decisions unchanged:
  difficulty-tag ruling, HKD presentment, analytics TTL vs PITR, DeepSeek key → SSM.
Notes: **Waivers (UX pass):** (a) `max-sm:pr-28` also insets a `currentAsHeading` h1 line by
  112px — invisible today (all such titles are short), revisit if a long-titled page adopts
  `currentAsHeading`; (b) the breadcrumb/ capture sheet has no `control-study-*` (20 shots,
  not 24) — trails are structurally identical across the three surfaces and the worst case
  is covered; (c) the quiz difficulty chip row ends ~10px from the pill at 375px — not
  clipped, untouched by this change, but a 4th chip on mobile would collide. **The
  deploy-dev smoke already asserts `aws lambda get-function iblearn-support-bot`, and the
  first-run proof is the `[support-bot] run:` log line — both now confirmed.** Playwright's
  'iPhone SE' is the 320×568 first-gen device — the pre-fix failure measured at 320px, not
  375.

---

## 2026-09-26 (session 18) — §2.E ladder/2 orphans fixed; indexable orphans 16 → 1 (/pricing only)
Git HEAD: `643ff37` (develop, tree dirty at time of writing — committed with this entry)
Done: the 15 orphaned `/exams/<course>/ladder/2` pages (docs/content-backlog-review.md §2.E
  item 2). Root cause: `LadderOverviewClient` rendered score-locked rows as `<div>`, so the
  prerendered ladder-hub HTML carried no href to level 2. Fix: score-locked FREE levels now
  render as `<Link>` (lock icon + hint + opacity-70 unchanged); the bare locked wall in
  `LadderRunnerClient` gained the premium branch's chrome (Breadcrumbs + h1 + "Go to Level
  N-1" link) — a P1 the standing UX-review pass caught (the linked row made the wall a
  first-class destination). Guards: `tests/e2e/ladder.spec.ts` (level-2 link on fresh profile
  + click-through to the wall) and `tests/e2e/seo.spec.ts` (the href asserted in the RAW
  prerendered HTML — the crawler view — for math-y7/math-igcse/math-dp-ai). `/pricing` stays
  the one remaining orphan BY DECISION: footer link timed with `BILLING_DISABLED_ENVS` removal.
Verified: **1735/1735** unit, tsc clean, e2e ladder+seo 21/21 (Desktop Chrome, workers=1),
  `build:static` green (verify:sitemaps + leak gate HARD), **`audit:links`: "indexable pages
  no page links to (1) — /pricing"** (16 → 1). UX-review subagent pass: SHIP after the P1
  wall fix; two P2s formally WAIVED (locked-row contrast ~2–3.7:1, shadow-only dark-mode
  hover — both pre-existing corpus patterns, unchanged by this diff; screenshots in
  ux-screenshots/ladder-links/).
Next: legal chain → re-open prod billing (footer /pricing link rides with it); support-bot
  v1.1 backlog. Newly observed, unqueued: mobile breadcrumb's middle crumb clips under the
  fixed account/theme pill (site-wide, pre-existing — seen on locked-wall shots).
Notes: level 2 stays indexable by design (`noindex` would contradict the free-tier contract);
  premium levels 3–5 stay inert divs inside the LockedFeature tease (noindex — no orphan).

---
Git HEAD: `7d5bcd0` (develop, tree dirty at time of writing — this change set is committed with this entry)
Done: **promoted develop → main** (ff `2c4e3d4..7d5bcd0`, pushed) after dev verified
  (`dev.octavlearning.com/version.json` = `7d5bcd0`) — sessions 15–16 content + math
  scroll-shadow now deploy to PROD. **Support bot v1** (docs/support-bot-plan.md, decisions
  locked §9): `src/lib/support-bot/` (types, rule-based triage for all 8 §3.1/§3.2 signals,
  day-keyed anomaly detection, DynamoDB + dummy storage, deps seam, `pollAndAlert` handler,
  Resend delivery + escaped HTML/text email) + `lambda/support-bot/` EventBridge adapter +
  terraform (new `octav-support-alerts` table — PK alertId === dedup key, GSI1
  status→createdAt, TTL 90d, deletion-protected, NO PITR by design; new `support_bot`
  module: iblearn-support-bot, nodejs24.x/arm64/256MB/60s, `rate(5 minutes)`, IAM:
  GetItem/PutItem/UpdateItem on alerts, **Scan** on octav-contact — no GSI there, Query on
  analytics-events) + CI (build-lambdas 10→11, `TF_VAR_support_bot_env`, `aws lambda
  get-function` smoke in both deploy jobs) + **S6**: daily report email "Open alerts"
  section (open+acknowledged, counts by severity + top 3, wired iff `SUPPORT_ALERTS_TABLE`
  set, best-effort — a failed read never fails the report). Design deviations from the plan
  doc, all deliberate: alertId = dedupKey (plan's GetItem-dedup impossible as drawn);
  anomaly dedup day-bucketed not hour-bucketed (aggregates are day-keyed); error_spike +
  ai_quota_exhaustion detectors implemented but DORMANT (ingest taxonomy has no such events);
  traffic_drop uses prod-host event volume not DAU (anonymous aggregates can't compute DAU).
  AGENTS.md gained the support-bot bullet + stale counts fixed (eight→nine tables,
  10→11 functions).
Verified: **1735/1735** unit tests (+108: support-bot 89 + analytics-report 19), tsc clean,
  eslint clean on touched paths, terraform fmt + `validate` clean (envs/prod,
  `-backend=false`), `npm run build:lambda` builds all 11 zips.
Next: watch the develop deploy — first real bot proof is the `[support-bot] run:` log line
  in `/aws/lambda/iblearn-support-bot` within 5 min of apply, and tomorrow's daily report
  should carry the "Open alerts" section. Then: legal chain → re-open prod billing
  (`BILLING_DISABLED_ENVS`); §2.E remainder (ladder/2 orphans, footer /pricing); v1.1 bot
  backlog (CloudWatch polling, DeepSeek triage, webhook).
Notes: no new secrets needed (EMAIL_PROVIDER/ANALYTICS_ADMIN_EMAILS reused; SUPPORT_BOT_ENV
  optional). First apply creates table + Lambda together — no ordering hazard. If
  EMAIL_PROVIDER is unset the bot fails closed loudly in CloudWatch, not silently.

---

## 2026-09-26 (session 16) — C CLOSED: authored variant groups for the last 26 topics; 245/245 surface fresh variants
Git HEAD: `39ae47d` (develop, tree dirty at time of writing — committed as `fffd432` + `7d5bcd0`)
Done: **the 26 non-parameterizable topics got authored variant groups** (five parallel
  clusters, ~340 new questions, ~12–15 groups / 26–30 questions per topic, the chem-bonding-1
  shape): math-yr7 ×6, math-yr8/yr9 ×3, chem ×4 + phys-energy-resources-1, DP AI ×6, DP
  AA/AI ×6. Four chem topics turned out to be already group-expanded by the 2026-08-13 batch —
  but with correctIndex clustered on position B (chem-earth-1 was **2/21/2/2**), which this
  pass rotated to ~uniform everywhere (permuting choice ORDER only on existing questions whose
  explanations name values, never positions). Two real defects found on the way: **(1)**
  `math-yr7-nets-3d-shapes` q9 had THREE correct answers (two distractors were also non-nets)
  — distractors replaced with genuine nets; **(2) a currency-literal class**: bare `$3 … $2`
  prose pairs as math delimiters — 7 sites fixed with the `\\$` escape
  (`math-dp-ai-functions` note + q9 stem/expl + q19 expl, `math-yr8-straight-line-graphs` q15
  stem/expl, `math-statistics-1` q15 stem/expl — a corpus sweep for digit-leading multi-word
  "spans" found all of them; the `$n$th …` hits are leftmost-pairing false positives).
  **245 of 245 topics now surface fresh variants on retake** (219 templated + 26 grouped, 14
  overlap); `docs/content-backlog-review.md` §2.C/§3 updated to CLOSED.
Verified: generate:registry + check:registry ✓, validate:content ✓, audit:content **0/0** ✓ (245 topics / **4,221** questions), **1627/1627** unit tests, tsc clean, lint **35w/0e**
  (baseline), `build:static` green (leak gate HARD — the authoritative run, since each
  cluster's own build used a stale registry), audit:overflow PASS (375px), quiz-page render
  spot-check on voronoi / chem-earth-1 / constructions at 375px: 0 `.katex-error`. Each
  cluster hand-derived its numeric keys and re-verified with scratch `node -e` before writing;
  ~12 choice-order permutations were confirmed safe by grepping explanations for positional
  references.
Next: **(1) promote develop → main** (generators + variant groups + the scroll-shadow fix are
  all content-side; `BILLING_DISABLED_ENVS` untouched). (2) the support bot (S1 → S2 → S3 →
  S5 → S6). (3) the rest of §2.E. (4) the legal chain → re-open prod. Open decisions
  unchanged: difficulty-tag ruling, HKD presentment, analytics TTL vs PITR, DeepSeek key → SSM.
Notes: **the five-agent swarm failed at launch on the 5-hour quota (403) and was RESUMED with
  full briefs after reset — resuming with the original prompt works fine even when the agent
  never started.** Gate numbers quoted by parallel subagents are NOT trustworthy (each saw a
  mid-merge tree and a stale registry); the parent's post-merge run is the only authoritative
  one. One pre-existing defect left as recorded, not fixed: none — both findings were fixed
  this session.

---

## 2026-09-26 (session 15) — review P2s closed (math scroll-shadow + table-cell seam); C's residue: 9 generators, 219/245 templated
Git HEAD: `2c4e3d4` (develop, tree dirty — the whole change set is uncommitted)
Done: **(1) The reviewer's P2 — clipped formulas with no scroll affordance.** Display math
  (`MathExpression` display mode) now carries `math-scroll` (globals.css): a CSS-only
  cover/shadow pair (`background-attachment: local, scroll`) that shows a right-edge gradient
  iff the formula overflows and vanishes at scroll end — no JS, no false positives (a
  full-edge sweep found none). Measured via new `scripts/measure-display-math.mjs`: 12 blocks
  clipped at 320px on the three flagged topics. Two re-authored with `aligned` breaks so they
  FIT: the pythagoras ladder worked example (its answer `≈ 4.27 m` was off-screen — now fully
  visible at 320px) and the 3×3 determinant expansion (461px → 3 rows, fits). The rest rely on
  the shadow. **(2) Table-cell `$$` seam:** `StudyNoteBody` th/td now route through
  `renderLineContent` (a future `$$…$$` in a cell renders as display math instead of literal
  `$`; no corpus instance today). **(3) Doc inconsistencies:** CONTENT_STYLE.md:145 rewritten
  to the corpus convention (`£$78$`; `\$` for a literal dollar; fullwidth ＄ legacy);
  typesafe-ai-reviewed.md's status note records `multi_display_math`'s deletion and marks §2
  as dated history. **(4) C's residue — 9 new generators, all four shortlist rows CLOSED:**
  `math-surds` → math-yr9-surds; `math-quadratic-graphs` → math-yr9-quadratic-graphs (a
  SEPARATE generator, so the three existing `math-quadratic` hosts' draws are untouched);
  `chem-ion-tests`/`chem-separation`/`chem-organic-series`/`chem-gas-pressure` (Boyle's-law
  arithmetic, not a table — designed from the host's questions) → the four chem topics;
  `phys-refraction` (n = c/v with exactly-dividing indices, no Snell numerics — off-level for
  the KS3 host) / `phys-weight` (W = mg) / `phys-transformer` (the backlog's "orbital period"
  pairing was wrong — the host drills turns ratios) → the three phys topics. **64 generators,
  219 of 245 templated (239 placements)**; unwired 26 (maths 21, chem 4, phys 1 — all
  non-parameterizable → authored variant groups). New repo scripts: `measure-display-math.mjs`,
  `capture-study-notes.mjs` (targeted note capture; AGENTS.md updated).
Verified: generate:registry + check:registry ✓, validate:content ✓ (245 topics / 3945
  questions, 20-seed template sweeps), audit:content **0/0** ✓, **1627/1627** unit tests (+36:
  per-generator suites with independently recomputed answers, the table-cell `$$` case, the
  math-scroll class pin), tsc clean, lint **35w/0e (baseline)**, `build:static` green (leak gate
  HARD, verify:sitemaps 352), audit:overflow PASS (99 pages, 375px), e2e mobile-navigation
  iPhone SE 3/3. Browser spot-check of all 9 newly wired quizzes at 375px: 0 `.katex-error`, no
  overflow. UX pass (fresh-context subagent, 14-shot sheet + 4 directed captures):
  **SHIP WITH NOTES, no P0/P1** — the P1 (determinant note not on the sheet) was closed with a
  directed capture at 375px both themes; the P2 (dark shadow too subtle) was fixed
  (alpha 0.45 → 0.55) and re-verified.
Next: C's residue is now ONLY the ~26 non-parameterizable topics (authored variant groups).
  Then: the support bot (S1 → S2 → S3 → S5 → S6, §9 decided), the rest of §2.E (footer
  `/pricing` when billing reopens, the 15 `ladder/2` orphans, orphan detection into
  verify:sitemaps), and the legal chain → delete `BILLING_DISABLED_ENVS`. Open decisions
  unchanged: difficulty-tag ruling (~950 retags), HKD presentment, analytics TTL vs PITR,
  DeepSeek key → SSM.
Notes: **Waivers:** (a) the remaining clipped formulas (phys moment 385px, several matrices
  worked-example lines 283–346px) rely on the shadow rather than re-authoring — measured, and
  the affordance is the point of the fix; (b) in LIGHT mode the shadow's cover is card-white
  but display math inside an indented code block sits on gray-50 — an imperceptible halo
  (#fff on #f9fafb), accepted rather than threading context through MathExpression (dark mode
  agrees exactly); (c) "vanishes at scroll end" is verified by the CSS logic, not screenshots
  (scroll-position-0 captures only). **The cover/shadow trick needs the cover OPAQUE over the
  shadow's full width** (solid ≥ 1.25rem) or the shadow bleeds through at scroll end.
  Two backlog rows were mislabelled (orbital period → phys-magnetism-1; chem-states-1 as a
  "table") — reading the hosts' questions, as the backlog itself mandates, caught both.

---

## 2026-09-25 (session 14d) — report-only `audit:latex` shipped; the backslash repair promoted to PROD
Git HEAD: `936baf6` (develop == main, tree clean; this entry is the docs commit on top)
Done: **(1) `npm run audit:latex`** (`scripts/audit-latex.mjs`) — the missing-backslash auditor, as a
  REPORT-ONLY tool by decision (it always exits 0): triage is per-hit judgement and a rule with false
  positives would break `audit:content`'s 0-warning gate. It derives its 838-name command vocabulary
  from the corpus itself, scans MATH SPANS only, and lists the known-benign hits separately instead of
  dropping them (`min`/`max` subscript labels, `^nP_r` notation, `times` inside `\text{($n$ times)}`).
  **(2) The backslash repair was promoted to PROD** (`main` `6493220` → `936baf6`) after DEV verified it
  live, which is the third promotion of the session.
Verified: **DEV and PROD, live, both 375px and 320px: the vectors page renders 237 KaTeX nodes with 0
  `.katex-error`, no bare command word in visible text (KaTeX MathML stripped from the check), and no
  overflow**; correlation page 0 errors with no visible `approx`. Locally: on the repaired corpus the
  auditor reports none lost + 28 benign; un-fixing one known site makes it report exactly
  `math-dp-ai-vectors — 1 site(s): sqrt×1` with context (so it demonstrably detects its target); lint
  35w/0e.
Next: the queue is unchanged from 14c — the reviewer's P2s (a too-wide embedded formula is clipped
  with no scroll affordance at 375px on `phys-simple-machines-1` / `math-pythagoras-myp` /
  `math-dp-ai-matrices`; the table-cell `$$` seam), C's residue (35 unwired topics), the support bot
  S1 → S2 → S3 → S5 → S6, the rest of §2.E, and the legal chain (then delete `BILLING_DISABLED_ENVS`).
Notes: **the auditor's first version was unusable and that is the lesson worth keeping:** scanning whole
  note bodies instead of math spans produced **5,085 hits, almost all of them the English words `angle`,
  `triangle`, `prime`, `bar`** — a reminder that a detector's false-positive rate decides whether anyone
  will ever read its output. Also: a background deploy watcher pinned to an exact commit becomes a false
  FAIL the moment a newer commit is pushed (it polls for a SHA the deploy will never serve — it happened
  twice today); re-point it at the new HEAD or drop it. And `node scripts/*.mjs` checks MUST live inside
  the repo, not `/tmp`: `playwright` cannot resolve from there, which silently cost two verification
  runs today (the watcher reports "landed" and then the check dies with `ERR_MODULE_NOT_FOUND`).

---

## 2026-09-25 (session 14c) — 129 lost LaTeX backslashes restored; the display-math fix promoted to PROD
Git HEAD: `277e436` (develop, tree clean; this entry is the docs commit on top)
Done: **(1) `math-dp-ai-vectors` was showing students the literal words `sqrt`, `mathbfi`,
  `overrightarrowAB`, `lambda`, `quad`, `checkmark` …** — 127 LaTeX commands had lost their leading
  backslash inside math spans across notes 0/1/2/4/5, plus 2 × `\approx` in
  `math-dp-ai-correlation-regression`. Note-body only; flashcards and questions are clean in both.
  Candidates were derived from the CORPUS's own LaTeX vocabulary (838 names) instead of a hand-written
  list, and each class was read in context before applying. **Rejected as false positives, not "fixed":**
  `a_{min}`/`a_{max}` (subscript labels) and `^nP_r` (permutation notation) in
  `math-igcse-bounds`/`math-dp-aa-probability`, and two `times` that are the English word inside
  `\text{($n$ times)}`. **(2) The embedded display-math fix was promoted to PROD** (`main`
  `90c5d84` → `6493220`) after DEV verification.
Verified: vectors page renders **237 KaTeX nodes with 0 `.katex-error` at 1280px and 375px and no bare
  command word in VISIBLE text** (the hidden KaTeX MathML copy is stripped from that check — it
  legitimately contains the LaTeX source, which is what made a naive `includes('approx')` check
  useless); correlation page renders `r≈0.794` with no bare `approx`; `audit:overflow` PASS at 375px
  AND 320px across 735 pages; `build:static` green (leak gate HARD); validate:content, audit:content
  **0/0**, check:registry, tsc clean. **DEV, live:** the three previously-broken study pages measured
  **0 leaf nodes showing a `$`** and no overflow at 320px and 375px; PROD promoted on that basis (its
  own live check was still running when this entry was written).
Next: **(1) productionise the missing-backslash detector?** The class has now bitten twice (2026-09-05
  and today), and the scanner exists — it flags bare command names from the corpus vocabulary inside
  math spans. It is NOT a gate today only because of the hand-triaged false positives listed above; a
  future session should either encode that exclusion list with tests or keep it as a report-only
  script. **(2) The reviewer's P2s from 14b** (a too-wide embedded formula is clipped with no scroll
  affordance at 375px on `phys-simple-machines-1` / `math-pythagoras-myp` / `math-dp-ai-matrices`; the
  table-cell `$$` seam). **(3) C's residue — 35 unwired topics.** **(4) the support bot** S1 → S2 → S3 →
  S5 → S6. **(5) the rest of §2.E.** **(6) the legal chain** → then delete `BILLING_DISABLED_ENVS`.
Notes: **never edit escaped JSON text to fix content — transform DECODED strings and write back exact
  JSON literals.** Two raw-text attempts broke the file (`Invalid \escape`, then `bad escape \o` from
  `re.sub`'s replacement-template parsing) and were reverted; the working version round-trips
  `json.dumps(…, ensure_ascii=False, indent=2)` byte-for-byte against the original, which is what keeps
  the diff to 13 lines instead of a whole-file reformat. Check that round-trip BEFORE writing. Also: an
  `include('word')` test on rendered text proves nothing about what a student sees, because KaTeX keeps
  a clipped MathML copy of the LaTeX source in the DOM — strip `.katex-mathml` first (this is exactly
  the trap that produced the misleading `hasApprox: true` on the first pass).

---

## 2026-09-25 (session 14b) — “the two new defects” were ONE renderer gap leaking a literal "$" to students
Git HEAD: `2e4e08e` (develop, tree clean; this entry is the docs commit on top)
Done: **the two queued study-page overflows, root-caused — the symptom was bigger than the overflow.**
  `StudyNoteBody` recognised a display block only when the line **started** with `$$`; any `$$…$$`
  elsewhere fell through to the inline splitter, which splits on SINGLE `$` delimiters, so the doubled
  pair became literal text and the math rendered inline. Measured on the DEPLOYED site: **64 note lines
  across 14 topics showed students a visible `$ … $` wrapper** (screenshot-proven: `$moment = force ×
  perpendicular distance from pivot$`), and two of those pages scrolled the whole document
  (`phys-simple-machines-1` 1540px, `math-yr7-data` 510px). CONTENT_STYLE.md:69 had always said
  “`$$…$$` for display”, so the authors followed the spec and the RENDERER disagreed. Fix is the new
  `renderLineContent` (one helper, all five content branches): a mid-line `$$…$$` renders through
  MathExpression's display mode (`block my-3 overflow-x-auto`), so a wide formula scrolls inside the
  note instead of scrolling the page. It stays a CSS-block `<span>` — a real block inside a
  `<p>`/`<li>` makes the browser close the paragraph during HTML parsing and desyncs hydration.
  **Content fixes the new checks found:** `math-yr7-data`'s 30-number raw-data list sat in ONE inline
  math span (inline math cannot wrap) → split into three; `math-yr8-congruence-similarity` rendered a
  literal `\n` as text; **15 orphaned-punctuation sites** (the UX review's P1 blocker) — 8 periods moved
  inside the closing delimiter (corpus precedent `\approx 4.27 \text{ m}.$$`), 5 comma-led clauses
  reworded onto their own line, 2 redundant colons dropped; and `phys-simple-machines-1`'s
  `questions[0].choiceB` + matching flashcard definition were **5px too wide at 320px** → shortened.
  **`multi_display_math` is DELETED** — its premise (“two `$$` blocks on one line render as a KaTeX
  ParseError”) is now false: its own last test case, the matrices worked example, is one of the lines
  this fixes. That is the documented completion path for a shadow rule (as with `escaped_dollar`), and
  **no replacement delimiter-counting rule was added** — line-based re-derivation of the renderer is
  what produced all three. PROD: the breadcrumb fix was promoted (`main` → `90c5d84`) and verified live.
Verified: **audit:overflow — 735 pages × 245 topics (all study/quiz/flashcards) PASS at 375px AND
  320px** (both widths failed before: the physics page at 1540px, `math-yr7-data` at 510px); a browser
  sweep of **all 245 study pages: 0 with a visible `$`, 0 with an orphaned punctuation leaf**; the
  flashcards deck of the touched topic flipped 12/12 at 320px → max scrollWidth 320; **1591/1591**
  unit tests (+7 new `study-note-body.test.tsx` cases covering mid-line blocks, the bullet case, two
  blocks on one line, indented forms, the currency escape and an unterminated `$$`); tsc clean; lint
  35w/0e; audit:content **0/0**; validate:content; check:registry; `build:static` green (leak gate
  HARD + TIGHTENED); e2e on the export (study / full-topic-journey / mobile-navigation / app, Desktop
  Chrome, `--workers=1`) **30 passed / 3 skipped / 0 failed**; UX pass on 14 card screenshots (mobile
  light+dark, matrices also desktop) by a fresh-context subagent → **SHIP, no P0/P1 after the
  punctuation fix**. PROD post-promotion: `/version.json` = `90c5d84`, redirects 301, cache split
  intact, `verify:seo:live --all` PASSED, and the fixed page measured **live at 320px and 375px**
  (`scrollWidth == clientWidth` on quiz/flashcards/study).
Next: **(1) `math-dp-ai-vectors` has 62 missing backslashes in its note bodies** (`\overrightarrow`
  ×31, `\sqrt` ×19, `\mathbf` ×9, `\hat` ×2, `\operatorname` ×1, across notes 0/1/2/4/5 — flashcards
  and questions are clean), so students see the literal words `sqrt`, `mathbfi`, `overrightarrowAB`;
  the reviewer found it in a screenshot and it is MORE severe than what this session fixed — it needs a
  mechanical repair plus a render check, and was deliberately NOT touched here. **(2) The reviewer's
  remaining P2s:** a too-wide embedded formula is clipped with no scroll affordance at 375px
  (`phys-simple-machines-1`, `math-pythagoras-myp` — where the worked example's ANSWER is off-screen —
  and `math-dp-ai-matrices`; a right-edge fade or an `aligned` line break are the options), and the
  table-cell seam (cells still call `renderInlineMath`, so a future `$$…$$` in a cell would re-create
  the bug — no instance today). Waived: bulleted formulas sit flush at container width. **(3) C's
  residue — 35 unwired topics** (math 23 / chem 8 / phys 4). **(4) the support bot** S1 → S2 → S3 →
  S5 → S6. **(5) the rest of §2.E.** **(6) the legal chain** → then delete `BILLING_DISABLED_ENVS`.
Notes: **read the auditor's limits before trusting a PASS.** `audit:overflow` (a) does not render a quiz
  EXPLANATION — that is where most long inline-math spans live (272 spans are ≥60 chars, dominated by
  `questions[].explanation`), and only the opt-in `topic-journeys` (`RUN_TOPIC_SWEEP=1`) answers a
  question at all; (b) samples **one randomly-drawn question per quiz page**, so a marginally-too-wide
  question can flip PASS/FAIL between runs — exactly how the 320px `phys-simple-machines-1` failure
  appeared, and why a single 320px failure is worth re-running before calling it a flake or a
  regression; (c) must run against the BUILT EXPORT, since dev-mode rendering misreported a display-math
  width as ~4119px. **Span length is not a width proxy** (of 272 spans ≥60 chars, exactly one page
  overflowed) — do not add a length-based static rule; the render-time tests plus the audit are the
  guards. Two long-standing docs inconsistencies surfaced and were left alone: CONTENT_STYLE.md:145
  says currency is plain text (`£28`) while the corpus and AGENTS.md use `£$78$`, and
  `docs/typesafe-ai-reviewed.md` still cites the now-deleted rule as load-bearing (it is a dated review).

---

## 2026-09-25 (session 14) — develop promoted to PROD (15 commits); the phone-width breadcrumb overflow found, fixed and gated
Git HEAD: `5f19127` (develop, tree clean; this entry is the docs commit on top)
Done: **two items, sequentially, as asked.**
  **(1) PROD promoted** — `main` fast-forwarded `1c4c4cb → 06789a2` (15 commits, content-only;
  `BILLING_DISABLED_ENVS = "prod"` untouched), so session 13's whole batch is live: 52 generators /
  210 of 245 templated, the premium-collision rewording, the shared quiz walker, the IGCSE-hub link
  fix. Note session 13's `Next: (0) push develop` was already stale when read — develop WAS pushed
  (`06789a2`) and DEV was serving it.
  **(2) The recorded breadcrumb defect was real but MIS-DIAGNOSED — so it was fixed at the root.**
  The log blamed "the last crumb"; measured, the last crumb already truncated. The culprit is the
  quiz/flashcards `study` crumb, which passes the **WHOLE topic title to a `Link` styled `shrink-0`
  with a bare text-node label** — a flex item that can neither shrink nor wrap. Measured **878px
  document inside a 320px viewport** (iPhone SE) on `math-yr8-statistics-averages` (124 chars, the
  corpus max); 29 of 245 titles are at risk. Fixed in the shared component (`min-w-0`; label wrapped
  in the `truncate max-w-[45vw] md:max-w-xs` the sibling branch already used), not at the two call
  sites. **Guarded:** `tests/e2e/mobile-navigation.spec.ts` derives the LONGEST title FROM THE CORPUS
  (a longer title added later is what gets tested) and asserts `scrollWidth <= clientWidth` on
  study/quiz/flashcards — proven **failing pre-fix (878 > 321) and passing post-fix**; iPhone SE 3/3,
  iPad Pro 2 + 1 skip, Desktop Chrome skips (not mobile).
  **(2b) New auditor + capture script:** `npm run audit:overflow` (`scripts/audit-overflow.mjs`; exit 1
  on any overflow, attributing each to breadcrumb/katex/other) and `scripts/capture-breadcrumb-ux.mjs`
  (20 review screenshots, gitignored). Both derive their worst case from the corpus. The audit runs
  against the BUILT EXPORT deliberately — a dev-server run is the only place a display-math width
  comes out wrong. Measured **735 pages / 245 topics at 375px AND 320px: 0 breadcrumb overflows.**
  **(2c) Two NEW, unrelated defects found and measured** (both `study` pages, both confirmed on the
  built export at BOTH widths, so not dev artefacts; NOT fixed — each needs its own increment and UX
  pass): `math-yr7-data` puts a 30-number raw-data list inside ONE inline math span (`$3, 5, 2, …$`)
  → a 510px unbreakable run; `phys-simple-machines-1` has `$\text{moment} = \text{force} \times
  \text{perpendicular distance from pivot}$` as INLINE math → a **1540px** `.katex` span in a 375px
  viewport (page 1577px). Class: **inline math has no break opportunity, so any inline span wider
  than its container overflows the page.**
Verified: **prod, post-deploy:** apex `/version.json` = `06789a2`; http→https and www→apex 301; no
  `x-robots-tag`; `/api/auth/me` 401; progress/analytics/contact/leaderboard `_health` all 200;
  feedback `{"configured":true}`; **cache split at the edge** — public mixed-review 200
  `public,max-age=300,s-maxage=3600` vs premium set-2 401 `private,no-store` (the first probe used a
  seed-less URL and 404'd: the real path is `/api/content/public/mixed-review/<seed>`); off-sale
  confirmed from the LIVE lambda (`BILLING_DISABLED_ENVS=prod`, checkout POST 401);
  **`verify:seo:live --all` PASSED** (352 sitemap URLs, 352 indexable with unique titles + apex
  canonicals, 40 quiz/flashcard URLs noindex→/study, 12/12 pages byte-identical to the local build).
  **Local:** 1589/1589 unit (129 files), tsc clean, lint 35 warnings / 0 errors (baseline),
  validate:content ✓, audit:content **0/0** ✓, check:registry ✓, `build:static` green (leak gate
  HARD), audit:overflow as above, and static e2e Desktop Chrome **`--workers=1`: 384 passed / 1 failed
  / 4 skipped** — the single failure is `browserContext.newPage: Test timeout of 30000ms exceeded`
  while SETTING UP the page (harness, after 25 min of continuous running) and passes **13/13 in
  isolation**. UX pass: 20-shot sheet reviewed by a fresh-context subagent → **SHIP, no P0/P1**.
  **DEV:** landed `ad4c01d` with `verify:seo:live --env=dev` PASSED; the fixed page then measured
  **LIVE at dev.octavlearning.com at 320px AND 375px** (scrollWidth == clientWidth on
  quiz/flashcards/study, where the same URL had been an 878px document).
Next: **(1) fix the two inline-math study-page overflows** (author them as display math / split the
  span, or give the note-body math a wrap-or-scroll container); consider a STATIC audit rule for
  inline math spans over ~60 chars, which would catch this class without a browser. **(2) C's residue
  — 35 unwired topics** (math 23 / chem 8 / phys 4): ~9 generators cover ~12, the other ~23 are
  genuinely non-parameterizable → authored variant groups. **(3) the support bot** S1 → S2 → S3 → S5 →
  S6 (§9 decided, nothing blocks). **(4) the rest of §2.E** (footer `/pricing` when billing reopens,
  the 15 `ladder/2` orphans, then orphan detection into `verify:sitemaps`). **(5) the legal chain**
  (Art 27, provider DPA, counsel) → then delete `BILLING_DISABLED_ENVS` to re-open prod sales.
Notes: **the e2e hazard is a WINDOW, not a concurrency setting — corrected in AGENTS.md:** the
  per-email OTP budget is 3 per **10 minutes** (`RATE_WINDOW_MS = 10 * 60_000`, the same fixed window
  in the dummy AND DynamoDB storages), so omitting `--workers=1` bunches sign-ins into one window and
  reproduces the documented failures on a **single** project (measured: 8 failed / 242 did not run,
  every one passing in isolation). **Never pipe a Playwright run through `tail`** — that made a run
  with 8 failures report **exit 0** and threw away the failure detail, which is why the first
  diagnosis had to be redone from scratch. `illustrations.spec.ts` generates 245 serial tests (every
  topic has an illustration), so ONE failure reports the rest of the chain as "did not run" — read
  that count as its own signal, never as a pass. **Waived, both pre-existing** (UX pass): the fixed
  top-right pill clips the flashcards crumb's ellipsis and the quiz `Hard (3)` chip; and the quiz
  question screen has no `h1` — which is exactly why the crumb must stay readable. The reviewer's
  "nothing pins the overflow" finding is stale: the guard landed after its screenshots were taken.

---

## 2026-09-24 (session 13) — four items advanced: C resumed, §2.E measured, legal pack, support-bot scope fixed
Git HEAD: `38d9791` (develop, tree clean; this entry is the docs commit on top)
Done: **four of the five queued items, in the order agreed (2 → 3 → 1 → 5).**
  **(2) C's residue — 12 generators in three batches, 15 maths topics** → **52 generators / 207 of
  245 templated** (227 placements), unwired 38 (maths 26, chemistry 8, physics 4).
  *Batch 1 (4 generators, 6 topics):*
  `math-straight-line` (two-point gradient, y-/x-intercept, equation from m and c, parallel
  through a point, perpendicular gradient, horizontal line, missing coordinate, point-on-line,
  linear cost model) → `math-linear-myp` + `math-yr8-straight-line-graphs`; `math-binomial`
  (nCr, term count, coefficient of (x+c)^n / (1+kx)^n / (2x+1)^n, Pascal row, constant term, sum
  of coefficients) → both DP binomial topics; `math-decimal-arithmetic` → `math-yr7-decimals`;
  `math-integer-operations` → `math-yr7-calculations` — the backlog's single "decimal arithmetic"
  row was **two different skills** once the hosts were read (decimals vs whole-number column
  arithmetic + BIDMAS). *Batch 2 (5 generators, 5 topics):* `math-number-bases` (binary ↔ base 10,
  the doubling place values, max-with-n-bits, a hex digit's value and the four bits behind it) →
  `math-yr7-number-bases`; `math-factors-multiples` (prime factorisation, the complete factor
  list, HCF/LCM, first multiple above a bound, smallest prime factor, square root) →
  `math-yr7-factors-multiples`; `math-directed-numbers` (the four signed operations, BIDMAS with a
  negative multiplier, a temperature rise, a dive) → `math-yr7-negative-numbers`; `math-ratio`
  (simplify, share, unitary, direct and inverse proportion, map scale, missing part, difference) →
  `math-ratio-myp`; `math-measures` (mass, length, area, volume, time, the two syllabus
  approximations) → `math-yr7-measures-conversions`. *Batch 3 (3 generators, 4 topics):*
  `math-circle-theorems` (angle at the centre/circumference, minor arc, same segment, cyclic
  quadrilateral, semicircle, tangent-radius, alternate segment, equal tangents, and the isosceles
  triangle two tangents make) → `math-igcse-circle-theorems`; `math-trig-rules` (sine rule for a
  side and an angle, cosine rule for a side and an angle, area) → `math-igcse-trig-advanced` +
  `math-dp-ai-trig`; `math-trig-identities` (degrees ↔ radians, exact values at 30/45/60, a ratio
  with its quadrant sign, sin 2θ, sector arc/area, the four identity simplifications) →
  `math-dp-aa-trig-identities-equations` + `math-dp-ai-trig`. Docs corrected to the measured
  counts, including the **off-by-one** the "41 generators" figure carried (the registry held 40).
  **(3) §2.E MEASURED and its defect fixed.** New `npm run audit:links`
  (`scripts/audit-internal-links.ts`) reads the rendered `out/` HTML — a `.tsx` grep misses every
  card built from the registry — and reports click depth from `/`, orphans, the least-linked hubs
  and anchor variety. Result: **/igcse and /igcse/math (16 topics, live in PROD since 2026-09-07)
  were indexable, in the sitemap, and linked from NOTHING** — `Hero.tsx` rendered
  `' · IGCSE · '` as plain text under a comment that said the tier had no content yet, 17 days
  stale. Fixed (now a `Link`) + a new `tests/e2e/seo.spec.ts` case asserting **all three** tier
  hubs are linked from the homepage (the link, not the 200). Depth is otherwise healthy: 303 of
  352 indexable pages at 2 clicks, **0 deeper than 3**; orphans 18 → 16. The systemic finding is
  written up in §2.E: **`verify:sitemaps` proves a submitted URL is live, indexable and uniquely
  titled — it cannot see that nothing links to it.**
  **(3b) A RED CI FOUND AND FIXED — the batch-1 push failed every e2e project and skipped
  deploy-dev.** `tests/e2e/app.spec.ts` walked `math-yr7-calculations` with a hard-coded
  `const totalQuestions = 15`; wiring `math-integer-operations` into that topic took its session
  from 15 to 16, so the walk stopped one question short and never reached the results screen —
  **all three device projects, deterministically, with every content gate green.** This is the
  churn class AGENTS.md warns about (`analytics.spec.ts`'s 15-question loop was the first
  instance, fixed 2026-09-22) and it hit again because the fix was made in one file at a time.
  Now **one** helper: `tests/e2e/quiz-session.ts`'s `completeQuiz(page)` walks to the results
  screen and never counts, and all three callers (`app`, `analytics`, `progress-sync` — the last
  two each had a private copy) use it. Two races the helper encodes, each of which cost a debug
  cycle: **an answered question's disabled buttons stay in the DOM for a frame**, so sampling
  `.first()` reads the OLD button and silently skips the click (the question is then never
  answered and the run hangs on a Next button that never appears) — wait for an ENABLED choice
  instead; and Next must be clicked through `evaluate` because the fixed bottom nav covers it on
  the phone projects.
  **(3c) A SECOND RED DEPLOY, and the gate that caught it was the leak boundary.**
  `deploy-dev` failed at **Build static export** while `build-and-test` AND all three e2e projects
  were green — because `npm run audit:leaks` runs only INSIDE `build:static`, i.e. only in the
  deploy jobs (deliberately: it needs the built artefacts). Its HARD tier found premium-paper text
  in a shipped chunk: `math-circle-theorems`'s explanation used the textbook sentence *"The angle
  at the circumference is half the angle at the centre standing on the same arc"* and **premium
  set 3's model answer for its circle-theorems question uses that exact sentence** — a coincidental
  shared fact, which the gate is right not to distinguish. **The free side moved, not the gate:**
  both that sentence and a second, pre-existing collision (`math-standard-form`'s "…giving your
  answer in standard form", which the gate had not yet reported) are reworded. **The technique is
  worth keeping:** importing the audit's own primitives (`WINDOW`, `collectWindows`,
  `findPresentWindows`) and sweeping every wired generator's output — params read from the topic
  JSONs so the check cannot drift — turns a 3-minute export-per-attempt into a ~1-minute check, and
  it is STRICTER than the gate because it explores every seed the "New Question Set" reseed can
  reach. Measured after the fix: **0 premium-only windows across all 54 wired generators at 1200
  seeds each**, and `build:static` green (`✓ HARD — no premium-paper content under out/`).
  **Lesson recorded for the next content batch: run `npm run build:static` locally before pushing,
  because it is the only local equivalent of that deploy step.**
  **(1) Legal pack** `docs/legal-outreach-pack.md`: who owns which item, the Art 27 candidate
  questions (EU and UK are separate regimes; the representative must not become a second
  controller), the provider DPA/SCC questions **with the §8/§9 sentence each answer changes**, the
  DPIA's factual half mapped to the code, and the re-open-the-shop checklist ending at the Stripe
  Dashboard (live tax code + the 7 live webhook events). Quotes section numbers, never clause
  text — the two notice drafts stay the single source of truth.
  **(5) Support bot §9 DECIDED** (all nine, in `docs/support-bot-plan.md`): email-only v1
  (**S4 webhook cut**), rule-based triage, CloudWatch deferred to v1.1, 5-min polling, 90-day
  alert TTL, `/admin/dynamodb` acknowledgement, no mute rules, no escalation, "Open Alerts" added
  to the daily report. v1 is now S1 → S2 → S3 → S5 → S6 with **no new external target to verify**.
Verified: validate:content (incl. its 20-seed template sweep) ✓, audit:content **0/0** ✓,
  check:registry ✓, tsc clean, lint 29 warnings / 0 errors (baseline), **1581/1581** unit tests
  (+28, each recomputing the answer independently), **13/13** `tests/e2e/seo.spec.ts`
  (`--project='Desktop Chrome' --workers=1`), `build:static` green (352/352 sitemap URLs live +
  indexable, titles unique, 580 noindex excluded; leak gate **HARD**), `audit:links` re-run after
  the fix, 400-seed per-generator sweep, and a 375 px browser spot-check on the four wired topics
  (batch 3: `1/22` on the two-template DP topic and `1/16` on the three others, **0
  `.katex-error`**). **e2e, CI-equivalent (`CI=1 npx playwright test --project='Desktop Chrome'`,
  i.e. `workers: 1` + `retries: 2`): 379 passed / 9 skipped / 0 failed (7.0 min)** — two tests
  passed only on retry (the flaky markers); their names are not recorded because the report's
  data blob is not readable from the HTML shell and this run was tail-piped, so a future session
  that cares should re-run with `--reporter=line --retries=1` to capture them. A targeted
  `--retries=0` run of the five quiz-touching specs (app/analytics/progress-sync/quiz-difficulty/
  diagnostics) was 38/38 on the first attempt. UX pass: 32-shot hub sheet
  (`/` added — it now carries a reviewed change) reviewed by a **fresh-context subagent** against
  `docs/UX_GUIDELINES.md` → **SHIP, no P0/P1** (zero visual delta: the glyphs and inherited
  styles are identical, so the row's geometry cannot have moved; AA contrast in both themes;
  pre-existing inline-link touch targets unchanged).
Next: **(0) push `develop`** — batch 4a (matrices, similar shapes, linear inequalities) and the
  leak rewording are committed locally and NOT pushed: the background push helper cannot push at all (`Please make sure you have the correct
  access rights` — a `bg_run` shell has no SSH agent; push in the FOREGROUND), and DEV is still
  serving `2e29104` because the run at `47419aa` was the one that failed on e2e.
  **(1) continue C's residue — 35 topics.** ~9 more generators cover ~12 of them: surds (1),
  quadratic graphs (1), the four chemistry tables (4) and three physics formulas (3). The other ~23
  (constructions, nets, bearings, the DP specials) are not parameterizable → authored variant
  groups. **(1b) NEW defect found, measured, not fixed — the topic breadcrumb overflows 375 px
  for long titles.** `math-igcse-trig-advanced` renders its breadcrumb crumb at **405 px inside a
  375 px viewport** (horizontal scroll on the quiz page) because the last crumb prints the whole
  topic title; **29 of 245 topics have a title over 38 characters, 15 over 44**, and the worst is
  `math-yr8-statistics-averages` at **124 characters**. Pre-existing chrome, unrelated to the
  templates (the title is in the JSON, untouched) — it needs a `Breadcrumbs.tsx` fix plus the
  standing UX pass, so it is its own increment. **(2) build the support bot** (S1 → S2 → S3 → S5 →
  S6; §9 is decided, nothing blocks it). **(3) the rest of §2.E**: add a footer `/pricing` link
  **when** `BILLING_DISABLED_ENVS` goes (today the page only says "coming soon"), decide the
  15 `ladder/2` orphans (recommended: link from the ladder hub as a locked/next-step row — level 2
  is free by contract, so `noindex` would contradict it), and only then make orphan detection part
  of `verify:sitemaps`. **(4) the legal chain** (Art 27, provider DPA, counsel) per the pack.
Notes: **a green local test run is not the deploy gate — and the failure was invisible until
  reproduced.** The e2e job failed on all three projects while `build-and-test`, Semgrep, OSV,
  illustrations, `validate:content` and 1581 unit tests were green, and GitHub exposes only
  "Process completed with exit code 1" to an unauthenticated caller (no test names, no logs), so
  the reproduction — `CI=1 npx playwright test --project='Desktop Chrome'`, which is the only way
  to get CI's `workers: 1` + `retries: 2` — was the only route to the cause. It was NOT the OTP
  budget hazard that AGENTS.md describes (that was my first hypothesis and it was wrong): the
  suite showed exactly one failing test. **The batch-3 sweeps caught three LaTeX-delimiter defects at once, all invisible to
  validate:content**: an answer's own `$…$` interpolated inside another math span (three sites,
  fixed with the delimiter-stripping helper `math-factors-multiples` already used), an extra
  delimiter after an already-formatted angle in the alternate-segment stem, and a superscript
  printed outside its span in the minor-arc explanation. **A structural decision recorded:** the
  generator does NOT do "solve a trig equation over an interval" — its answer is a set, and a set
  that is one solution short is not a defect a distractor pool can make safe; those stay authored.
  The same reasoning dropped the "estimate (1+d)^n" mode from `math-binomial` (a truncated
  expansion can round to the true value at 4 d.p.). **Also: the batch-2 sweeps caught a house-style
  inconsistency the gates cannot see** — the ratio
  generator's numeric answers were the only ones in the corpus NOT wrapped as math spans (the
  convention is `£$78$`, which the host questions themselves use); found by the generator unit
  test's exact-string comparison, fixed before merge. **Two waiver decisions recorded, not fixed** — (a) the three inline hero links are ~16–20 px
  tall, under both our own 44 px floor and WCAG 2.2 SC 2.5.8's 24 px; waived because it is
  *unchanged by this commit* (KS3/IB DP were already this size), the SC's spacing exception
  applies (adjacent centres ≈46 px apart), and padding would desync a 14 px eyebrow from the
  `mb-3` h1 rhythm — the same bare inline-link pattern is the codebase norm (breadcrumbs, footer
  legal links). (b) The `Hero.tsx` comment's guard claim was narrowed to tier×subject routes: the
  tier **hub** (`/ks3`, `/igcse`, `/ibdp`) is an unconditional route, so an emptied tier would
  serve a live-but-empty hub, not a 404. **Two defect classes the 400-seed sweeps caught before
  merge**, both invisible to validate:content: `uniqueDistractors` **throws** when a form-answer
  mode's fixed candidate list runs out (every string mode now carries a generated `linePool`), and
  a place-value distractor computed as `place / 10` printed a **decimal** in an integer question
  (`$0.7$` for the digit 7). Also: `scripts/capture-hub-ux.mjs` waited on a breadcrumb nav that
  the homepage does not have — adding `/` to it hung the run for 900 s; the wait is now
  page-aware.

---

---

## 2026-09-23 (session 12c) — develop → main PROMOTED (44 commits); PROD verified live
Git HEAD: `1c4c4cb` (main, pushed; develop == main, tree clean)
Done: promoted `develop` → `main` — a **fast-forward** (`develop..main` was empty, so no merge
  commit and no conflict). Prod moves `354858c` → `1c4c4cb`: DP Math AA, the five bare-subject
  illustration batches, 41 generators / 192 templated topics, and the Phase-2 content work.
  `BILLING_DISABLED_ENVS = "prod"` is untouched, so this is a **content-only** promotion.
Verified (post-deploy, against https://octavlearning.com): `/version.json` = `1c4c4cb`
  (built 16:02:10Z); **www → apex 301** and **http → https 301**; PROD sends no `x-robots-tag`
  (unlike DEV); `/api/auth/me` 401, `/api/feedback` configured, progress/analytics/contact
  `_health` 200, leaderboard teaser 200. **Leak boundary at the prod edge:** public
  `mixed-review` 200 `public, max-age=300, s-maxage=3600`, premium `set-2` 401 `login_required`
  `private, no-store`. **Still off sale — verified on the deployed Lambda, not just in the repo:**
  `aws lambda get-function-configuration iblearn-subscriptions` reports
  `BILLING_DISABLED_ENVS = prod` (with `STRIPE_MODE = test`, `SUBSCRIPTIONS_STORAGE = dynamodb`
  as AGENTS.md describes); `POST /api/subscriptions/checkout` answers 401 `login_required`.
  Templated quizzes live on prod: `1/16` and `1/21`, 0 `.katex-error`.
  `verify:seo:live --all` **PASSED**: 352 sitemap URLs, 352 indexable pages with unique titles and
  canonicals at the apex, 40 quiz/flashcard URLs noindex+canonical→/study, 12/12 pages
  byte-identical to the local build.
Next: **(1) C's residue — 53 topics** (~23 reachable by ~13 more generators, ~30 needing authored
  variant groups). (2) the legal chain (EU/UK Art 27 representative, the AI-marking provider's
  DPA/SCCs, counsel) → then delete the `BILLING_DISABLED_ENVS` line to re-open prod.
Notes: **prod and dev are now the same commit, so a further docs-only change would need its own
  promotion** — this entry rides on `develop` and ships with the next one. `gh` is still absent
  here and the GitHub REST API rate-limits unauthenticated polling fast; `/version.json` on the
  origin is the reliable deploy signal (the deploy job asserts it matches the commit), and the
  `aws lambda get-function-configuration` read is the way to confirm a LIVE env var rather than
  trusting the repo.

---

## 2026-09-23 (session 12b) — develop pushed; DEV deploy GREEN and verified at the edge
Git HEAD: `ecf0522` (develop, pushed; tree clean)
Done: pushed `develop` → CI run **35878038754** completed **success** (build-and-test, Semgrep,
  osv-scan, e2e on iPad Pro / iPhone SE / Desktop Chrome, illustrations, **deploy-dev**;
  deploy-prod skipped as expected). `https://dev.octavlearning.com/version.json` = `ecf0522`
  (built 15:13:30Z).
Verified (post-deploy, against the live origin): `/version.json` matches the commit; `/api/auth/me`
  401, `/api/feedback` `{"configured":true}`, `/api/progress/_health` / `/api/analytics/_health` /
  `/api/contact/_health` 200, leaderboard teaser 200. **Leak boundary at the edge:**
  `/api/content/public/mixed-review/<seed>` 200 with `cache-control: public, max-age=300,
  s-maxage=3600`, and `/api/content/premium/papers/math-igcse/set-2` (and set-1) 401
  `login_required` with `private, no-store` — the split `tests/unit/content-iam.test.ts` pins.
  **The new templates are live and in-session**: `1/16` on the five 15-question hosts, `1/21` on
  `math-dp-ai-integration` (0 `.katex-error`), i.e. authored set + one generated instance.
  `verify:seo:live --all --env=dev` PASSED: 352 sitemap URLs, DEV edge noindex header present,
  352 indexable pages with unique titles and canonicals pinned to the apex, 40 quiz/flashcard
  URLs noindex+canonical→/study, 12/12 sampled pages byte-identical to the local build.
Next: **(1) promote develop → main** (prod is 41 commits behind; `BILLING_DISABLED_ENVS="prod"`
  is the only thing keeping it off sale). (2) C's residue: 53 topics. (3) legal chain.
Notes: **the difficulty-filter chip reads `All (15)` on a templated topic — that is correct, not a
  missing instance.** `QuizPageClient` counts authored questions for the chips by design, while the
  session pool is `[...questions, ...materializeTemplates(...)]`; a template also flips the topic to
  grouped sampling, and `sampleVariantGroups` keys a template instance by its own `tpl:` id, so it
  is always one of the session's questions. The chip is therefore not the way to confirm a template
  landed — the `n/N` counter is (or walking the session). Also note `gh` is not installed here; the
  run was watched through the public GitHub REST API (`/actions/runs/<id>/jobs`).

---

## 2026-09-23 (session 12) — C: five more generators, 192/245 templated (41 generators)
Git HEAD: `21f151b` (develop, tree clean) — `f5d3b57` generators+tests, `21f151b` wiring+docs
Done: the first batch of §2.C's verified shortlist. **`math-angle-facts`** (straight line, at a
  point, vertically opposite, **the three parallel-line pairs**, triangle/quadrilateral sums,
  isosceles apex, and the four regular-polygon rules), **`math-probability`** (single event,
  complement, OR, independent AND, with/without replacement, expected count),
  **`math-pythagoras-trig`** (hypotenuse, leg, distance between points — scaled Pythagorean
  triples — the exact 30/45/60 ratios, a side in a 30-60-90 triangle, the angle from a ratio),
  **`math-calculus`** (differentiate, gradient at a point, integrate, definite integral on [0,u],
  stationary point) and **`math-vectors`** (add/subtract/scale, 2-D + 3-D magnitude, dot, midpoint,
  unit vector, perp-k). Wired into **17 topics** → **192 of 245 templated** (211 placements),
  **41 generators, all wired**; unwired is now **53** (maths 41, chemistry 8, physics 4).
Verified: validate:content (its 20-seed template sweep included), audit:content **0/0**,
  check:registry, tsc clean, lint 29/0 (baseline), **1553/1553** unit tests (14 new: a sweep per
  generator whose expected answer is recomputed independently — finite differences for
  differentiate/integrate, a²+b²=c² for the sides, a·b=0 for perp-k); `build:static` exit 0
  (352 sitemap URLs all live + indexable, titles unique, 580 noindex excluded; leak gate HARD
  green) and the topic sweep **245/245 in 5.1 min** on the static pattern. Browser spot-check on
  the export: 0 `.katex-error` and 0 horizontal overflow at 375 px.
Next: **(1) promote develop → main** — still #1, prod is 41 commits behind and `BILLING_DISABLED_ENVS`
  is untouched. (2) C's residue, now **53 topics**: ~23 reachable by ~13 more generators (circle
  theorems, trig beyond 30/60, straight-line graphs, binomial, matrices, surds, number bases,
  ratio, factors/multiples, conversions, directed numbers, decimals, similar shapes, quadratic
  graphs + inequalities as extensions, the four chemistry tables, three physics formulas) and
  ~30 that are not parameterizable. (3) the legal chain → re-open prod.
Notes: **five defects the sweeps caught before merge, all invisible to a per-segment KaTeX check.**
  (a) Four explanations put their arithmetic OUTSIDE the `$...$` they meant to be in (an unmatched
  trailing `$`); the unit-test invariant sees that one, and the same class is why a `$...$` string
  must never be interpolated inside another span. (b) A column vector already carries `$...$`, so
  embedding it in `$\mathbf{a} = ...$` printed `$$\begin{pmatrix}...$$` and pushed the matrix out
  of math mode — fixed with a delimiter-free `colLatex` for embedded use. (c) `math-probability`
  offered `4/3` as a probability; candidates above 1 are now filtered. (d) The coordinate-distance
  mode answered in cm. (e) The midpoint mode could draw a symmetric pair whose midpoint is the
  origin, where the "forgot to halve" distractor IS the answer — excluded at the DRAW (root cause),
  not padded. Two content decisions worth keeping: the parallel-line modes exist only because the
  host questions were READ (7 of `math-yr8-angles-parallel-polygons`'s 15 are corresponding/
  alternate/co-interior and the first draft had none), and `math-calculus` prints
  `(n+1)k x^n + 2b x + c` so both the integral and the definite integral land on integers.

---

## 2026-09-22 (session 11) — C's named remainder CLOSED: quadratics + all 114 deck subjects (174/245)
Git HEAD: `c96e69f` (develop, tree clean)
Done: **`math-quadratic`** (formula, discriminant, roots-count, completing the square, equation
  from roots; wired into igcse + both DP quadratics topics) and **`flashcard-match`** — a
  term/definition drill fed by the topic's OWN flashcards, so `TopicTemplate.source:
  "flashcards"` is injected as `params.cards` by BOTH `materializeTemplates` and
  `validate-content`'s `checkTemplates` (a corpus-wide validate:content is the guard that they
  agree). That covers **all 114 topics** in the six generator-less subjects (109 both directions;
  the 5 prose decks get definition→term, where the choices are the short terms).
  Measured: 36 generators, **175 of 245 topics templated** (194 placements) — `math-yr9-3d-geometry`
  was wired to the existing volume generator as well — unwired 70 = maths 58 + chemistry 8 +
  physics 4, each tabulated in §2.C with the host topics VERIFIED by reading their questions.
Verified: validate:content (193 templates × 20-seed sweep), audit:content **0/0**, check:registry,
  tsc clean, lint 29/0 (baseline), **1539/1539** unit tests; `build:static` exit 0 (352 sitemap URLs
  all live + indexable, titles unique, 580 noindex excluded; leak gate HARD green) and the topic
  sweep **245/245 in 5.1 min** on the static pattern — so the new drill renders on all 114 newly
  wired topics and the quadratic on the three it was built for.
Next: **(1) promote develop → main** — content-only, `BILLING_DISABLED_ENVS="prod"` unchanged.
  (2) If C's last 70 topics are wanted: **~20 more generators cover ~40 of them** — the verified
  shortlist is in §2.C (Pythagoras/SOH-CAH-TOA, angle facts, circle theorems, probability,
  straight-line graphs, calculus, vectors, binomial, matrices, surds, number bases, ratio,
  factors/multiples, conversions, directed numbers, decimal arithmetic, similar shapes, plus two
  modes on existing generators) — and **~30 are not parameterizable** (constructions, nets,
  describing transformations, bearings, correlation description, and the DP AI specials: Voronoi,
  graph theory, Poisson, hypothesis testing, distributions, complex numbers, kinematics) → they
  need authored variant groups. (3) the legal chain → re-open prod.
Notes: **the "104 topics" in §2.C was a wrong total — it is 114**, caught the moment the wiring
  script measured the decks instead of trusting the number. The same section's "71 topics left"
  table was first written from memory; re-reading every host's questions corrected it (circle
  theorems are not "angle facts"; surds, number bases, ratio and the like are all mechanizable),
  and one topic was closed outright because the existing volume generator already covered it. The validator also caught two real
  defects in the new drill before wiring: short vocabulary pairs made the explanation fall under
  the 20-character minimum (the bare "X — Y" form; now phrased), and the length cap had to apply
  to the side that becomes a CHOICE only, or the four prose decks could never drill at all.
  `flashcard-match` is a RECALL drill over the deck, not a skill generator: essay craft, source
  analysis and map skills in those subjects remain unmechanized, and the deck stays the single
  source of truth so a card edit edits the drill.

---

## 2026-09-22 (session 10) — C CLOSED: 12 new generators, 57/245 topics templated
Git HEAD: `0e40993` (develop, tree clean)
Done: built the 12 generators §2.C's gap table named and wired them — math-statistics,
  math-linear-sequence, math-substitution, math-shape-measure, math-standard-form,
  math-algebra-manipulation, math-frequency-density, math-volume-surface-area, phys-pressure,
  phys-density, phys-wave-speed, phys-thermal-energy → **33 generators, all wired, 57 of 245
  topics carry a template** (76 placements; was 21/31/45). Answers are CONSTRUCTED (a mean's
  last value makes the total divisible, a quadratic comes from its factors, a physics energy is
  the product its question asks for), and modes a param table cannot answer exactly are dropped
  from the draw rather than thrown, so no session seed can break a page. Skips recorded, not
  hidden: the three DP/IGCSE quadratic topics need a quadratic-solver generator (expand/factorise
  is the prerequisite skill, not theirs), and 104 topics are in subjects with no generator at all.
Verified: validate:content (34 templates × 20-seed sweep), audit:content **0/0**, check:registry,
  tsc clean, lint 29/0 (baseline), **1524/1524** unit tests (117 generator tests);
  `build:static` exit 0 (352 sitemap URLs all live+indexable, titles unique, 580 noindex excluded;
  leak gate HARD green) and the topic sweep **245/245 in 5.0 min** on the static pattern.
Next: **(1) promote develop → main** (prod is ~37 commits behind; `BILLING_DISABLED_ENVS="prod"`
  stays, so it is a content-only promotion). (2) C's residue if wanted: a quadratic-solver
  generator for the 3 DP/IGCSE quadratics topics; the 104 generator-less topics need
  variant-group authoring (~20–30 questions each). (3) the legal chain → re-open prod.
Notes: **the generator sweeps caught three shipping defects before they landed** — a
  standard-form answer printed one digit wrong (9.3 × 1.5 = 13.95 normalised to 2 d.p. showed
  1.4), phys-thermal-energy's last mode asked for latent heat but printed a mass, and three
  explanations interpolated one `$...$` span inside another. `expectInvariants` now also fails on
  an ODD number of `$` (per-segment KaTeX checks cannot see nesting) and `cleanNumbers` in
  generators/utils.ts drops distractors that would print as repeating decimals (33.333333 Nm).
  A new generator churns only `tests/unit/generators.test.ts`'s pinned id list — AGENTS.md records
  that and the two invariants.

---

## 2026-09-22 (session 9) — C closed as wiring (31/245); the remainder is generator coverage
Git HEAD: `1c2e0f2` (develop, tree clean)
Done: wired `math-algebra-1` ← `math-linear-equation` and `math-yr8-compound-measures` ← `phys-speed`
  (km/h) → **31 of 245 topics** carry a template, 45 placements, all 21 generators used. Fixed the
  distractor defect found while wiring: `math-linear-equation` offered its "added b" candidate even
  when it printed as a repeating decimal (`$x = 8.333333$`) — now only when clean (≤2 dp), golden
  `$x = 3.8$` kept, new unit test pins the rule. `analytics.spec.ts`'s hard-coded 15-question loop
  removed (a template adds a session question); `topic-journeys.spec.ts` now reports the failing
  locator and tolerates the dev hydration duplicate. Re-measured `docs/content-backlog-review.md`
  §1/§2.B/§2.C + the variations-plan status line.
Verified: validate:content, audit:content **0/0**, check:registry, tsc clean, lint 29/0 (baseline),
  **1485/1485** unit tests; e2e Desktop Chrome `--workers=1` analytics + quiz-difficulty **10 passed**;
  `build:static` exit 0 (937 pages; verify:sitemaps 352 URLs all live+indexable, titles unique, 580
  noindex excluded; leak gate HARD green, 12 chunks 1.2 MB, no topic content); topic sweep **245/245
  in 5.1 min** on the **static** pattern (`E2E_STATIC=1`, the authoritative run).
Next: **(1) generate-or-author — C's real remainder.** 8 missing generators cover ~29 topics;
  recommended order statistics → nth-term → substitution (13 topics from 3 generators, all pure
  numeric). (2) promote develop → main (prod is 30+ commits behind; `BILLING_DISABLED_ENVS="prod"`
  stays). (3) the legal chain (Art 27 representative, provider DPA, counsel) → delete that line to
  re-open prod. (4) IGCSE wave 3 and illustration density stay unqueued.
Notes: **"~214 topics of param tables" was wrong** — every remaining unwired topic was checked against
  all 21 generators by reading its question set; the blocker is generator *coverage*, and 104 of those
  topics are subjects with no generator at all. Deliberate skips (§2.C): `math-yr8-linear-equations`
  (its two-step group is tagged easy, the generator is fixed medium, and a template may not join a
  band-mismatched group) and both standard-form topics (`math-indices` has no mantissa mode, so every
  instance would be strictly easier than the topic's own questions).
  **The topic sweep is flaky in `next dev`** — the client-only flashcards deck transiently renders
  twice while hydrating, so `getByText('1/N')` throws a strict-mode violation (26 then 32 scattered
  topics, untouched ones included; a different set each run). The deck is absent from the export, so
  it is a dev artifact; the locators are `.first()` and the static pattern is the run to trust.

---

## 2026-09-21 (session 8) — #4 hygiene, DP Math AA SL core CLOSED, templates rollout advanced
Git HEAD: `3f0f1cb` (develop, pushed; tree clean)
Done: **#4 (the two cross-cutting items) closed.** Every `ci.yml` job now carries `timeout-minutes`
  (build-and-test 30 / e2e 40 / illustrations 30 / semgrep 20 / both deploys 60) — `osv-scanner` is the
  one exemption, because a reusable-workflow-call job rejects the key. `src/app/ibdp/page.tsx`'s
  "IGCSE has no tier hub" comment (false since 2026-09-07) corrected; `docs/content-backlog-review.md`
  records both cross-cutting items closed (the two IGCSE plan statuses had already been fixed by `cd332e7`).
Done (**A closed — DP Math AA SL core complete**, commit `5633e59`): **9 new topics** (functions,
  quadratics, trig identities/equations, vectors, descriptive statistics, probability, distributions,
  differentiation, integration) → **12 DP AA topics**, each 7 notes / 12 flashcards / 15 questions / 1
  figure. Plus **2 paper sets** for `math-dp-aa` (20 marks each, marks === markscheme.length). Nine new
  SVGs, generated from computed coordinates. The corpus is 245 topics / 31 papers / 620 markscheme points.
Done (**C advanced**, commit `3f0f1cb`): **23 → 31 of 245 topics wired to generators**, 8 topics, each
  where the skill genuinely matches — DP AA + both DP AI exponents topics ← indices; chem-changes-1 ←
  compound naming; chem-periodic-1 ← isotope RAM; phys-energy-1 ← kWh (joins the existing medium
  energy-store group); phys-radioactivity-1 ← half-life (physics isotopes, `remaining` mode only);
  phys-forces-action-1 ← kinetic energy. Deliberate skips recorded in the commit message.
Verified: validate:content, audit:content **0/0**, validate:illustrations, validate:illustration-layout,
  check:registry, **1484/1484** unit tests, tsc clean, lint 29/0 (baseline); `build:static` exits 0 with
  sitemaps **352 URLs all live + indexable** and the **leak gate HARD green** (6657/6800 premium windows);
  e2e Desktop Chrome `--workers=1`: app/diagnostics/exams/seo/papers **48 passed**, and the topic sweep
  **245/245 in 5.1 min**. NOT run locally: the three-project e2e matrix and `test:e2e:static` (CI's job).
Next: **(1) promote develop → main** — prod sits at `354858c` and is ~28 commits behind, so prod's DP
  Maths is still AI-only while dev advertises AA. (2) C rollout: 31 → the remaining ~214 topics (authoring
  param tables, no engineering). (3) Legal/monetisation stays the only real launch blocker (EU/UK Art 27
  representative, DPA with the PRC AI-marking provider, then E4 go-live per `STRIPE_INTEGRATION_TODO.md`
  §7). (4) Then IGCSE wave 3 (0610/0620/0625/0500) and illustration density.
Notes: **AA SL scope was verified, not assumed** — SL 5.6 *does* include the chain, product AND quotient
  rules (I had assumed product/quotient were HL), while volume of revolution is HL and is deliberately
  absent. Check the syllabus before writing a course.
  **All 153 new keys were re-derived by hand** (135 MC + 18 paper), and the correct option positions were
  rotated to 4/4/4/3 per topic — before rotation they clustered on option A (54/39/26/16 across the nine).
  The AI audit cannot do this: it fails arithmetic (measured 2026-09-19).
  **`cmd | tail` in a chained command hides both the exit code and the diagnostic detail** — my first
  verification chain reported "CHAIN OK" while two e2e specs were red. Use `set -o pipefail`, redirect to a
  log file, then tail the file. Second time this repo has paid for that trap.
  **Count churn is wider than the list in AGENTS.md**: this batch additionally broke
  `content-handler.test.ts` (`topicCount`), `validate-content.test.ts` (markscheme points + M/A/B tally),
  `papers.spec.ts` (29→31 set rows, 14→15 lock rows) and `exams.spec.ts:94` (same three counts) — and the
  topic sweep's 300s cap, which the corpus has now outgrown (233 topics took 4.6 min). AGENTS.md now
  carries the full site list.

## 2026-09-20 (session 7) — B closed (every topic illustrated), A opened (DP Math AA SL SL core)
Git HEAD: `43af9d0` (develop, pushed; tree clean)
Done: **B is complete — all 236 topics carry at least one illustration.** The last 40 zero-coverage topics:
  maths 24 (area model for expanding brackets, F/Z/U parallel lines, a prism, bounds number lines, the
  angle-at-centre theorem, elimination plus its graph, a fraction area model, a function machine, a
  frequency-density histogram, the multiplier bar, a 6x6 sample space, completing the square, a frequency
  table, half ab sin C, SOHCAHTOA, tip-to-tail vectors, binary place values, a cuboid and its net, three
  error intervals, quadratic anatomy, parabola features, four correlation types, standard-form adjustment,
  surd simplification), english 11 (line breaks and enjambment, root building, comic panels and gutters,
  scene vs summary, a tension curve, a stage plan with blocking, enter-late-leave-early, the five parts of
  a critical paragraph, the senses wheel with telling vs showing, formal letter layout, the wartime tone
  shift), chemistry 2, physics 2 and biology 1.
Done (A): **DP Math AA SL is open** — `courses.ts` gains `math-dp-aa`, `exams.ts` gives it the DP paper
  titles and targets, `order.json` gains the skeleton, and three core topics are authored to the standard
  (7 notes / 12 flashcards / 15 questions with difficulty and calculator tags): sequences and series,
  exponents and logarithms, the binomial theorem, each with an illustration.
Verified: generate:registry + check:registry, validate:content, audit:content **0/0**, validate:illustrations,
  **1484/1484** unit tests, tsc clean, and the app/diagnostics/exams e2e specs (28 passed, `--workers=1`).
  `npm run build:static` exits 0 (leak gate HARD green, sitemaps verify ok: 342 URLs). **Dev is live on
  `eb979a3`**: both new DP AA study pages 200, the new illustration 200, `/diagnostics` lists Analysis &
  Approaches.
Next: **nine more DP AA SL topics** — functions, quadratics, trig identities and equations, vectors,
  descriptive statistics, probability, the binomial and normal distributions, differentiation (including
  optimisation), integration (including areas). Then two practice paper sets for `math-dp-aa` (20 marks
  each, marks === markscheme.length), which moves the paper count 29 → 31 and the e2e free-response
  counts, so do them together. After that the queue is: content depth elsewhere (IGCSE 0610/0620/0625/0500
  wave 3), the templates grouping rollout (216 ungrouped topics), and the still-open legal/monetisation items.
Notes: **five defects found by rendering and looking, all invisible to both validators** — three DP AA
  figures rendered `$...$` as literal source (**InlineMath is a React component, not an SVG renderer: the
  maths house style uses plain unicode, e.g. `uₙ = u₁ + (n − 1)d`, and every one of the earlier 92 maths
  figures already did**), one Pascal panel overflowed into its captions, and one label sat on the widest
  row. Two XML escapes were needed too (`|r| < 1`, `&`), which is now the third time a raw `<` or `&` has
  broken a file — escape both in SVG text.
  **The hand-audit of my own answer keys caught four errors in eighteen questions** (two marked the wrong
  option, one key did not match its own choices, one question had no integer solution at all). The AI
  audit measured earlier in this work stream cannot catch these — it fails arithmetic — so new maths
  content needs the keys checked by hand, then rotated so the correct option is spread across all four
  positions instead of clustering on the first.
  **Ordering matters in `courses.ts`:** the IBDP hub builds its topic list by iterating `COURSES`, and
  `tests/unit/seo.test.ts` asserts that order equals the registry (`order.json`) order, so a new course
  must be inserted in the position its topics occupy in `order.json`.
  **Two deploy gates blocked this work, both invisible locally, both now diagnosable.** (1) The
  illustrations job failed on Linux for figures that pass on macOS — the annotations added earlier this
  session named them precisely. (2) **`npm run build:static` ends with `audit:leaks`, and two of my new
  maths captions tripped it**: "the angle at the centre is twice the angle at the circumference" and
  "frequency density is frequency divided by class width" are canonical definitions that are ALSO
  verbatim in `math-igcse-set-3`'s markscheme and model answer. The gate samples 48-character windows of
  **premium-only** text (premium windows minus everything in the free corpus) and forbids them anywhere
  under `out/`. **Why a caption trips it while the identical note heading does not:** the free corpus is
  built from `CONTENT_KEYS` (heading, body, stem, markscheme, …), which excludes the illustration fields,
  so note text is subtracted as shared and caption text is not — even though the caption ships on the
  page. Reworded on the public side; do NOT fix it by adding `alt`/`caption` to `CONTENT_KEYS`, which
  would stop a caption genuinely copied from a premium mark scheme from ever being caught.
  **So: a figure caption must not reuse premium mark-scheme phrasing verbatim — reword it.**
  Also note `| tail` hides exit codes: I twice read a green-looking tail while the command had failed.

## 2026-09-20 (session 6, cont.) — B: all five bare subjects done (56 more topics); CI outage found and fixed
Git HEAD: `4e1cebc` (develop, deployed to dev; tree clean)
Done: **geography + ict + history + german + chinese are now fully illustrated — 66 topics, five new
  `public/images/<subject>/` directories.** After geography (10), this session added ict (12), history
  (11), german (13) and chinese (20), each figure on the note where it teaches most, not mechanically
  note 1. Content is faithful to the notes: english-only subjects get diagrams (a trench cross-section,
  the dynastic cycle, the feudal pyramid, a D-Day beach plan, an if/elif/else flowchart, the CSS box
  model); the language subjects get vocabulary posters (der/die/das colour-coded AND spelled out, so
  colour is never the only signal) and the chinese set carries characters + pinyin + English together,
  with purpose-built figures where the topic has a system to show (number building, tone contours,
  quatrain forms, the money system).
Verified: `validate:illustrations` + `validate:illustration-layout` clean for all 378 SVGs; `validate:content`
  all-pass; `audit:content` **0/0**; `npm test` **1484/1484**; tsc clean; lint 29/0 baseline. Every figure
  rendered to PNG and looked at (see Notes). **Dev is live on `4e1cebc`** and the new SVGs 200 from
  `/images/<subject>/...` with the illustration present in the deployed topic payload.
Next: the last 40 zero-image topics — **math 24, english 11, chemistry 2, physics 2, biology 1** (current
  coverage 193/233). Then A — DP Math AA SL core (~12 topics).
Notes: **the illustrations gate had been failing on develop since `ce34d5f`, so deploy-dev was SKIPPED for
  four commits — ict, history, german and chinese content sat undeployed for hours.** Root cause: on Linux
  the one bullet `· the control chip runs a program` measures 177px against a 166px slot, where macOS
  measures it as fitting. **The local layout validator is optimistic by up to ~6% on some strings even
  though it injects the vendored font** — so a locally-green figure can be CI-red. Fixed by shortening
  that bullet. Diagnosis was blocked because the failing step's log needs repo-admin rights: `ci.yml`'s
  illustrations job now runs both commands with `set +e`, and on failure echoes their findings as
  `::error::` **workflow annotations**, which are readable unauthenticated — that change is what produced
  the answer. (The job log API returns `Must have admin rights` even for this repo, and no token exists
  locally, so annotations are the only visible channel.)
  **Process lessons, both earned repeatedly:** (1) the render-and-look pass is load-bearing — it caught a
  volcano on the wrong plate, a library in a flat's floor plan, a trench drawn above ground instead of dug
  in, a bar running off-canvas, a family tree whose rows collided, indistinguishable T-shirt/jacket/coat
  icons, a body diagram labelled onto the anatomy, inverted yes/no branch labels in a flowchart, invasion
  arrows pointing out to sea, and two season/festival wheels whose bottom circle sat in the footer.
  (2) **When a coordinate needs fixing, patch the GENERATOR and regenerate — never string-replace the SVG.**
  Four separate patch attempts corrupted files here (a `44[0-9]` regex ate a title and footer, a
  placeholder replace ate a `>`, two x-offset patches piled every term into card 1, an offset correction
  double-counted and pushed glosses onto their neighbours). Each cost a full regenerate anyway.
  Also: escape `&` in XML text (one raw ampersand broke a whole file), and CJK is handled fine by both
  validators (a first for this repo).

## 2026-09-20 (session 6) — B started: geography finished, 10/10 topics illustrated
Git HEAD: `0b4e7ff` (develop, pushed; this change set on top)
Done: **B's first subject is complete.** Geography was the smallest of the five bare subjects (10 topics,
  previously ZERO images of any kind) and now has one illustration per topic, each attached to the note
  where it teaches most rather than mechanically to note 1: population pyramids (n2), meander → oxbow
  (n5), the three rainfall types (n4), contour lines + cross-section (n7), the greenhouse effect (n1),
  the three plate boundaries (n3), rainforest layers (n5), the HDI (n3), push/pull factors + intervening
  obstacles (n2), and the urbanisation trend (n1). New directory `public/images/geography/` (10 SVGs).
Verified: `validate:illustrations` (XML, viewBox, role, title/desc, size, and every referenced src on
  disk), `validate:illustration-layout` **clean** for all 10, `validate:content` all-pass, `audit:content`
  **0/0**, `npm test` **1484/1484**, tsc clean, lint 29/0 (baseline). Every figure was rendered to PNG and
  **looked at** — see Notes: that pass found six defects the validators cannot see.
Next: (1) the next bare subject — **ict (12)**, then history (11), german (13), chinese (20); the
  language subjects get vocabulary/situation posters rather than diagrams. (2) Then the 40 remaining zeros
  in maths (24), english (11), bio/chem/phys (5). (3) Then A — DP Math AA SL core.
Notes: **the render-and-look pass is load-bearing; it caught six things the two validators passed.**
  (a) Two centred captions collided mid-span on the pyramid figure (the vendored validator font is narrower
  than the render font, so boxes that visibly touch still pass — the guidelines' "leave a few px of slack"
  warning, now demonstrated). (b) On the rainfall figure, labels sat directly on the hill shapes with no
  backing rect (guideline 6) and the frontal panel's warm/cold air wedges did not read as a front at all.
  (c) On the plate-boundary figure I had put the volcano on the **oceanic** plate — a science error: volcanoes
  form on the overriding continental plate — and the constructive panel's ridge was off-centre from the gap.
  (d) On the contour figure the map's contours were symmetric while the cross-section showed an asymmetric
  hill, so the two halves contradicted each other, and the steep/gentle labels described the map while
  pointing at the profile. (e) On the HDI figure the "Norway ≈ 0.96" marker sat at **0.88** (a scale-sign
  error) plus two leftover straight connector lines that read as unfinished arrows. (f) Trivial but telling:
  a 35-character chip label overflowed its backing box because the box is sized when the chip is generated,
  so editing the text alone silently invalidates the box — regenerate the chip, don't string-replace it.
  **Practical rules for the remaining 96 topics:** keep label chips under ~28 characters; never place two
  independently-centred long texts near each other; put a chip (with backing) on any label over a shape; and
  always render + look at the PNG, because the validators prove *layout legality*, not *correctness*.

## 2026-09-19 (session 5, cont.) — C: three new generators (rounding, indices, average speed) wired into 7 topics
Git HEAD: `982f12c` (develop, pushed; this change set on top)
Done: **C was scoped to its leveraged half** (owner decision): build generators for the most-repeated
  skills, wire them, then move to B. Picked the three by MEASURING recurrence in the corpus rather than
  guessing — `math-rounding` (rounding/sig-figs appears in 23 maths topics), `math-indices` (7), and
  `phys-speed` (8 physics topics). Each is a new file in `src/content/generators/` with its own params
  schema, error-rule distractors and unit tests; registered in the GENERATORS map (18 -> 21). Wired into
  **7 hosts**: `math-yr7-rounding-estimation`, `math-igcse-bounds`, `math-yr9-error-intervals` (rounding);
  `math-powers-myp`, `math-igcse-algebraic-manipulation` (indices); `phys-working-scientifically-1` (speed);
  and `phys-forces-1`, where the speed template **joins the existing `average-speed` group** (generator
  difficulty `medium` == group difficulty `medium`, so the session samples one member instead of gaining
  a question).
Verified: `validate:content` (20-seed sweep per template), `audit:content` **0/0**, `check:registry` ok,
  `npm test` **1484/1484** (+16: three new generator suites incl. the bug-class assertions below), tsc
  clean, lint 29/0 (baseline), and **`npm run test:e2e:sweep` 233/233 topics passed (4.6 min)** — the
  browser proof that every wired template reaches its session.
Next: **(1) B — illustrations** (owner decision: >=1 figure per topic, all 106 zeros, 5 bare subjects
  first: chinese 20, german 13, ict 12, history 11, geography 10 — each needs a first-ever
  `public/images/<subject>/`). (2) Then A — DP Math AA SL core (~12 topics). (3) C's remaining rollout
  (216 ungrouped topics) stays a tracked programme, not a gate.
Notes: **testing the generators before wiring them caught four real bugs that no gate would have seen.**
  (a) `roundSf` wrote `e-${shift}`, which for values >= 10^sf becomes "e--2" and silently returned **NaN**
  (12463 to 3 s.f.) — the 40-instance harness caught it, and the unit test now pins 12463 -> 12500.
  (b) The first rounding build passed distractor candidates back through the answer's formatter, so every
  "rounded too finely" distractor collapsed onto the correct answer and the generator then **threw** for
  want of three unique choices — distractors are now built as display strings and never re-rounded
  ("3.40" keeps its trailing zero; "2.7" survives for a 1 s.f. question). (c) `math-indices` emitted
  `$x^{3}$ \\times $x^{4}$` — two separate math spans, so the `\\times` would have rendered as literal
  text in the stem; the fix is one span, and a test asserts the span shape. (d) `phys-speed`'s first
  distractor set offered the inverted quotient, which at these magnitudes reads 0.008 km/h — useless as a
  wrong answer (dropped), and its scenarios paired impossible physics (a swimmer at 50 m/s), now filtered
  by plausible speed. Also fixed: `draw()` assumed the zod defaults had been applied, so a direct call
  produced "covers 60 undefined in 20 undefined" — it now normalises units itself (generate() always
  parses first, so this only ever bit callers and tests, but it was a footgun). **Choice notes:** the
  exponents param must stay >= 2 (x^1 renders as x, x^0 as 1) and the divide branch deliberately has no
  `n - m` candidate because negative indices are off-level for KS3/IGCSE.

## 2026-09-19 (session 5) — C started: 8 topics wired to existing generators; a latent e2e sweep bug found and fixed
Git HEAD: `cd332e7` (develop, pushed; this change set on top)
Done: **Phase 4 of `question-variations-plan` is a rollout, so C was split into its cheap half first.**
  Wired the already-built, already-tested generators into 8 more topics where the skill genuinely
  matches: `math-igcse-percentages`, `math-yr8-percentages-ratio-proportion`, `math-yr7-money-finance`
  (`math-percent-of-amount`), `math-igcse-fractions-decimals` (`math-fraction-arithmetic`),
  `math-igcse-equations-simultaneous` + `math-simultaneous-myp` (`math-linear-equation`),
  `phys-simple-machines-1` (`phys-power`), `chem-bonding-1` (`chem-ion-formation`). Each adds one fresh
  question per session, redrawn per "New Question Set". 9 -> 17 templated topics.
Verified: `validate:content` (whose 20-seed per-template sweep exercises every generator), `audit:content`
  **0/0**, `check:registry` ok, `npm test` **1468/1468**, tsc clean, lint 29/0 (baseline), and
  **`npm run test:e2e:sweep` = 233/233 topics passed in 4.6 min** (study + flashcards + quiz, counters
  asserted) — the real-browser proof that each wired template reaches the session. Every generated
  instance's key was also hand-checked (e.g. 40% of 150 = 60; 4x+2=22 -> x=5; 400 N x 5 m / 5 s = 400 W;
  oxygen (2,6) -> O2-; SO3 = sulfur trioxide).
Next: (1) C's larger half — Phase 4 item 2 ("remaining math + physics, then biology + english") means
  **regrouping** ungrouped topics into ~10-12 variant groups and authoring variants, not just wiring;
  216 topics are still ungrouped and only 18 generators exist, so this is authoring work. (2) Then B
  (106 illustrations, 5 bare subjects first) and A (DP Math AA SL core, ~12 topics).
Notes: **the fit check rejected two candidates and that is the point** — `phys-efficiency` was NOT wired
  into `phys-simple-machines-1` or `phys-energy-resources-1` because its stems say a *lamp/motor/heater*
  "takes in X J of **electrical** energy", which is false for a pulley system and for a power station; a
  generator that produces off-topic questions is worse than no template. Similarly the chem generators are
  already fully deployed (they were purpose-built for the 4 topics that use them), and `math-linear-equation`
  could not join `math-yr8-linear-equations`' two-step group because the generator declares **medium** while
  that authored group is **easy** — a live example of the difficulty drift measured earlier today, left
  alone rather than papered over. **Latent bug fixed:** `tests/e2e/topic-journeys.spec.ts` asserted
  `1/${topic.questions.length}` while the quiz pool is authored questions PLUS one materialized instance per
  template, so it had already rotted for the 9 templated topics the moment templates landed — invisible
  because the sweep is disabled by default (`RUN_TOPIC_SWEEP=1`). It now derives the session size the same
  way the app does (pool, then one per group when grouped). **Known incoherence, deliberate:** the quiz
  difficulty chips count authored questions only (`All (15)`) while the session then shows `1/16` —
  documented as intentional in `QuizPageClient`, and left alone because changing it is a user-visible
  surface change needing a UX pass.

## 2026-09-19 (session 4, cont.) — difficulty tags MEASURED: the rubric and the gates contradict each other
Git HEAD: `b5a07b7` (develop, pushed; dev green; prod `354858c`)
Done: finished item D's third part by measuring rather than debating it. Added `--mode=difficulty`
  to `scripts/audit-content-ai.ts` (criteria lifted **verbatim** from `CONTENT_STYLE.md:88-90`, with a
  test that parses the doc and fails if either side drifts; the shipped tag and the explanation are
  kept OUT of `state` so the judgement is independent of the label it is compared against). Ran it over
  all **3765** questions, then hand-labelled **30 biology questions blind** (15 of them shipped `hard`,
  and I had not seen which) as the arbiter.
Verified: `npm test` **1468/1468** (129 files), tsc clean, lint 29/0 (baseline), `audit:content` 0/0,
  `validate:content` all-pass. Difficulty arithmetic: shipped **33/42/25 %** easy/medium/hard vs model
  **42/57/1 %**; **all 28** of the model's `hard` calls fall on shipped-`hard` questions; on the 15
  shipped-hard questions in the blind sample **both** judgements put only 3 at hard (9 medium, 3 easy);
  agreement: shipped==mine 15/30, shipped==model 13/30, **mine==model 21/30**.
Next: **(1) the difficulty decision is yours** — review §5 item 3: make the rubric relative (recommended:
  `hard` = the topic's hardest ~20-30 %, a ramp band rather than a prediction), retag ~950 questions and
  re-tune the gate + mixes, or author genuinely harder questions. (2) Then review order: C (templates),
  B (illustrations), A (DP AA), plus the two older decisions (illustration standard, DP AA commitment).
Notes: **the mismatch is structural, not a defect in the content or in the model.** The rubric defines
  `hard` by an *absolute* outcome ("the questions a typical student at this level is most likely to
  miss") while our machinery *forces a quota*: `audit:content` must pass with zero warnings and needs
  ≥3 hard per 15-question topic (**20 %**), and `STANDARD_MIX` wants 6 of 20 (**30 %**). Ten subjects
  landing at 22-27 % hard — recall-heavy Chinese and History included — is the signature of a quota, not
  a measurement. **So a strict retag is not a content edit:** it reds out `audit:content` for most topics
  and starves the mock mixes, which then silently top up from `leftovers` in `stratifiedSample`. The
  tags' real job is shaping the quiz/mock ramp; "likely to be missed" is a prediction they were never
  built to make. Also: my first pass paraphrased the rubric's `hard` line (dropping "the questions a
  typical student is most likely to miss") and the verbatim re-run moved the model's hard rate from 2 %
  to 1 % and made its hard set a strict subset of ours — the verbatim test exists so that can't drift
  again. Advisory only: never gate on this Score.

## 2026-09-19 (session 4) — content backlog REVIEWED (measured, not quoted), then item D: the quality pass
Git HEAD: `86e50f5` (develop; local unpushed: this entry + the review doc `adf3a73`. prod = `354858c`)
Done: **(1) `docs/content-backlog-review.md`** — a measured inventory (233 topics / 1643 notes /
  3765 MC / 29 sets / 233 FR / 580 markscheme points / 312 SVGs / 18 generators / 335 indexable of
  887 pages) that decomposes the copy-pasted "standing queue" line into five sized jobs: DP Math AA
  (**zero topics, no course entry — the only missing course**, and committed scope), illustrations
  (**five subjects have never had a figure at all**, and "106" hides the ≥1-per-topic vs 1-per-note
  decision: 106 figures vs ~1312), templates (18 generators, all 18 already used, in only 9 topics),
  quality, and SEO depth. **(2) Item D — the quality pass.** `scripts/audit-content-ai.ts`: markscheme
  independence across the whole corpus (231 questions / 580 points → **1 candidate**, `ict-ks3-set-1-q7`,
  hand-triaged as adjacency not a defect) + an MC answer-key sample. **(3) `validate-content.ts` now
  rejects a markscheme point without an `M`/`A`/`B` type prefix** (all 580 comply: M 104 / A 132 / B 344 —
  it guards new content). (4) Corrected two stale "plan only, nothing landed" IGCSE plan statuses (wave 2
  shipped 2026-09-12; the pilot 2026-09-07) — see review §4.
Verified: `npm test` **1464/1464** (129 files; +24), tsc clean, lint 29 warnings/0 errors (baseline),
  `validate:content` all-pass (new prefix rule included), `audit:content` 0/0, `check:registry` ok,
  and the live-API harness self-check **3/3 fixtures** (planted duplicate detected; clean method+accuracy
  and clean B-mark pairs not flagged).
Next: (1) **the difficulty-tag item still needs YOU** — hand-label ~30 questions in one subject and decide
  which side is wrong (the model disagreed with 5/5 `hard` tags at drift ≤ 0.03; do not gate on it yet).
  (2) Then the review's order: C (wire the existing generators into the remaining 224 topics), B
  (illustrations), A (DP Math AA as a planned chain). (3) Two decisions still open from the review §5:
  illustration standard, and whether to commit to DP AA or stop implying it on `/ibdp`.
Notes: **the calibration found the harness, not the content — twice.** First: the markscheme wording
  originally asked "is this point redundant?" and scored a *clean, correct* 2-mark markscheme 0.35/0.55,
  because it read the rubric's intended A-depends-on-M relation as redundancy; stating the convention in
  `state` + excluding it in the criteria moved clean cases to 0.07–0.11 while a planted duplicate stayed
  at 0.56–0.59 (the `--selftest` fixtures pin both directions). Second, and more important: **the
  answer-key judgement is unusable on computational questions** — a 90-question sample flagged 9 of 35
  maths questions and 0 of 55 questions in the other nine subjects, and hand-checking proved **every key
  correct and every flag a false positive** (the model fails arithmetic, then blesses a distractor or
  doubts the key). So it is a conceptual-question tool, never a gate; numeric correctness needs exact
  recomputation. **The score is not a severity measure either** — a blatantly planted duplicate and a merely
  adjacent real markscheme both land ≈0.57, so a flag means "I see overlap", and a human decides. This
  qualifies `typesafe-ai-reviewed.md` §8.1's "correct option won all 21 observations": true of that sample,
  which did not reach the arithmetic failure mode.

## 2026-09-18 (session 3, cont.) — the deploy needed a CI re-run (infra flake), then dev verified at the edge
Git HEAD: `354858c` (develop; prod still `b7c48f6` — the marker is intentionally NOT promoted yet)
Done: `354858c` went to `develop` and **the first CI attempt failed** — not on the diff: the
  `Validate illustrations` job hung **45 minutes** inside `Install Playwright Chromium` and the runner was
  killed (the step still `in_progress`, conclusion `null`), which skipped `deploy-dev` and `deploy-prod`.
  Everything else in attempt 1 passed, **including all three e2e projects**. A GitHub **re-run of the
  failed jobs (attempt 2)** was green — `deploy-dev` success, dev now serves `354858c`. The same job took
  3m19s / 3m18s in the two preceding runs, so it is a runner/network flake, not the marker change.
Verified: **the published notice ON THE EDGE, dev (`/privacy?cb=<epoch>` to defeat the 5-minute cache),
  which is what the "hold the promotion" decision existed for:** §6.5's marker clause present, §9's "no
  separate record of it" present, "Last updated: 18 September 2026" present and the 17 September line
  gone, the corrected "see also §6 of the Terms" present, and the internal preamble / "Decisions taken" /
  "checklist item" all absent. **Prod checked the same way and still serves the 17 September notice with
  no marker clause** — the hold held. Dev's `version.json` = `354858c`.
Next: (1) promote `develop` → `main` when you are happy with the published clause (prod is on `b7c48f6`).
  (2) **Consider `timeout-minutes` in `ci.yml` — there are NONE today**, and both Playwright install
  steps (`:98` e2e, `:141` illustrations) run `npx playwright install --with-deps chromium`, so a hang
  costs 45 minutes and blocks the deploy; an 8-minute cap turns it into a fast red. Not done here because
  a `ci.yml` push re-runs the whole pipeline and the user chose the targeted re-run instead.
Notes: **diagnosing CI without `gh` is possible and worth remembering** — this repo's API is readable
  unauthenticated: `GET /repos/yongouyang/ib-learning-site/actions/runs?branch=develop` gives status and
  conclusion per run, `.../runs/<id>/jobs` gives per-JOB conclusions (that is how the failure was
  localised), and `.../jobs?filter=latest` shows which jobs ran in a re-run attempt. **A step frozen at
  `in_progress` with a `null` conclusion while the job is `completed/failure` means the RUNNER was killed,
  not that the step failed** — the distinction is what separates "re-run it" from "debug your diff".
  Writes (re-run, dispatch) still need auth, so the retrigger stayed with the user.

## 2026-09-18 (session 3) — Phase 2's last item: the premium leak-tracing marker, with its notice
Git HEAD: `b7c48f6` (develop; tree dirty at time of writing — this change set is not yet committed)
Done: **Phase 2 is complete.** Premium paper sets are issued with a leak-tracing marker, so the Terms'
  §6 prohibition on bulk copying finally has a mechanism behind it: `handlePremiumPaperGet` attaches
  `attribution: { issuedTo, ref, issuedAt }` to **premium sets only**, and `PaperRunnerClient` shows it as
  a muted `Issued to m***@example.com · 18 Sept 2026 · ref 7f3k9q2ab1` line under the h1 in the question
  flow AND between the course line and the score on the results screen. `issuedTo` is deliberately
  MASKED (first character + domain) so a screenshot never carries a full address; `ref` is the first 10
  hex of `sha256(userId)`, a pointer we recompute over `octav-users` rather than a stored lookup table —
  no new table, no new IAM, no retention row to disclose. Free set 1 is deliberately unmarked. The
  client takes the marker's type by `import type` only: `src/lib/content/types.ts` now imports
  node:crypto, so it is server-only by construction and a value import from a client file fails the build.
  **The privacy notice moved with it** — §6.5 describes the marker (and the shown-as-a-date vs sent-in-full
  distinction), §9 states that nothing is stored, "Last updated" moved to 18 September, and checklist
  item 15 names exactly what to re-check. A pre-existing defect was fixed on the way: §6.5 pointed at the
  Terms' **§9** for acceptable use; the correct section is **§6**.
Verified: unit **1440/1440** (128 files; +8 for the marker), tsc clean, lint 29/0, `validate:content`
  233/3765, `audit:content` 0/0, `build:lambda` OK, `build:static` green (verify:sitemaps 335/335;
  audit:leaks HARD + TIGHTENED — the marker adds nothing under `out/`), `terraform fmt`/`validate` clean,
  **static e2e Desktop Chrome 266 passed / 3 skipped / 0 failed**. UX: two fresh-context passes on the
  new element. Pass 1 = PASS WITH NOTES and its P2 was a MISSING CAPTURE (the results call site), now
  driven by `driveToResults` in `scripts/capture-content-ux.mjs` → 8 shots (`premium-set-issued-*`,
  `premium-set-issued-results-*` × mobile/desktop × light/dark); pass 2 = PASS WITH NOTES, no P0/P1/P2,
  the second call site attested clean. Its P3 ("the line is unexplained on the page") and the
  overflow-headroom note were taken as `break-words` + a recorded waiver.
Next: (1) **promote `develop` → `main`** when you want the marker live — prod is on `b7c48f6` and does NOT
  have it, and this is the first change that publishes a newly-written legal clause, so it is your call.
  (2) Phase 2 is now closed; the remaining queue is the standing backlog (illustrations 106, traffic/SEO
  depth, content depth) plus the two open decisions: re-opening prod sales and HKD presentment.
Notes: **the marker's ceiling is stated in the code, in plan §8 and in the notice, and must not be
  oversold in review:** a determined leaker can crop or edit the line. What it buys is attribution for the
  ordinary case (an unscrubbed screenshot or paste) plus the deterrence of being visible — never
  un-copyability. **Waivers recorded (AGENTS requires them):** (a) the line carries no on-page
  explanation — §6.5 is the disclosure of record, and the alternatives were worse (a `title` tooltip is
  invisible on touch, which is the primary audience, and a 12px inline "Why?" link would be a sub-44px
  target inside exam chrome); (b) at 375px the stamp is the widest text run on the results screen
  (~100% of the column, zero headroom) and a long school domain would wrap to a second centred line —
  accepted, because the 57-character minimum is inherent to the marker and 12px is already the smallest
  sanctioned size; (c) the pre-existing breadcrumb-h1 desktop wrap (`md:max-w-xs`), unchanged and already
  on record. **Trap for the next session:** the code and the notice are ONE change — trimming §9's
  "we keep no separate record of it" or checklist item 15 would leave the notice describing a marker
  that no longer exists, and `tests/unit/legal-pages.test.tsx` probes the clause so it cannot vanish
  silently.

## 2026-09-18 (session 2, cont.) — Round 1 + Phase 2 PROMOTED TO PROD (`b7c48f6`)
Git HEAD: `b7c48f6` (develop == main == `b7c48f6`; this entry is the docs commit on top of it)
Done: deploy-dev green at 22:59, then `develop → main` fast-forward (`fac6adf..b7c48f6`, 7 commits) and a
  deploy-prod that landed at 23:17. **This closed the window in which octavlearning.com served
  `math-yr8-congruence-similarity` as ONE run-on paragraph** — the round-1 content bug was live on prod
  from 2026-09-17 until 23:17 on 2026-09-18 — and put the Phase 2 premium budget in production.
Verified: prod acceptance probes, all AFTER the deploy: `version.json` = `b7c48f6`; the congruence study
  page now renders `📌 Definition` as its own marker row followed by a `<p>` (the dev shape exactly, with
  a literal-backslash count of 214 = dev's, i.e. only legitimate LaTeX escapes remain);
  `/api/content/_health` → `{ok:true,topicCount:233}`; premium anon → **401 + `private, no-store`**;
  public mixed-review → **Miss then Hit** from CloudFront with `public, max-age=300, s-maxage=3600` — the
  cache split survived the promotion; `/`, `/pricing`, `/privacy`, `/terms` and
  `/papers/math-y9/math-y9-set-1` all 200; `js.stripe.com` still absent from the homepage; and
  `BILLING_DISABLED_ENVS=prod` + `STRIPE_MODE=test` still on the subscriptions Lambda, so prod remains
  deliberately off-sale. The same contract was checked on dev BEFORE promoting, which is what made the
  fast-forward safe rather than hopeful.
Next: (1) Phase 2's leftover — the optional per-session payload marker, which needs a privacy-note
  clause first (user/legal decision). (2) Two decisions still open: re-opening prod sales (delete
  `BILLING_DISABLED_ENVS = "prod"`) and the HKD-presentment call. (3) Standing queue: illustrations 106,
  traffic/SEO depth, content depth.
Notes: **the dev gate was real and slow** — ~18 min for dev (build → e2e matrix → terraform apply →
  sync → smoke → live SEO), ~18 more for prod; watching `version.json` is the only progress signal
  available without `gh` (not installed here). **Nothing in this promotion proves Phase 2's 429 on a
  deployed origin**: that needs an entitled session and no account has one while sales are closed. The
  server half is covered by unit tests against the real handler — the same module the Lambda bundles —
  and the client half by the captured states; the deployed evidence is that routing, authz and the cache
  split all still behave. Expect one more pipeline run to land this docs-only entry (a no-op apply).

## 2026-09-18 (session 2) — Premium Phase 2: the premium budget, attribution, and its UX review
Git HEAD: `60b7c2f` (develop; tree dirty at time of writing — this change set is not yet committed)
Done: **Phase 2 of the premium plan landed** (docs/premium-content-protection-plan.md §5): throttling and
  attribution for the gated content API. `incrementContentRequestCount` now takes a SCOPE
  (`content:ip:<ip>` for public, `content:acct:<userId>` for premium — still ONE conditional
  UpdateCommand on octav-rate-limits, so **no new IAM grant**) and returns the window count as well as
  allow/deny, which `DynamoContentStorage` reads back with `ReturnValues: UPDATED_NEW`. The premium
  route is charged AFTER the paper lookup (401/403/404 spend nothing), 429s with `quota_exceeded` +
  `resetAt` and still slides the session cookie, and logs ONE attributable warning per account per
  window at 10 — below the 30/hour budget, so a sweep shows while it happens. `PremiumPaperShell`
  gained a dedicated 429 card, and the retry control is now SHARED with the generic error card and
  disables/relabels in place: both cards previously changed nothing on screen when pressed (the error
  card had the same hole, previously unreported).
Verified: unit **1432/1432** (128 files), tsc clean, lint 29 warnings / 0 errors (baseline),
  `validate:content` 233/3765, `audit:content` 0/0, `check:registry` ok, `terraform fmt -check` +
  `validate` clean, `build:lambda` OK (content zip 7.0 MB), **static e2e Desktop Chrome 266 passed /
  3 skipped / 0 failed**. UX: two fresh-context subagent passes on the new state
  (`scripts/capture-content-ux.mjs` grew a `premium-set-429` shot; captures re-run after each fix) —
  pass 1 PASS WITH NOTES (P2-1 the dead retry, P2-2 no test, P3s on the headline), pass 2 PASS WITH
  NOTES with no P1/P2; I also read the re-captured mobile light+dark shots myself to confirm the
  non-breaking-space fix (`…about 17 / minutes.` used to split the numeral from its unit).
Next: (1) **promote `develop` → `main`** — the item round 1 left open, which now also carries Phase 2;
  prod is STILL on `fac6adf`, i.e. still serving `math-yr8-congruence-similarity` as one run-on
  paragraph. (2) Phase 2's leftover: the optional per-session payload marker for leak tracing — it
  embeds an account-linked identifier in content users receive, which the privacy notice does not
  describe, so it needs a §6.3-style clause + checklist entry first: a user/legal decision. (3) Then the
  standing queue (illustrations 106, traffic/SEO depth, content depth).
Notes: **the local plan read `9 to add, 10 to destroy` and that is a `build:lambda` artefact, not
  drift** — those are the 9 `terraform_data.function_url_invoke_permission` replacements, which follow
  `triggers_replace = <lambda>.last_modified` and therefore re-run for EVERY Lambda whenever the zips
  are rebuilt locally (esbuild output is not byte-identical run to run). The informative part of that
  plan: **the content_api IAM policy is unchanged** (the edit there was a comment, and a `#` comment is
  outside the policy JSON), and the single SNS destroy is the known `analytics_admin_emails`
  local-variable artefact. **Ceiling, stated in the code too:** the budget bounds RATE and the log makes
  a sweep attributable; the premium corpus is 15 sets, so a subscriber can still take all of it in 15
  requests — the accepted residual in plan §8. **Waivers recorded (AGENTS requires it):** (a) the
  401/403/429/error cards announce nothing to a screen reader when they replace the loading status
  region — the reviewer's one-attribute fix does NOT work (a `role="status"` that mounts WITH its text
  announces nothing: the repo's own documented rule), and an `aria-live` on the page wrapper would
  re-announce every mutation inside the running paper, so the real fix is its own a11y pass; (b) the 429
  card has no secondary route link — its recovery is the named time plus the working retry, and the
  sibling cards link out only because their problem has a `/pricing` answer; (c) two PRE-EXISTING,
  app-wide items not introduced here: the breadcrumb-h1 desktop wrap (`md:max-w-xs`) and
  white-on-`dark:hover:bg-blue-500` at 3.68:1.

## 2026-09-18 — Round 1: one inline-math grammar, `%5Fhealth` routing, a content typo, and the quota unblock
Git HEAD: `e754ec6` (develop, working tree dirty — this change set is not committed yet)
Done: **(1) Inline math has ONE grammar.** `splitInlineMath` in `src/components/InlineMath.tsx` is now
escape-aware: `\$` (authored `\\$` in JSON) renders as `$` in prose and survives as `\$` for KaTeX
inside math; the old naive `split` mis-paired the delimiters around it. That made the rule obsolete, so
`escaped_dollar` is DELETED from `scripts/audit-content.ts` (plus its 5 tests). New
`tests/unit/inline-math.test.tsx` (12 tests) tests the SHIPPING path over the whole corpus: every
inline-math segment parses with `throwOnError: true`, every note body renders through StudyNoteBody with
no `katex-error`, and a literal `\n` typo can't come back. **(2) It found a real content bug:**
`math-yr8-congruence-similarity`'s 7 notes carried 46 literal `\n` (JSON `\\n` where `\n` was meant), so
each note rendered as ONE run-on paragraph with visible backslashes — invisible to every existing gate.
**(3) `/api/*/_health` was unreachable in dev/e2e** (verified live: six probes 404'd in `next dev`)
because Next treats a bare `_`-prefixed folder as private; renamed to the documented `%5Fhealth` escape
(URL unchanged) and `serve-static.ts` now imports through `pathToFileURL` — `import()` percent-DECODES
`%5F` back to `_`, so the first rename without that fix 500'd. **(4)**
`reserved_concurrent_executions = 10` on the auth + progress Lambdas (quota 10 → 1000 removed the
blocker); the other 7 modules' variable descriptions no longer claim a quota of 10.
Verified: unit **1420/1420** (128 files), tsc clean, lint 29 warnings / 0 errors (baseline),
`validate:content` 233/3765, `audit:content` 0/0, `check:registry` ok, `build:static` green
(verify:sitemaps 335/335; audit:leaks HARD + TIGHTENED), **static e2e Desktop Chrome 266 passed /
3 skipped / 0 failed**, all six `_health` probes **200 in BOTH `next dev` and serve-static** (404 before),
`terraform fmt -check` + `validate` clean, and a plan showing the two concurrency changes in-place plus
only the known local-only SNS-subscription destroy artifact (no local apply).
Next: commit + push to `develop`; round 1 has nothing else outstanding. Round 2 = premium Phase 2
(throttling/attribution). Still user-blocked: re-opening prod sales, HKD presentment, analytics TTL vs
the 35-day PITR window, the two legal items. Native `invoked_via_function_url` deliberately NOT done.
Notes: **`\$` is legal content now** — write `\\$` in JSON; the existing fullwidth ＄ (14 files) still
renders and was left alone. `multi_display_math` and `stray_backslash` KEEP their rules: neither is a
stale mirror of the renderer any more (the first names a real StudyNoteBody limitation, the second a
content-style defect). Two traps for the next session: `import()` percent-decodes, so any path holding
`%` must go through `pathToFileURL`; and `serve-static.ts`'s route maps are the only place that knows
the `%5Fhealth` filesystem paths.

## 2026-09-17 (session 3) — TypeSafe review + first live measurements
Git HEAD: `b25c1c8` (develop, tree clean) — **docs only, no code changed**
Done: Ran the `typesafe-ai` skill over the repo; wrote `docs/typesafe-ai-reviewed.md` (new, §1–7) with a
  **§8 measurement pass**, and added a **`## TypeSafe / Jev — when to use, when not to` section to
  `AGENTS.md`** (placed before the `next dev`-managed block; the standing policy: use it for semantic
  judgement — markscheme validation first, MC answer-key, candidate selection, per-item award — and never
  for generation, arithmetic/counting, dates, already-exact computation, or parsing/rendering).
  Headline: **one grammar, three parsers, zero tests on the one that ships** —
  `renderInlineMath` (src/components/InlineMath.tsx:11, naive `split`, no `\$` handling) vs
  `findLatexIssues` (scripts/audit-content.ts:243, escape-AWARE state machine) vs
  `findStrayBackslashes`/`findMultiDisplayMath` (audit-content.ts:165,209, line-level `$$` counting).
  So `audit:content` green ≠ "the page renders"; `findEscapedDollarIssues` is a hand-written rule
  compensating for the divergence, and **nothing in `tests/` imports InlineMath** (0 refs across its
  12 consumers). Ranked opportunities: (1) semantic QA over the 3,765 MC questions (`correctIndex` is
  only range-checked, schema.ts:56), (2) free-text intent over the topic registry
  (`topic-filter.ts:15–26` is substring-only), (3) support-bot triage, (4) the free-response marker
  (partial fit — award half only). Rejected with reasons: a model in the render path, `plainText`,
  `courseCodeFor`, LegalDocument, bbc-curation-map.
  **Key set up globally** at `~/.config/typesafe/env` (600) sourced from `~/.zshrc` — `TYPESAFE_API_KEY`
  / `TYPESAFE_BASE_URL` / `TYPESAFE_DEFAULT_MODEL`; live-verified HTTP 200 (`jev-latest` → `jev-1.13.0`).
  Throwaway harness in `/tmp` only (`typesafe-smoke.mjs`, `typesafe-batch.mjs`) — deliberately NOT in
  the repo.
Verified: `npm run validate:content` green (233 topics / 3,765 questions / 0 untagged — measured, not
  quoted). **7 questions × 3 runs against the live API (21 observations):** answer-key check
  (Noul-per-choice) separated cleanly and effectively deterministically — correct 0.87–0.99 vs best
  distractor 0.02–0.15, correct option won all 21, drift ≤0.02; control proved the Score scale's
  extremes sound (trivial 0.01 / mid 0.70 / very-hard 1.98). **Difficulty Score disagrees with our tags:
  0 of 5 `hard`-tagged questions judged hard, drift ≤0.03 (systematic, not flaky).** Cost basis: ~800 in /
  ~95 out tokens, 240–740 ms per question for 5 batched judgments. No currency figure (pricing not
  obtained).
Next: (1) **The free win** — make `renderInlineMath` `\$`-aware, test it against one subject's content
  with `throwOnError: true`, then delete `findEscapedDollarIssues` and re-check the other two rules (no
  API key, no decisions). (2) **The answer-key half is de-risked — build it** (threshold anywhere 0.3–0.7
  works on this sample), one subject first, hand-check the flags. (3) **Difficulty half: hand-label ~30
  questions from one subject** and decide which side is wrong — do NOT gate it before that. Decisions in
  `typesafe-ai-reviewed.md` §6: cost ceiling, advisory-vs-gating split, and **pinning `jev-1.13.0`**
  (alias `jev-latest` will move; vendor documents version-specific jagged edges).
Notes: **Two harness lessons worth keeping** — the first "ambiguity" finding (English 0.510 on the correct
  option) was MY instruction bug, not a content defect: it read "judge **mathematical** correctness" on a
  dialogue-tag question, and re-wording subject-neutrally moved the same option to 0.88 (vendor jagged
  edges #1 "answers the question you wrote" and #7 "contradictory instructions"). The AGENTS.md section
  records that as a standing rule: expect the first calibration run to find the harness, not the content.
  A second run "failed"
  purely on a wrong file path. Verify the input and the instruction text before reporting a content
  defect. Also: `bio-cell-1`'s question is single-fact recall (easy per CONTENT_STYLE.md:88) yet tagged
  `hard` — a plausible real mis-tag, the shape the hand-labelled pass should hunt. A TypeSafe integration
  still needs a controllable dummy per the standing external-dependency rule (`src/lib/feedback/dummy.ts`).

---

## 2026-09-17 (session 2) — Data protection on the tables, and a live prod analytics-attribution bug found on the way
Git HEAD: `fac6adf` (develop == main, tree clean; prod == dev == `fac6adf`)
Done: **(1) Backups, the `Next` item from the review.** `terraform/modules/dynamodb/main.tf`:
  `deletion_protection_enabled = true` on all EIGHT application tables, and `point_in_time_recovery`
  (35-day window) on the five whose contents are not regenerable — users, progress, analytics-events,
  leaderboard, contact. Sessions/OTP codes/rate-limits are TTL'd and regenerate, so PITR there would
  only pay to restore counters nobody wants. `iblearn-tfstate-lock` deliberately excluded from both.
  **(2) The paired privacy-notice edit** (`docs/privacy-notice-draft.md`): §9 said we kept no backup
  copy at all and that *"deleting your data is not resurrected by an earlier snapshot"* — false the
  moment PITR was switched on. The row now states the 35-day window and the erasure consequence,
  "Last updated" moved to 17 September, and checklist item 6 records both measurements plus the rule
  that Terraform and §9 move together. **(3) A real prod bug, found while validating the plan.**
  `/api/analytics/*` declared TWO `viewer-request` function associations; AWS allows one per event
  type, so CloudFront kept a different one per distribution (dev = host-header, prod = env-header).
  Prod therefore lost the `X-Forwarded-Host` that `api_host_header` exists to preserve. Fixed by
  declaring only the correct association (`terraform/modules/site/main.tf`).
Verified: **Plan checked BEFORE pushing and it caught two traps.** (a) It proposed destroying the SNS
  subscription (`for_each` key vanishes when `analytics_admin_emails` is unset locally) — a
  local-variable artifact only; the repo variable is live (`yong.ouyang@gmail.com`), so CI keeps the
  key. (b) The 10 Lambda diffs are the same class (local runs lack `FEEDBACK_ENV`/`AUTH_ENV`/
  `STRIPE_ENV`) — exactly why local applies are banned. The real change set was in-place only:
  **`0 to add, 0 to destroy`, no `must be replaced`**. After the dev deploy's apply: all 8 tables
  `DeletionProtectionEnabled=True`; PITR `ENABLED` with `RecoveryPeriodInDays=35` on users/progress/
  analytics-events/leaderboard/contact and `DISABLED` on sessions/otp-codes/rate-limits; tfstate-lock
  untouched. Both distributions now carry exactly ONE viewer-request function
  (`/api/analytics/*` → `-api-host-header` / `-prod-api-host-header`); **zero behaviours with >1**.
  **The CloudFront fix was proven by data, not by config:** one ingest event to each origin
  immediately after the change recorded `octavlearning.com` and `dev.octavlearning.com`, while four
  events sent earlier the same day still read
  `ohjdcmicsgfxz6mw55a6jz2hcu0dgtlh.lambda-url.ap-east-1.on.aws` — a clean before/after in one table.
  The privacy notice was verified **on the published pages** of both dev and prod (35-day window
  present, both old claims gone, internal preamble not leaked, "Last updated: 17 September 2026"),
  and the premium contract still holds (401 + `private, no-store`, 0 mark-scheme markers in the
  public page). Local gates: unit **1413/1413**, tsc clean, lint 29/0, `terraform fmt -check` +
  `validate` clean, and a throwaway render test (since removed) proved §9 reaches the page.
Next: (1) **Decide on `octav-analytics-events` retention vs the 35-day window** — the table has a 90d
  raw-event TTL but PITR only reaches back 35 days; if older raw events matter, that is a separate
  retention question, not a PITR one. (2) **Reopening sales** is still the one-line
  `BILLING_DISABLED_ENVS` toggle and still the user's call (they have explicitly parked it pending a
  product review). (3) Premium Phase 2 throttling/attribution. (4) Cleanup: the stale "Deliberately
  NOT in this slice" block in `src/lib/subscriptions/http-handler.ts` and
  `STRIPE_INTEGRATION_TODO.md`'s "in the document head" claim. (5) Standing queue: illustrations 106,
  traffic/SEO depth, content depth.
Notes: **131 production analytics events (2026-09-06 → 09-17) are permanently misattributed** and
  cannot be repaired — the host was never recorded, only the lambda origin. Worth knowing before
  anyone reads the dashboard's host split for that window. **The regression has a dated cause:**
  attribution worked on BOTH origins from 2026-08-24 (the day `api_host_header` landed) until
  2026-09-05, when commit `780cd31` ("E4.1 DEV env marker CloudFront Function") added the second
  viewer-request association. Prod went to 0 correctly-attributed events from 09-06 while dev stayed
  fine — which is exactly why the bug hid for twelve days: dev looked healthy and prod looked quiet.
  **The generalisable lesson: a declared-but-silently-dropped CloudFront association is invisible in
  both terraform state and the AWS console**, because each shows the surviving association as if it
  were intended; only the recorded data exposed it. **Deletion protection changes the teardown
  story** — `terraform destroy` will now fail on those tables until the flag is removed, which is the
  point, but it is a manual step in any future teardown. The privacy notice is now a document that
  MUST move with the Terraform; that coupling is recorded in both files.

---

## 2026-09-17 — Premium Phase 1a/1b promoted to PROD: the live paid-content leak is closed
Git HEAD: `bd143dd` (develop, tree clean; prod == dev == `bd143dd`)
Done: The 6 unpushed commits on local `develop` (`origin/develop` was still `fcfb13f`) went out as
  **steps 1–3 of the review's plan**: (1) `git push origin develop` → `deploy-dev` ran the full CI
  pipeline green; (2) `develop → main` **fast-forward** (16 commits, `aa9ff6a..bd143dd`) → `deploy-prod`;
  (3) acceptance probes re-run against prod. **No code changed in this session** — it is a promotion of
  the already-verified Phase 1a/1b work, and the fix for the leak the review found: prod was serving
  `/papers/<course>/<set>-2+` to anonymous visitors with mark schemes in the HTML, and its homepage JS
  was **5,851,613 bytes / 13 chunks** vs dev's 1,200,687. The infrastructure half was ALREADY live on
  prod (one terraform state applies both distributions), so the promotion was the whole fix.
  **Then the P1 from the same review: the SNS alert path is now live.** The confirmation email had gone
  unconfirmed for 4 days (requested 2026-09-13; SNS drops unconfirmed subscriptions after ~48h, so the
  original link was dead) — re-sent via the console's **Request confirmation**, confirmed, and proven
  end-to-end with `aws cloudwatch set-alarm-state` rather than assumed.
Verified: **Prod leak closed, same probes as the pre-fix measurement:** premium pages
  `math-y7-set-2` / `math-y8-set-2` / `bio-ks3-set-2` → **http 200 with 0 premium markers** (were 200
  WITH the mark scheme); homepage chunks **12 / 1,181,927 bytes / 0 premium-phrase hits** (matches dev
  exactly; was 13 / 5.85 MB / 1 hit). Contracts held: premium API **401 + `private, no-store` +
  `x-cache: Error from cloudfront`**; public API **`public, max-age=300, s-maxage=3600`, Miss → Hit**
  (the cache split still correct at the edge); `_health` `{ok, topicCount:233}`; free set-1 still 200
  with its questions (no regression); `/privacy` `/terms` `/pricing` 200; `js.stripe.com` still absent
  from the prod homepage; `BILLING_DISABLED_ENVS=prod` still live in the Lambda. Pre-promotion local
  gates: unit **1413/1413**, `validate:content` 233 topics / 3765 questions, `audit:content` 0/0,
  `check:registry` ok. **SNS alert path proven, not just configured:** the subscription is CONFIRMED
  (`…:f121db63-5bd9-4eed-a789-dc0881e1b26d`, verified by CLI, not by the console's success page); a
  manual `set-alarm-state ALARM` on `iblearn-subscriptions-webhook-errors` published 1 message,
  **delivered 1, failed 0** (AWS/SNS `NumberOfNotificationsDelivered` / `Failed`); the alarm returned to
  OK on its own and the subscription survived the state churn.
Next: (1) **Re-opening sales** is now safe and is the one-line toggle: delete `BILLING_DISABLED_ENVS =
  "prod"` in `terraform/envs/prod/main.tf` and deploy — the gating it was waiting on is real. (2) Decide
  **DynamoDB PITR + deletion protection** (none exist on any of the 8 tables; the privacy notice states
  this as fact). (3) Premium Phase 2 throttling/attribution. (4) Cleanup: the stale "Deliberately NOT in
  this slice" block in `src/lib/subscriptions/http-handler.ts` (all three items shipped) and
  `STRIPE_INTEGRATION_TODO.md`'s "in the document head" claim. (5) Standing queue: illustrations 106
  (recounted: 106 of 233 topics have no illustration), traffic/SEO depth, content depth.
Notes: **The prior entry's `Next` was wrong on two counts and this session corrected them by
  measurement, not by reading:** prod was NOT on `0cce7de` (it was `aa9ff6a`), and it did NOT need the
  promotion for `/privacy` or the Stripe.js scoping — both were already live (`/privacy` 200; `main`
  already had `ensureStripeScript`; prod's homepage had no `js.stripe.com`). **Only the premium leak
  was actually outstanding.** Also worth keeping: `scripts/`-free probing is enough to falsify a
  "deployed" claim — `version.json` plus an anonymous `curl` of one premium page decided it. And the
  infra-vs-build split is why a tf-applying dev deploy silently prepared prod's CloudFront behaviours;
  that is convenient here and is the same mechanism that would make a dev-only terraform mistake reach
  prod, so treat `modules/site` changes as prod-affecting regardless of which branch triggers them.

---

## 2026-09-16 — Premium Phase 1b closed out: two UX-review passes, and the leak gate green
Git HEAD: `8dd867c` (develop, tree clean)
Done: **UX-review pass 1 = BLOCKED** with two P1s, both real and both fixed: the premium page had no
  `<h1>`, no breadcrumb and never named the course its copy referred to (the free set-1 control has
  all three) — every `PremiumPaperShell` branch now renders one shared `<Breadcrumbs … currentAsHeading>`;
  and the 401 card was the only sign-in prompt in the repo without a return path — now
  `loginHref(usePathname())`. P2s taken: `LockedFeature.children` is optional so a caller with nothing
  to preview renders no empty dimmed wrapper, and the metadata preview is a plain readable card
  (dimmed it measured ~1.7:1 **and** sat inside `aria-hidden`); one skeleton definition shaped like the
  runner's first screen; visible `role="status"` loading text instead of an sr-only region that mounts
  with its text and never flips `aria-busy`; `motion-safe:animate-pulse`; the `/mixed-review` Suspense
  fallback now matches the client's loading card class-for-class; weak mode retries once **unfiltered**
  when the filtered draw is refused (a stale id list used to 404 forever), which also makes the
  previously-dead "Could not build a weak-area review" copy reachable. **Pass 2 = OK with notes**, both
  P1s independently verified fixed, and its four "clean surface" P2s taken too: the 403 copy no longer
  advises signing out (the server reads the tier from the user's own record, so a just-upgraded user
  cannot get a 403 and the stale case needs a reload); the preview's lead line no longer repeats the h1;
  the error card gained a **Try again** button and status-agnostic copy (it was the last dead end and
  mislabelled every failure as a connection problem); the weak-fallback banner and the results subtitle
  no longer contradict each other; and the two URL-driven toggle sets in this change's blast radius
  (mixed-review modes, quiz difficulty chips) use `aria-current="page"` instead of `aria-pressed`,
  which `role=link` ignores.
Verified: **`audit:leaks` HARD 60 files → 0** and TIGHTENED green (1408 unit tests + `build:static` +
  `verify:sitemaps` 335/335 all re-run after the fixes: **1413/1413**, tsc clean, lint 29/0); e2e
  papers + mixed-review 8/8 and the full Desktop Chrome project at CI parity (`--workers=1`) **260
  passed / 0 failed**; **38 screenshots** in `ux-screenshots/content/` now cover every reachable state,
  including the four pass 1 could not see (401 / 403 / fetching / skeleton, captured by forging the
  `me()` response — the same shape as a production-issue reproduction) and the weak-fallback banner
  (seeded stale progress + a forced 404 on the filtered path). The chunks loaded by `index.html` are
  1.20 MB / 12 and the whole chunks directory is 1.85 MB (was 6.49 MB).
Next: (1) **promote `develop` → `main`** (prod is still on `0cce7de`): the e2e + static gates are green
  here, so the promotion is a ff-merge + push; it is what gives prod `/privacy`, the Stripe.js scoping
  AND the closed premium leak. (2) Then re-opening sales is the one-line toggle
  (`STRIPE_INTEGRATION_TODO.md` §8 item 8). (3) Standing queue: illustrations 106, traffic/SEO depth,
  content depth.
Notes: **waivers, recorded because UX_GUIDELINES requires it** — (a) the breadcrumb-as-h1 caps at
  `md:max-w-xs`, so a long "course + set" heading wraps on desktop with the chevron between the lines:
  pre-existing shared chrome, identical on the free control page, and changing it affects every
  breadcrumb surface → its own chrome-wide pass. (b) The skeleton's placeholders are below the 3:1
  non-text bar even after a one-step tone bump (decorative placeholder; the reviewer's alternative was
  an explicit waiver). (c) The mixed-review mode toggle is ~36px tall, under the 44px floor:
  pre-existing app-wide (`py-2` chips on the quiz too) → a consistent separate change. **A dev-only
  `SyntaxError: Unexpected end of JSON input` is logged for `page: '/papers'` during e2e runs** — every
  `JSON.parse` on that path is inside a `try`, all specs pass, and it is not attributable to this
  change; recorded as an observation rather than guessed at. The `me()`-forging capture technique is the
  cheap way to shoot session-dependent states (401/403) without dummy-auth env in the capture server.

---

## 2026-09-16 — Premium content Phase 1b (step 3+4): gated content API, and the leak gate is GREEN
Git HEAD: `91df58f` (develop, tree clean)
Done: **Step 3 — the content Lambda (10th)** and its two surfaces. New `src/lib/content/{types,
  http-handler,deps,dummy,dynamodb-storage}.ts`, `src/app/api/content/[[...slug]]/route.ts`,
  `lambda/content/`, `terraform/modules/content_api` (content BUNDLED at build time — 7.0 MB source /
  1.6 MB zip — so there is no content table and the IAM grant set is the smallest in the repo).
  `modules/site` gained THREE behaviours: `/api/content/premium/*` (caching DISABLED),
  `/api/content/public/*` (edge-cached) and `/api/content/*` (catch-all, so the `_health` probe cannot
  fall through to the feedback Lambda). **`GET /api/content/premium/papers/<course>/<set>`** = session +
  `exam-sets-full`, `private, no-store` (401 anonymous / 403 free / 404 unknown).
  **`GET /api/content/public/mixed-review/<seed>[/<topicIds>]`** = free topics only, edge-cached,
  per-IP budget on origin misses; the seed AND ids ride the PATH because the managed cache policy
  ignores query strings. `PremiumPaperShell` passes metadata only and fetches once entitlements
  resolve; `mixed-review-draw.ts` moved the draw server-side and the client's lazy chunk is gone.
  **Step 4:** `audit:leaks` now runs inside `build:static`, so both deploys carry the gate.
Verified: **`audit:leaks` HARD 60 files → 0, TIGHTENED green**; `index.html`'s chunks 1.20 MB / 12, and
  the whole chunks directory **6.49 MB → 1.85 MB**; unit **1408/1408** (30 new: content-handler
  contract incl. the 401/403/404 matrix and the per-IP budget, content-iam cache/ordering pins,
  premium-paper-shell states); tsc clean; lint **29 problems / 0 errors** (baseline held); terraform
  `fmt -check` + `validate` clean; `build:static` + `verify:sitemaps` 335/335; e2e papers +
  mixed-review specs updated (the premium-set e2e asserts the paper's own prose appears NOWHERE in the
  delivered page — its first version failed because the page's public description legitimately says
  "model answer", which is why it now probes the paper's text).
Next: (1) **UX-review pass on the two changed surfaces** (`/papers/<course>/<set>-2` shell states,
  `/mixed-review`) per AGENTS — screenshots + a fresh-context reviewer. (2) The full e2e suite + a
  `test:e2e:static` run before promoting. (3) Then re-opening sales is a one-line prod toggle
  (`STRIPE_INTEGRATION_TODO.md` §8 item 8) with the premium content now genuinely gated.
Notes: **`LockedFeature` could not express the server-403 state** — it re-reads the same stale client
  entitlements and would render the paper unlocked; the shell therefore has a separate "not included
  in your plan" card. The **premium/public cache-policy split is the one mistake that would leak paid
  content site-wide** (CloudFront serving mark schemes from cache), so `content-iam.test.ts` pins both
  the behaviour order and the policy ids. **Prod is still on `0cce7de`** — promote only after the e2e
  + static runs and the UX pass.

---

## 2026-09-16 — Premium content Phase 1a (steps 1–2): registry split + metadata threading
Git HEAD: `f7ab115` (develop, tree clean)
Done: **Step 1** (`5a7bbab`) `generate-registry.ts` also emits `registry.content.ts` (topic bodies) and
  `registry.papers.ts` (questions + mark schemes), both server-only; `getCourseTopics(topics, course)`
  became pure and generic over a new `TopicTaxonomy`, so `src/lib/courses.ts` no longer imports the
  registry. **Step 2** (`f7ab115`) `registry.ts` is now **metadata only** (`TopicMeta`/`SubjectMeta`/
  `PaperMeta` inlined literals, no JSON imports) + `npm run check:registry` staleness guard; composition
  moved behind `diagnostics/exams/ladder.server.ts` and `lib/question-sets.server.ts` with the composed
  arrays passed as **props** from the runner pages; study/quiz/flashcards/papers pass content as props;
  homepage, /progress, subject pages, `seo/*` and the tier hubs are metadata-only; `getCardStats` takes
  ids, `getDueTopics` takes `TopicMeta`; mixed review's draw moved to
  `src/app/mixed-review/build-mixed-review.ts`, reached by **dynamic import** only.
Verified: `build:static` + `verify:sitemaps` green (335/335 indexable, titles unique); unit
  **1381/1381**; tsc clean; lint **29 problems / 0 errors** (baseline); `validate:content` +
  `audit:content` 0/0; `check:registry` ok. **Measured win on a fresh build:** the chunks loaded by
  `index.html` went from a single 4.6 MB shared chunk carrying every topic and premium paper to
  **1.20 MB across 13 chunks with no topic content**; `audit:leaks` HARD fell 63 → **60 files, all
  premium paper pages, zero chunks** (TIGHTENED now green). The gate had two bugs a real build exposed
  — line-start-only windowing and window- instead of substring-subtraction, both of which made a
  free/premium shared sentence look like a leak; fixed and pinned in `tests/unit/audit-leaks.test.ts`.
Next: **Step 3 = Phase 1b** — content Lambda (`src/lib/content/{http-handler,deps,dummy}.ts`, Next
  route, `lambda/content/`, `terraform/modules/content_api`, both CloudFront behaviours with separate
  cache policies, `serve-static` map, `build-lambdas.sh` 9→10), premium shell + gated
  `GET /api/content/premium/papers/<course>/<set>` (this is what removes the remaining 60 files),
  mixed-review switched from the lazy chunk to `GET /api/content/public/mixed-review`, `_health`
  asserting `topicCount > 0`. Then **step 4**: wire `npm run audit:leaks` into CI once green.
Notes: **the premium shell deliberately did NOT ship in 1a** — a metadata-only premium page with no
  API would show a tease or a dead skeleton to an *entitled* subscriber, so the shell and its endpoint
  land together in 1b; **do not promote `main` before 1b then**, or prod loses premium set access.
  The mixed-review lazy chunk is temporary (1b replaces it) and is why the leak gate's TIGHTENED tier
  checks only the chunks `index.html` loads. `audit:leaks` needs a built `out/` and is **not wired into
  CI yet** on purpose.

---

## 2026-09-16 — PROD promoted to `aa9ff6a` and verified at the edge; premium-protection plan reviewed
Git HEAD: `e6e58bb` (develop, tree clean)
Done: ff-promoted `develop → main` (`0cce7de..aa9ff6a`, 11 commits — the legal pages, the Stripe.js
  scoping, the off-sale switch; direct ff push, no `gh` CLI locally). Also reviewed the new
  `docs/premium-content-protection-plan.md` and re-measured its §2 rather than trusting it.
Verified: prod `version.json` → `aa9ff6a` (38 polls, ~19 min); **`/privacy` 404 → 200** and `/terms`
  200, both with real `<h1>`; `/privacy` in `core.xml`; sitemap total **335** (core 29 / ks3 197 /
  igcse 16 / ibdp 20 / assessments 73); all `_health` probes `"ok":true`; homepage HTML contains
  **0** `js.stripe.com`; `verify-checkout-cookies.mjs --origin=https://octavlearning.com` PART A →
  "§12 holds". Off-sale intact after the apply: `BILLING_DISABLED_ENVS = "prod"` in the promoted
  terraform **and** live on the shared Lambda. Local: unit **1372/1372**, `validate:content` ✓,
  `audit:content` 0/0. Plan review reproduced: the 4.8 MB chunk is referenced by **858/886** pages
  incl. `/` and holds 21/28 of `math-y9-set-2`'s stem/markscheme/modelAnswer strings (the set's own
  `.html` + `.txt` hold the same); `study.html` (283 KB) does carry the notes, so the SEO funnel
  survives decision 3; quiz/flashcards/diagnostics/ladder HTML are **already** content-free shells
  (`useSearchParams` → the Suspense fallback is what prerenders).
Next: (1) **Decide Q1** — which phase re-opens prod sales (Phase 1 if the bar is "anonymous leak
  closed"; Phase 2/3 otherwise) — and write it into `STRIPE_INTEGRATION_TODO.md` §8 item 8. (2) Q2
  (free surfaces in Phase 1: props vs straight to the public API — props puts free questions into
  HTML/`.txt` on ~487 pages, which contradicts decision 3's letter) and **Q3** (Phase 3 buys only
  throttling: measured, the sole free surface with questions in HTML today is paper set 1 = 14
  indexable pages; consider edge rate-limiting instead of an API) are open. (3) Q4: §4.1 names only
  `courses.ts` — `exams/ladder/diagnostics/mixed-review/question-sets` are client-reachable registry
  consumers too and each needs a split decision. (4) Then **Phase 1a** (registry split + `TopicMeta`
  threading) with the escape-insensitive leak gate (§7) in the same commit. (5) USER: Terms+Privacy
  URLs into Stripe Checkout settings; Portal plan switching OFF; cancel stale Checkout Sessions.
  (6) Standing queue: illustrations 106, traffic/SEO depth, content depth.
Notes: **Q5 — the leak gate must strip backslashes on both sides** (a plain grep for a LaTeX-bearing
  string found 0 of 28 hits; after stripping, 21/28), and it should also fail if a chunk re-grows.
  The `/api/*` catch-all forwards any unknown `/api/…` path to the feedback Lambda, which answers
  `200 {"configured":true}` — so every `_health` probe must keep grepping for a body field the wrong
  Lambda cannot produce (CI already does: `"ok":true`); the content API's probe should assert
  `topicCount > 0` for the same reason.

---

## 2026-09-16 — Premium content protection: decisions taken, design fixed, measurements corrected
Git HEAD: `71b6fe6` (feature/server-side-rendering, dirty — docs only)
Done: rewrote `docs/premium-content-protection-plan.md` from the 2026-09-14 intention note into a
  DECISION RECORD (§1 six decisions, §4 target design, §5 phases 1–3, §6 gotchas, §7 gates). Chosen:
  keep the static export + session-gated content API (no per-request SSR — same ceiling, fraction of
  the cost); only study/notes pages stay prerendered with content; premium JSON bundled into a new
  content Lambda; free content edge-cached with per-IP budget on origin misses; SW caches free only.
  Re-measured everything against a fresh `build:static` — the previous `out/` was from 2026-08-23 and
  its counts were wrong. **The leak is bigger than the old note recorded: one 5.1 MB chunk
  (`0r3e9qb8mo18-.js`) is loaded by 858 of 886 pages *including the homepage* and carries complete
  premium papers (stem + markscheme + modelAnswer for `math-y9-set-2`).** Root cause: `registry.ts`
  is one eager module (233 static JSON imports, module-scope `subjects`/`papers` → nothing tree-shakes).
Verified: `npm run build:static` green — **334 indexable / 550 noindex**, `verify:sitemaps` ok; all
  figures in the doc re-taken from that build. No unit/e2e run (no code changed).
Next: Phase 1, in two independently testable halves — (a) the registry split (`registry.meta.ts`
  client-safe vs `registry.content.ts` server-only) + threading `TopicMeta` through client surfaces,
  which is mechanical and invisible; then (b) the premium shell + gated `/api/content/premium/*`
  endpoint. Decide whether both land in one session. Phase 2 = premium throttling/attribution;
  Phase 3 = the free bank leaves the HTML too.
Notes: measurement trap that produced a false "clean" twice — grepping a LaTeX-bearing string from
  parsed JSON misses in bundles (`\\dfrac` in source vs `\dfrac` in Python); strip backslashes from
  both sides or search an ASCII-only phrase. Phase 3 is what makes mock exams / ladder 3–5 genuinely
  non-derivable; today both are `buildQuestionSet` samples of the FREE bank with published seeds.
  Accepted residual exposure: an entitled subscriber can copy what they receive.

## 2026-09-15 — PROD taken off sale: `BILLING_DISABLED_ENVS=prod`
Git HEAD: `6477e83` (develop, tree dirty)
Done: Production is closed to **new** subscriptions while the legal text is polished and
  premium content moves server-side (the owner's call — prod went live with real payments the
  same morning). Mechanism: **`BILLING_DISABLED_ENVS = "prod"`** in the subscriptions Lambda
  env (`terraform/envs/prod/main.tf`) plus a pure `billingDisabled(req, disabledEnvs)`
  (`subscriptions/types.ts`) keyed off the SAME CloudFront `X-Octav-Env` marker as key
  selection — because ONE Lambda serves both distributions. Exactly two gates:
  `handleCheckoutPost` → 503 `billing_disabled` (placed before `beginStripeCall`, so a closed
  environment cannot burn the user's session budget) and `handleStatusGet` →
  `billingAvailable: false`, which is what makes the UI hide the plans. `BillingPanel` loads
  Stripe.js only when `status.billingAvailable` is true (a closed env therefore sets no
  `__stripe_mid`, keeping privacy §12 true there), reuses the existing "Premium is coming
  soon" branch, and **the subscribed branch was moved ABOVE the closed-environment branch** —
  a review finding, see below. Docs: `AGENTS.md`, `STRIPE_INTEGRATION_TODO.md` §8 item 8 (the
  explicit re-open checklist), and the terraform comment ("delete this line and deploy").
Verified: unit **1372/1372**, tsc clean, lint 29/0, **billing e2e 4/4** (billing is ENABLED
  there, which is what proves the unset default end-to-end), `terraform validate` +
  `fmt -check` clean. Fresh-context review verdict: **"OK with notes — no P0"**; it
  independently confirmed that no path through our API or the prod marker reaches
  `createCheckoutSession` (checkout is the only session creator, it is gated before budget, the
  marker is CloudFront-overwritten on both distributions, and the repo references no Payment
  Link) and that the prod smoke stays green (it asserts `_health`, the live signed webhook
  probe, `version.json` and www→301 — none of which needs a checkout).
Findings, fixed or handed over: (1) **P1, fixed** — the first version early-returned on
  `!billingAvailable` BEFORE the subscribed branch, so an existing prod subscriber would have
  seen "Your Premium access is active." with no plan, renewal date, card line or **Manage
  billing** button: it would have taken away the Portal the ungated design deliberately kept
  for them. Reordered (block move, not a loosened `if` — the loose variant would hand plan
  buttons to a *lapsed* user and reload Stripe.js on click) and pinned by a new test.
  (2) **P2, fixed** — the switch's third label was undocumented: a marker-less request (local
  dev, e2e, the Next routes) is `local`, so `BILLING_DISABLED_ENVS=dev` does NOT cover
  `next dev`; documented and pinned by a test. (3) **A gate caught a real interaction:**
  `terraform fmt` re-aligned the env map (my comment split the `=` alignment group) and
  `tests/unit/subscriptions-iam.test.ts` pinned that exact padding — assertions made
  whitespace-tolerant (fmt owns the alignment) and extended with a tripwire for
  `BILLING_DISABLED_ENVS = "prod"`, so removing the off-sale line is a deliberate act.
  (4) **Handed to the operator, Stripe-side and unreachable from the repo:** Checkout Sessions
  created during today's live window stay completable for their lifetime (~24h) — cancel any
  open ones; a live **Payment Link** would bypass this switch entirely (none referenced in the
  repo, only the Dashboard can confirm); and Customer-Portal **plan switching must stay OFF**,
  or the Portal becomes a second route to a new subscription.
**Verified AFTER the deploy** (`310a957`, dev serving it): the switch is live on the shared
  Lambda — `aws lambda get-function-configuration` reports `BILLING_DISABLED_ENVS = 'prod'` (only
  that key was read; the other 9 were not printed) — and BOTH origins still answer
  `{"ok":true}` on `/api/subscriptions/_health`, which is the evidence that the live keys are
  intact and that we are choosing not to sell rather than having lost them. The legal pages are
  live on dev (`/terms` 200, `/privacy` 200, in `core.xml`, footer links both, and a leak sweep of
  the deployed HTML finds none). **Prod's static build is still `0cce7de`**, so prod has no
  `/privacy` yet (404) and **still sets `__stripe_mid`/`__stripe_sid` on the homepage** — measured
  with `verify-checkout-cookies.mjs --origin=https://octavlearning.com`, whose verdict for that
  origin is literally "§12 is FALSE for pages with no billing panel" while dev's is clean. That is
  the pre-scoping build, not a regression.
Next: (1) **promote to `main`** — the off-sale state is already applied (the dev deploy touched the
  ONE shared Lambda), but prod needs the promotion to get `/privacy`, the new `/terms`, and the
  Stripe.js scoping that stops the homepage cookies above. (2) USER: the three Dashboard checks
  in the notes. (3) Then the polish this buys time for: counsel on the published positions, the
  three unmet obligations in the documents' checklists, and premium content server-side
  (`docs/premium-content-protection-plan.md`). (4) Re-open only via `STRIPE_INTEGRATION_TODO.md`
  §8 item 8. (5) Standing queue: illustrations 106, traffic/SEO depth, content depth.
Notes: **what the switch deliberately does NOT do matters for anyone tempted to "simplify" it.**
  Blanking the `_LIVE` keys was rejected: one Lambda serves both distributions, so dev would go
  down with prod and the deploy's key-set gates (`_health` for the prod marker, the live
  webhook probe) would go red — the very gates that catch a lost key set. Routing the switch
  through `resolveStripeMode` was rejected too, because that seam also feeds the WEBHOOK: prod
  would stop verifying real Stripe signatures (silently dropping a cancellation for anyone who
  did subscribe) and the live probe would fail. So the **webhook and the Portal stay live on the
  real keys** — new sales stop, existing subscribers can still cancel, real events still land.
  Prod's *UI* self-corrects from `GET /status` with no rebuild needed; the bundle prod serves
  today still injects Stripe.js on every page (it is the pre-scoping build), so prod only
  becomes cookie-free on the next promotion to `main`.

---

## 2026-09-15 — Legal pages live: `/privacy` created, `/terms` replaced (and the first review blocked them)
Git HEAD: `91bbe9d` (develop, tree dirty)
Done: Published both documents as real pages: `src/app/privacy/page.tsx` (**new** — the site had
  **no** privacy notice while PROD has been taking real payments since that morning) and `/terms`
  rewritten from the 53-line four-section page. Both render the reviewed markdown
  (`docs/*.md`) verbatim through `src/components/LegalDocument.tsx` — one source of truth, so what
  a lawyer reads is what ships — with `legalBody()` stripping the internal preamble and checklist;
  footer links both pages; `/privacy` added to `coreEntries()`; the throwaway preview routes and
  draft renderer deleted (`/preview/*` now 404s). **All 11 drafted open items resolved for
  publication:** 9 by drafting (30-day price-change notice; liability cap published as drafted; HK
  law + consumer carve-out; §4.5 keeps Stripe's documented facts without my legal
  characterisation; privacy §5.4/§12 facts kept) and 2 by decision — **§5.5 now honours the 14-day
  withdrawal right in full** instead of claiming a consent step nothing performs, and **the Art 27
  representative is omitted rather than claimed**. Two flags became facts: **§9 states there is no
  backup/PITR at all** (verified: no `point_in_time_recovery` and no AWS Backup plan on any
  application table) and §8 names only instruments that exist (Resend SCCs; Stripe DPA + Data
  Transfers Addendum + EU–US DPF; AWS DPA) while saying plainly the PRC AI-marking transfer has
  none.
Verified: unit **1369/1369**, tsc clean, lint **29 problems / 0 errors** (the pre-existing count,
  unchanged); `build:static` + `verify:sitemaps` → *"verify ok: 335 sitemap URLs all live +
  indexable; 335 indexable pages all submitted, titles unique; 550 noindex excluded"* (334→335 is
  `/privacy`); both pages prerender (`out/privacy.html` 138KB, `out/terms.html` 107KB) and
  `/privacy` is in `core.xml`. **CORRECTION (same session, after the push): the first CI run for
  this work (`6477e83`) FAILED** — `e2e` on all three devices, because
  `tests/e2e/app.spec.ts` pinned the pre-2026-09-15 `/terms` sentences VERBATIM
  (`/may not be scraped, harvested/i` and `/not endorsed by or affiliated with…/`). The published
  Terms state those same rules in different words, so the assertions now match the RULES
  (scraping/harvesting, AI-training, non-affiliation) instead of one sentence of them, with a new
  test that the footer links to `/privacy` — and the lesson is recorded: replacing a page's copy
  turns any copy-pinned e2e test into a deploy blocker, and **`billing.spec.ts` alone was green, so
  only the FULL suite would have caught it.** The "billing e2e 4/4" line above is true but was an
  incomplete gate — the full run is what the deploy uses. **The first UX review BLOCKED with four P1 copy defects** — two
  literal `(link)` placeholders live on `/terms`, plus an internal `DPIA`/`checklist item 2`
  sentence and a maintainer runbook in `/privacy` §12 — and two same-class P2s (`checklist item 4`,
  an "open item" aside). All fixed; the runbook **moved** into the internal checklist (privacy item
  13); a copy-hygiene item added to the Terms checklist (item 12); `tests/unit/legal-pages.test.tsx`
  extended to fail on that whole class. **Rewriting §5.5 briefly introduced a fresh false claim**
  ("the marking screen tells you…") — caught by grepping the UI *before* publishing, and replaced
  with what the marking call actually sends (question, markscheme, model answer, answer text, no
  identity: `src/lib/feedback/openai-compatible.ts`); the absent in-app note is now a recorded
  to-do. **Two tables overflowed 375px, not the one the reviewer estimated** (measured: §7
  processors 399/343, §12 cookies 413/343 — the last column was unreachable without a swipe):
  cookies is now 4 columns, the processors code span is gone, `code` spans are `break-words`, and
  all six tables measure 343/343 with no page-level horizontal scroll. Renderer defects found by the
  capture and the review: headings were styled `<p>`s so the published pages had **no `h1`/`h2` at
  all** (the capture's `getByRole('heading')` wait is what caught it), `h2` too flat for a 7,700px
  document (`text-lg mt-8`), `space-y-3`≈line-height (`space-y-4`), and an orphan trailing `<hr>` on
  every legal page. Second review pass on the corrected pages: **OK with notes** — all four P1s
  independently verified fixed (each reproduced), and it found two more residues of the same
  class. **Both taken:** §5.4's published heading carried "(decided 2026-09-15)", and the bold
  branch did not recurse, so `**Set only on `/pricing` …**` rendered literal backticks — the
  recursion had to instantiate the regex PER CALL, because a shared module-level `/g` regex has
  its `lastIndex` clobbered by the inner call (the reviewer's one-line suggestion would have
  introduced silent text loss). Closing that exposed a third case the new `'`'` needle caught:
  the statement descriptor `LINK.COM*` is a code span **containing an asterisk** wrapped in bold,
  which `**([^*]+)**` cannot span — fixed in the copy and documented as a parser limitation.
  Also taken from the same pass: §4.4 stated the price-change rule twice (the first time without
  the 30-day minimum); the h2 `mt-8` was **dead code** (`space-y-4` outranks it — specificity
  0,3,0 vs 0,1,0) so section breaks now come from `pt-4`; and the `break-words` comment overstated
  the property (it cannot reduce min-content width — cutting the table to four columns is what
  fixed the overflow). Guard needles added: `'`'`, `'decided 2026'`, `'**'`, and a failure now
  reports *where* it found the leak. **Final local gates: unit 1369/1369, tsc clean, lint 29
  problems / 0 errors, `build:static` + `verify:sitemaps` green (335 indexable, titles unique),
  10 fresh artefacts.** **A third review pass was NOT run** — the changes since the second pass
  are copy edits plus one CSS class, checked mechanically instead (0 backticks, 0 stray `**`,
  h2 padding-top 16px computed, 0 overflowing tables on either page). That is stronger evidence
  than a screenshot for these specific claims, but it is not a fresh reviewer's eyes and should
  not be recorded as one.
Next: (1) push → `deploy-dev`, then confirm `/privacy` is live and in the sitemap at the edge.
  (2) USER: put the Terms + Privacy URLs in **Stripe → Settings → Checkout** (pre-contractual
  information belongs at checkout — a Dashboard setting, no code) and consider a signup-screen
  link (the footer already shows both there). (3) Counsel still owed: the liability cap, governing
  law, §4.5's characterisation, the 30-day notice — **the published text carries positions counsel
  has not seen**, which was the deliberate trade for closing the Art 13 gap while payments are
  live. (4) Unmet obligations now tracked in the documents' own checklists: EU/UK Art 27
  representative, a DPA with the PRC AI provider, the in-app "no personal details" note, the DPIA.
  (5) Ops call: enable DynamoDB PITR — today a bad write has no recovery path, and §9 says so
  publicly. (6) Standing queue: illustrations 106, traffic/SEO depth, content depth.
Notes: the documents are now the *published* source of truth, so a copy edit there ships to users:
  re-run the gates (`npm test` covers the clause-loss and internal-register classes) and
  `node scripts/capture-legal-ux.mjs` (it accepts `--base=` to reuse a running dev server, because
  Next 16 refuses a second one for the same directory). The interim `...-draft.md` filenames are
  kept on purpose — the preamble flags them as published and the checklist is the work queue.

---

## 2026-09-15 — Stripe.js scoped out of the root layout (the cookie leak closed)
Git HEAD: `ce96290` (develop, tree dirty)
Done: `src/app/layout.tsx` no longer carries the `js.stripe.com` script. `ensureStripeScript()`
  in `src/components/BillingPanel.tsx` injects it instead (idempotent, still from Stripe's own
  domain — PCI), called from a `useEffect` at panel mount and from `whenStripeReady()`, so
  Stripe.js now loads on `/pricing` + `/account` only. **Gated on `PUBLISHABLE_KEY`**: with no
  key the panel follows the dummy's hosted URL and never uses Stripe.js, so loading it would be
  a third-party request *plus* Stripe's device cookies for nothing — found while writing the
  test, not in review. Guards: `scripts/verify-checkout-cookies.mjs` part B now **fails** if a
  page with no billing panel sets a `__stripe` cookie, or if `/account` stops loading it; and
  `tests/unit/billing-panel.test.tsx` gained a case (no key → no script; called twice → exactly
  one). Docs in the same change: privacy §12 table + claims + checklist item 8, `AGENTS.md`,
  `STRIPE_INTEGRATION_TODO.md` §8 (closed), and 2 stale comments a reviewer caught.
Verified: tsc clean; **unit 1356/1356** (billing-panel 17/17 incl. the new guard); **billing e2e
  4/4** (`billing.spec.ts`, Desktop Chrome, incl. the keyless hosted-URL path); **`npm run lint`
  29 problems / 0 errors — the pre-existing count, unchanged**;
  `node scripts/check-embedded-checkout.mjs` PASS (real test-mode session, `client_secret=true`,
  one `js.stripe.com` iframe mounted, checkout rendered); `verify-checkout-cookies.mjs` part B:
  `/` **no Stripe cookies**, `/pricing` + `/account` yes, mounting the checkout adds no further
  first-party cookie. **UX review** — fresh-context `reviewer`, 44 screenshots (every billing
  state × mobile/tablet/desktop × light/dark) against `docs/UX_GUIDELINES.md`: *"OK with notes"*,
  **no UX defect in the changed surfaces**. **Deployed-origin confirmation:** once `deploy-dev`
  served `0d4f3e2`, part A against `dev.octavlearning.com` shows `/pricing` carrying
  `__stripe_mid`/`__stripe_sid` and `/` carrying **none** — §12 holds at the edge, not just
  locally. Part A's own verdict line was stale (it judged the *homepage* by comparing
  blocked-vs-allowed on `/pricing`, so it still printed the retired "FALSE and must be
  rewritten" conclusion); it now reports the homepage explicitly.
Findings, fixed or waived: (1) stale comments in `BillingPanel` ("loaded in the root layout") and
  in the guard script — **fixed**; (2) "the invariant has no automated test" — **already fixed
  mid-review** (the guard test landed while the reviewer was reading the file; they flagged the
  concurrency themselves); (3) **waived**: the checkout container is empty for the SDK's resolve
  window (≤5s, bounded by `whenStripeReady`, exits to a message + Cancel) — pre-existing, and this
  change's delta is only when the download *starts*, which the eager mount-load restores; a
  spinner/live region is a visual change that needs its own UX pass, so it is a follow-up, not a
  rider; (4) **waived**: the fixed "?" pill appears inside the tablet element-scoped crops — a
  screenshot crop boundary, not layout overlap.
Next: (1) promote to `main` when convenient — DEV is green on `0d4f3e2` and PROD is still on the
  pre-scoping build. (2) Publish `/privacy` before `/terms`; the four counsel items stand. (3) The
  waived empty-box window (aria-busy/live region) as its own small ticket. (4) Standing queue:
  illustrations 106, traffic/SEO depth, content depth.
Notes: the UX screenshots were captured **before** the `PUBLISHABLE_KEY` gate landed — inert for
  them, because `capture-billing-ux.mjs` sets a `pk_test_…` placeholder, so injection still
  happens and the gate is pixel-invisible. Privacy §12 is now a claim the code enforces: re-run
  the guard script after any payments, analytics or script-tag change.

---

## 2026-09-15 — Cookie claim measured and rewritten; operator details filled in
Git HEAD: `d117f6a` (develop, tree dirty)
Done: (1) **New check `scripts/verify-checkout-cookies.mjs`** — drives a real Chromium against
  the live origin with `js.stripe.com` blocked vs allowed and against a local server with a real
  test-mode checkout mounted, printing `document.cookie` + the full cookie jar at each step.
  (2) **Privacy §12 rewritten around the measurement — the draft's claim was FALSE.** Measured
  on `dev.octavlearning.com` 2026-09-15: signed out with Stripe.js blocked the site sets **no
  cookies at all**; once Stripe.js loads, `__stripe_mid` (12 months) and `__stripe_sid` (30 min)
  are set **on our own domain on every page — the homepage included**, not only at checkout;
  our own `octav_session` is confirmed `HttpOnly; SameSite=Lax; Secure` (30 days); mounting the
  embedded checkout adds **no** further first-party cookie, only third-party ones inside Stripe's
  iframe (`m@m.stripe.com`, plus hCaptcha `__cf_bm`/`hmt_id`/`__cflb`). §12 now carries the
  cookie table, the third-party disclosure and the re-check command. (3) Operator details filled
  in: **Octav Learning**, **Central, Hong Kong**. (4) Privacy checklist item 8 marked done with
  the follow-up it implies: scope the Stripe.js `<script>` in `src/app/layout.tsx` to `/pricing`
  + `/account` so those cookies stop appearing site-wide — that makes the strictly-necessary
  argument much stronger and §12 simpler.
Verified: the measurement itself is the verification (exit 0; artefacts in
  `ux-screenshots/checkout-cookies/`, gitignored). First run **failed honestly**: `waitUntil:
  'networkidle'` never fires on this PWA (service worker + analytics beacons), so step 2 timed
  out — the script now lands on `domcontentloaded` + a fixed settle window, with the reason
  recorded in a comment. Docs-only change beyond the new script, so no other gate re-run.
Next: (1) USER — decide the Stripe.js scoping (one script tag) before publishing §12; the
  cookie table must then be re-measured. (2) Publish `/privacy` before `/terms`. (3) The four
  open counsel items (liability cap, governing law, withdrawal-consent mechanism, transfer
  instruments) + the DPIA + the Art 27 representative. (4) Sole-proprietor caveats now recorded
  in both docs: the trading name is not the legal person, and "Central, Hong Kong" is not a
  deliverable address. (5) Standing queue: illustrations 106, traffic/SEO depth, content depth.
Notes: **`/usr/bin/git` is broken in this environment** — `xcode-select` points at
  `/Applications/Xcode.app` whose licence was never accepted, so the shim dies with a licence
  error on every call (`git --version` included). Work around it with
  `/Library/Developer/CommandLineTools/usr/bin/git`, or fix it with `sudo xcodebuild -license`
  (or `sudo xcode-select -s /Library/Developer/CommandLineTools`).

---

## 2026-09-15 — Legal docs: the four decisions applied, seller-of-record answered, one claim failed
Git HEAD: `e43f42c` (develop, tree dirty)
Done: Both documents existed already (previous session); this session applied the four
  decisions and folded in newly-established facts. `docs/terms-of-use-draft.md` 454→518
  lines, `docs/privacy-notice-draft.md` →426. **Decisions:** contracting party = **a sole
  proprietor in Hong Kong** (individual trading as Octav Learning, to be replaced by a HK
  limited company once revenue justifies it — §1/§15.3 now say so); **refunds** = refund on
  request within 14 days of a renewal; **age** = accounts 16+ or parent/guardian-held, with
  **no signup age gate** (stated honestly in both docs rather than implied); **withdrawal
  right** = collect express consent at checkout. **Seller of record answered from Stripe's own
  docs, not inferred** (`docs.stripe.com/payments/managed-payments/how-it-works`, read today):
  the customer transacts with **Link**, purchases show as “Sold through Link”, the statement
  reads `LINK.COM* …`, Stripe owns payment support / refunds / disputes / fraud / the tax
  filing, and a customer can cancel or erase via link.com — which rewrote Terms §4.3/§4.5/§5.1/
  §5.4/§9/§11, Privacy §7/§9. Also found: the checkout footer takes a **custom ToS + privacy
  URL from Checkout settings** — a Dashboard setting, so the checkout links need no code.
  `.gitignore`: `/.pi/tasks/` → **`/.pi/`** (that is why `?? .pi/delegate/` kept appearing).
  Newly required *because* the controller is an individual in HK: **GDPR Art 27 + UK GDPR
  Art 27 representatives** (none appointed — a real task, now Privacy checklist item 10), and
  the **PRC transfer of children's free-text answers** (DeepSeek) called out as the most
  sensitive transfer.
Verified: **re-ran the documents' own checklist item 5 — every factual claim against the code
  — and all but one hold**: 30/1000 AI quotas (`features.ts`), 14-day trial
  (`STRIPE_TRIAL_DAYS`), free split = 1 paper set/course + ladder 1–2 (`exam-access.ts`),
  TTLs 90d/400d analytics, 365d contact, leaderboard week-end +14d, 40d AI-mark bucket, 30d
  sessions, cookie `HttpOnly; SameSite=Lax; Secure` (`auth/session.ts`), the three
  `localStorage` keys. **One FAILED: Privacy §12's “we use one essential cookie”.** Stripe.js
  is loaded from `js.stripe.com` on **every page** (`src/app/layout.tsx:93`) and Stripe
  documents `__stripe_mid`/`__stripe_sid` fraud-prevention cookies set on the merchant's own
  domain; nothing in the repo has ever read `document.cookie`, so the claim is untested. §12
  now carries a must-not-publish-as-is flag plus the exact verification method (real browser +
  real checkout, `document.cookie` before/during/after, reconciled against the Stripe.js/Link
  traffic). Cross-reference audit of **every** “checklist item N” pointer after renumbering:
  four were stale, all fixed. Placeholder sweep: only the operator's four facts remain
  (`FULL LEGAL NAME`, `BUSINESS ADDRESS`, `EFFECTIVE DATE`/`LAST UPDATED`). **No `src/` change,
  so no gate was re-run** (validate:content / audit / vitest / e2e unaffected — stated, not
  implied).
Next: (1) USER — the four facts, then `/privacy` + the real `/terms` can be built as pages.
  (2) **Publish the privacy notice before the T&C** — it is the live Art 13 gap and only §5 and
  §8 genuinely need counsel; the T&C's liability cap and governing law can wait. (3) Counsel:
  liability cap (§11.3, bigger now that assets are personal), governing law (§14), the
  withdrawal-consent mechanism, and the transfer instruments. (4) Verify the cookies (Privacy
  item 8) and implement the checkout consent (Terms item 4) — §5.5 is not true of the live
  Service until then, and PROD takes real payments as of today. (5) DPIA (Privacy item 2) and
  the Art 27 representative (item 10). (6) Standing queue: illustrations 106, traffic/SEO
  depth, content depth.
Notes: **The Terms §11.3 cap now protects an individual's personal assets**, which is the
  strongest argument for pulling incorporation earlier than “once revenue justifies it” — noted
  in both checklists. The `[[ ]]` placeholders that remain are deliberate (set at publication),
  not oversights; `.pi/` is ignored from this commit so the tree is clean. Both documents are
  still **drafts and unpublished** — `/terms` still serves the old short page and `/privacy`
  does not exist.

---

## 2026-09-15 — Stripe go-live: `develop` → `main` promoted, live checkout in PROD
Git HEAD: `0cce7de` (develop, tree dirty)
Done: Fast-forwarded `main` to the DEV-verified `0cce7de` (`git push origin develop:main` →
  `ef98615..0cce7de`; develop was 26 ahead / 0 behind, so no merge commit and no divergence).
  PROD now serves the E4 billing UI + embedded Checkout built against the LIVE publishable
  key. No `src/` change this session — the promotion was the whole change.
Verified: main CI run **34966273243** for `0cce7de` → **success** (Semgrep, OSV, build-and-test,
  validate:illustrations, e2e iPhone SE/iPad Pro/Desktop Chrome, **deploy-prod** success,
  `deploy-dev` skipped). That job carries the `pk_live_` prefix assert, `_health` demanding
  the LIVE key set for `X-Octav-Env: prod`, the signed **live** webhook probe
  (`STRIPE_PROBE_MODE=live`: live price ids exist AND carry `txcd_20060058`, plus real
  delivery through CloudFront into verification + the ledger write), www→apex 301 and
  `verify:seo:live --all`. Independently, from the edge: `/version.json` =
  `{"id":"0cce7de"}` (poll 40 of a bounded watcher), `_health` → `{"ok":true}`, unsigned
  `POST /api/subscriptions` → 400, www → 301. The precondition (live-price check) had already
  passed in the DEV deploy of this same commit — `checkPrices()` iterates TEST *and* LIVE
  unconditionally, so a live typo reds `develop` before `main` is touched.
Next: (1) USER — click the SNS confirmation: `iblearn-subscriptions-alerts` →
  yong.ouyang@gmail.com was `PendingConfirmation` this session (`aws sns list-subscriptions`),
  so the webhook-failure alarm is armed but reaches nobody. (2) USER — confirm the live-mode
  endpoint targets `https://octavlearning.com/api/subscriptions` with the 7 events. (3) USER —
  the real-card click-through (checklist item 7's second half): charge lands in live mode,
  `tier` flips to `premium`, `GET /api/subscriptions/status` reports plan/status, then cancel +
  refund and exercise the `trial_will_end` email. (4) Unpublished legal drafts (`/privacy`
  absent, `/terms` still the old short page) — live money now sits behind that gap. (5) Standing
  queue: illustrations 106, traffic/SEO depth, content depth.
Notes: `.env.local` carries only the `_TEST` key set, so the LIVE secret/webhook secret exist
  **only** in the repo secret — the live probe is verifiable via CI, never locally. PROD stops
  failing closed from today: real cards can be charged. `.pi/` is untracked and not gitignored
  (agent session state) — decide whether to ignore it.

---

## 2026-09-14 — Legal drafts (T&C + privacy notice) and the premium-content-protection intention note
Git HEAD: `0cce7de` (develop, tree dirty)
Done: Three NEW docs, no code/site change (the user asked for documentation only; nothing
  was wired into `src/`). (1) `docs/terms-of-use-draft.md` — subscription-ready T&C:
  accounts/child profiles, free-vs-premium split, 14-day trial + auto-renewal + price
  changes, Stripe payment handling, cancel-at-period-end + refund policy, a §6 acceptable
  use list (anti-scraping / anti-bulk-download / no-paywall-circumvention / no AI
  training), IP + licence grant, educational-resource disclaimers, liability cap, HK
  governing law with a consumer carve-out. (2) `docs/privacy-notice-draft.md` — full
  notice written from the ACTUAL implementation (fields, processes, retention TTLs cited
  with file paths): data categories, UK/EU lawful bases, a dedicated children's section,
  processor table (AWS ap-east-1, Resend, Stripe, the AI-marking provider, Cloudflare,
  IndexNow), international transfers, retention, rights, the single essential cookie.
  (3) `docs/premium-content-protection-plan.md` — intention only: measured exposure,
  the honest ceiling, options A–D, open questions. Both legal docs carry `[[ ]]`
  placeholders and a "before publication" checklist; **they are drafts, not legal advice,
  and are NOT published** — `/terms` still serves the old short page and `/privacy` does
  not exist.
Verified: docs-only — no gate run (nothing under `src/`, `public/`, `terraform/` or
  `tests/` was touched, so validate:content / audit / vitest / e2e are unaffected).
  Measured facts used in the protection note WERE verified against `out/`:
  `grep -c markscheme out/papers/math-y9/math-y9-set-2.html` → 8 (a premium set-2 page is
  a public 48KB static file with its markschemes), and the same data is in
  `out/_next/static/chunks/*.js`; 886 prerendered HTML files.
Next: (1) user's own queue: finish the STRIPE_ENV / post-dev-deploy smoke fix, then the
  real-card click-through. (2) Legal review of the two drafts; the blocking decisions are
  seller-of-record under Managed Payments, age-gate/parental-consent model, statutory
  withdrawal handling, and the transfer mechanism — all listed in the checklists. (3)
  Publishing means replacing `src/app/terms/page.tsx` and adding `/privacy` + a footer
  link (currently only `/terms` is linked). (4) Premium protection: decide Option A
  (session-gated premium payloads) vs B (SSR) in a future session — no work started.
Notes: **A privacy policy is a live legal gap**: the site collects emails, children's
  profile names and study records today, and sends free-text answers to a third-party AI
  provider, with NO privacy notice anywhere on the site. Scope of the notes: the two
  checklists are the work queue, not commentary — read them before editing the drafts.
  The protection note records the strategic tension to settle first: locking down FREE
  content contradicts the SEO funnel strategy that `entitlement-policy.md` deliberately
  chose.

---

## 2026-09-14 — "Did I load the latest build?" — deploy identity, a real update signal, and a force refresh
Git HEAD: `b746d88` (develop, tree dirty)
Done: The user asked how to force-refresh DEV/PROD on an iPhone and how to tell whether a
  stale PWA was loaded. Root cause of the confusion: `UpdateToast` only watched for a
  WAITING SERVICE WORKER, and `sw.js` never changes per deploy (CACHE_VERSION is bumped
  only when the caching strategy changes), so after every content deploy the app was
  silent while the SW served the OLD html from its cache first (stale-while-revalidate).
  Three changes: (1) `build-static.sh` writes `out/version.json` (`{id:<git short sha>
  [,builtAt]}`, from `git rev-parse --short HEAD`) AND exports the same id as
  `NEXT_PUBLIC_BUILD_ID`, which Next inlines — so the browser knows what it is RUNNING and
  one small fetch says what is DEPLOYED. (2) `UpdateToast` gained that second signal
  (checked on mount + `visibilitychange`, because iOS resumes the PWA rather than
  reloading) and its Refresh now clears **Cache Storage** before reloading — a plain
  reload would replay the old build, since the SW answers navigations from its cache.
  (3) BOTH deploy smoke blocks assert `$SITE_URL/version.json` matches the commit being
  deployed, so "the sync/invalidation did not land this build" is a red deploy within
  seconds instead of a mystery on a phone.
Verified: vitest **1356/1356** (122 files; +4 build-change cases in pwa-update-toast),
  tsc clean, eslint 0 errors (29 pre-existing warnings); `build:static` produced
  `out/version.json` = `{"id":"b746d88"}` with `"b746d88"` present in the emitted chunk
  (the inlined id) and equal to git HEAD; the new smoke line was extracted and RUN — green
  against a served `out/`, RED today against dev.octavlearning.com (`404` — the file ships
  with the next build); `ci.yml` re-parsed with `yaml` (both jobs carry the assert) and both
  smoke blocks pass `bash -n`; pwa e2e (static export, `E2E_STATIC=1 E2E_PROD=1`) **6/6**
  including the new "a new deploy is surfaced even though sw.js never changes" case, and
  the negative proof (check disabled) makes that same case FAIL.
Next: (1) push — the first deploy after this one ships `version.json`, so the smoke assert
  turns green and the toast starts telling you when you are stale. (2) USER: promote to
  `main` once the live-price check is clean, then the real-card click-through. (3) Standing
  queue: illustrations 106, traffic/SEO depth, content depth.
Notes: **Force-refresh recipes for the operator's iPhone (no code needed):** in the
  installed PWA there is no reload button — swipe up to kill it and reopen TWICE (the first
  load revalidates the SW cache, the second shows the new build), or with the toast in place
  just tap **Refresh**. In Safari: Settings → Safari → Advanced → Website Data → search the
  domain → delete (the only way to clear an installed SW). To check what is deployed from a
  computer: `curl -s https://dev.octavlearning.com/version.json` vs `git log -1 --format=%h`.
  The version fetch uses `?t=<now>` + `cache: 'no-store'` because CloudFront serves `out/`
  objects with a 300s TTL — a bare `/version.json` would be up to 5 minutes stale.

---

## 2026-09-14 — Live promotion wiring: the three deferred gates land with the LIVE keys
Git HEAD: `aee1c7e` (develop, tree dirty)
Done: The user put all four `_LIVE` fields in the repo secret `STRIPE_ENV` and the
  `STRIPE_PUBLISHABLE_KEY` secret in the GitHub `PROD` environment, so the three gates
  that were explicitly deferred until live keys existed are now built: (1)
  `handleSubscriptionsHealth` requires the **LIVE** key set for a request carrying
  `X-Octav-Env: prod` — keyed off the MARKER, not `STRIPE_MODE` (which is `test` in the
  Lambda env, so a mode-based check would have let the prod probe pass on test keys,
  i.e. exactly the outage it exists to catch); it is the deploy-time twin of
  `stripeFor`'s existing runtime refusal. (2) The PROD deploy job asserts
  `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` is `pk_live_…` (`pk_test_…` on prod = silent
  TEST-MODE checkout for real customers) — both assert snippets were EXTRACTED FROM
  THE YAML AND RUN against empty / `pk_test_…` / `pk_live_…` to prove they fail where
  they should. (3) `scripts/webhook-probe.mjs` gained `STRIPE_PROBE_MODE=live` (one
  secret holds both sets — DEV verifies TEST, PROD verifies LIVE) and a per-price
  **tax-code** assertion (Managed Payments 400s any session whose product has none),
  now wired into BOTH smoke blocks.
Verified: vitest **1352/1352** (122 files; +1 new health case), tsc clean, eslint 0 errors
  (29 pre-existing warnings), `ci.yml` re-parsed with `yaml` (7 jobs, both deploy jobs
  carry environment + key assert + probe), probe run against DEV: both sandbox prices
  `ok … exists at Stripe` **and** `ok … product has a tax code (txcd_20060058)`, signed
  delivery 200, unsigned 400; with `STRIPE_PROBE_MODE=live` and a test-only secret it
  refuses with exit 2, and a bogus mode exits 2.
Next: (1) push this to `develop` — deploy-dev then validates the LIVE prices + tax codes
  in the same run that applies the secret, BEFORE `main` is touched. (2) Promote to
  `main` once that is green, then one real-card click-through on `/pricing` (cancel +
  refund) to prove the live money path. (3) Standing queue: illustrations 106, traffic/SEO
  depth, content depth.
Notes: **Ordering:** with live keys in the secret, ANY deploy applies them to the ONE
  shared Lambda, after which the prod origin resolves LIVE. Prod's already-deployed
  frontend has an EMPTY publishable key, so its plan buttons fail closed (no key → no
  session → no charge) — safe, but nothing is sellable until prod is rebuilt from
  `main`. **The live account is a DIFFERENT account id** (`acct_1UDQFOQugHqfqkHy`) from
  the sandbox that holds every `price_`/`we_`/`whsec_` we have so far
  (`acct_1UDQFaJb0a9Fh6tv`, which every test id embeds as `Jb0a9Fh6tv`) — no test object
  is reusable live, and the id suffix is a quick way to tell which account an id came
  from. Still owed by the user: the live `_health`+probe verification on prod after the
  promote.

Git HEAD: `040e5d5` (develop, tree dirty)
Done: **Bugs 1–3 were one cause:** iOS/iPadOS Safari scales the whole page when a
  text control under 16px takes focus, and the scale survives navigation. (1) the contact
  sheet auto-focused its 14px Name field on open → keyboard over half the form + a
  page-zoomed "too wide" sheet; (2) fixed by focusing the dialog panel (`tabIndex={-1}`,
  `preventScroll`, Shift+Tab now wraps inside the trap instead of escaping to the trigger);
  (3) all text-entry controls are now 16px on `@media (hover: none), (max-width: 1023.98px)`
  in `globals.css` — so the login email/OTP fields no longer zoom the page that then stayed
  enlarged on the home page. **Bug 4** was data, not code: DEV's `STRIPE_ENV` secret held
  `PRICE_MONTHLY_TEST=price_1UF2vWj0a9…` (the `Jb` dropped while pasting) so every monthly
  checkout 502'd ("No such price"; CloudWatch 09-13T13:52Z + 09-14T02:14Z) while annual
  created a real session — **USER ACTION: paste `price_1UF2vWJb0a9Fh6tvumgjYuf0` and re-run
  `deploy-dev`** (written up in `STRIPE_INTEGRATION_TODO.md` §1b). `scripts/webhook-probe.mjs`
  now checks every configured price id against `GET /v1/prices/<id>` — a deploy gate that
  `_health` (key-set completeness only) cannot be.
Verified: vitest **1351/1351** (122 files), tsc clean, eslint 0 errors (29 pre-existing
  warnings), contact e2e **4/4 × 3 projects**, app e2e **57/57**, `generate:sitemaps` +
  `build:static` + `verify:sitemaps` **334/334** (twice, incl. the final code). Probe run
  against DEV: PASS with the correct ids, **exit 1 with the mistyped id** (gate proven).
  UX: contact modal 12 shots + login 4 shots (375px touch / 1280px × light+dark) — panel
  375 = viewport, `scrollWidth` 375, fields 16px mobile / 14px desktop; fresh-context review
  (8 findings: 1 fixed before retrieval, 3 adopted, 4 waived — see Notes).
Next: (1) USER — the price-id secret fix above. (2) Standing queue: illustrations 106,
  traffic/SEO depth, content depth, PROD publishable key + live price ids.
Notes: **`tests/unit/analytics-http-handler.test.ts` was ALREADY red on develop** — a calendar
  time bomb (its seeded 2026-08-15 aggregate fell out of `getSummary(30)`'s window exactly
  today); pinned the clock, otherwise unrelated to this work. Waived, deliberately: the OTP
  field drops 18px→16px on touch (one size for all fields beats an `#otp` exception); the
  contact panel's `outline-none` (APG-sanctioned — the panel is a focus *target*, not a Tab
  stop); the triplicated `inputClass` string (pre-existing, hoist as its own change); the
  dev-only DEV badge overlapping the char counter. Residual: an iPad ≥1024px CSS with an
  external trackpad reports `hover: hover`, so its fields stay 14px. `build:static` stashes
  `src/app/api/**` while it runs — never `git add` during one.

---

## 2026-09-14 — Deploy was dead: OIDC trust didn't know about GitHub environments
Git HEAD: `e91ddf7` (develop, tree dirty)
Done: Every deploy job failed at `configure-aws-credentials` (12× `Not authorized to perform
  sts:AssumeRoleWithWebIdentity`). Cause: e91ddf7 added `environment: DEV` / `environment: PROD` to
  the deploy jobs, and GitHub then issues sub `repo:yongouyang/ib-learning-site:environment:DEV`
  *instead of* `repo:…:ref:refs/heads/develop` (docs: the branch form applies "only if the job
  doesn't reference an environment") — the live role only trusts the ref forms (verified with
  `aws iam get-role`). Fix: `terraform/modules/ci` gained `github_environments` and the sub
  condition is now `concat(refs, environments)`; new static guard
  `tests/unit/ci-oidc-trust.test.ts` pins ci.yml's `environment:` names to the terraform defaults.
  The live role was updated out-of-band with `aws iam update-assume-role-policy` (same JSON the
  targeted plan produced) — the CI apply cannot fix a role CI can't assume.
Verified: `terraform fmt -check` + `terraform validate` (envs/prod) pass; targeted
  `plan -target=module.ci` shows exactly ONE change (`aws_iam_role.github_deploy`, others no-op);
  `npx vitest run tests/unit/ci-oidc-trust.test.ts` 3 passed; `aws iam get-role` confirms the live
  policy now lists all four subjects. NOT yet verified end-to-end: no deploy has run since the fix.
Next: push to `develop` and let `deploy-dev` run (or dispatch `deploy_only=true` for the fast half —
  it reaches `configure-aws-credentials` in seconds, which is the actual proof). Optional hardening:
  GitHub environment deployment-branch rules (DEV→develop, PROD→main), since the environment sub
  form no longer pins the branch itself.
Notes: any future job that needs an environment secret MUST be listed in `github_environments` —
  the branch list alone will not authorize it. The terraform fix must be COMMITTED before the next
  deploy: the old code's apply would revert the live trust policy to ref-only.

---

## 2026-09-13 — Publishable key arrives → the browser half is PROVEN, and it found a real defect (`appearance`) plus a local-vs-CI trap
Git HEAD: `b088a1c` at the time of writing (develop, tree dirty, uncommitted — same session as the two
entries below); the work landed in this session as the commit titled *feat(billing): embedded Checkout that
keeps Managed Payments (ui_mode=embedded_page)*, which also carries the three entries' worth of changes.
Done: **Supersedes the entries below.** The user pasted `pk_test_…` into `.env.local` and created a `DEV` GitHub ENVIRONMENT secret `STRIPE_PUBLISHABLE_KEY` (uppercase — `PROD` arrives with the live promotion). New **`scripts/check-embedded-checkout.mjs`** then drove a real browser against real test-mode Stripe and proved the embedded flow renders end to end. **It found a defect the unit tests structurally cannot see:** `createEmbeddedCheckoutPage` REJECTS the `appearance` option — *“Invalid initEmbeddedCheckout(options) parameter: appearance is not an accepted parameter”* — so the mount died and the container stayed blank. Removed `appearance`/`CHECKOUT_APPEARANCE` (colours/logo now live only in Checkout Studio + Dashboard → Branding) and pinned the absence in a unit test. **CI:** `ci.yml` deploy jobs now declare `environment: DEV` / `environment: PROD` and carry `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY: ${{ secrets.STRIPE_PUBLISHABLE_KEY || '' }}` — an environment secret is INVISIBLE to a job that does not declare its environment, so the user's new secret would otherwise have been silently unused (green CI, no checkout) — the DEV job also gained an `Assert the browser publishable key is wired` step that fails the deploy on an empty value (run both ways: passes with a key, exits 1 without), with PROD's equivalent deferred to the live-key promotion. **Test hermeticity:** `playwright.config.ts` pins `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY: ''` for the e2e server and `test:e2e:static` clears it for the export build, because the key is a BUILD-time value and a real pk in `.env.local` made local e2e diverge from CI (billing.spec failed locally the moment the key arrived). Docs updated: TODO step 1 (done/pending-PROD), AGENTS CI bullet, the appearance fact, the HKD-presentment observation.
Verified: unit **1348/1348** (121 files), tsc clean, eslint 0 errors, `build:static`+`verify:sitemaps` **334/334**, e2e billing 4/4 + app 19/19 = **23/23** (after the pk pin), UX **84/84** shots, `ci.yml` re-parsed with the `yaml` package (7 jobs intact; both deploy jobs carry environment + key), and **`check-embedded-checkout.mjs` PASS on real assertions**: session POST 200 with `client_secret`, Stripe iframe mounted in `#checkout-form`, and the RENDERED checkout text read back from the frame (TEST MODE · “14 days free” · “Then HK$163.14 per month starting September 27, 2026” · HKD/USD selector · Card fields · “Start trial” · “Sold through Link”).
Next: (1) USER — create the `STRIPE_PUBLISHABLE_KEY` secret in the **`PROD`** environment (uppercase) when promoting to live, and add the PROD equivalent of the DEV key guard then. (2) USER — live product + 2 prices WITH tax code `txcd_20060058`, live webhook endpoint, `_LIVE` fields in `STRIPE_ENV`, then the deferred `_health` live gate. (3) Keep Portal plan switching OFF (Managed Payments is on). (4) Standing queue: illustrations 106, traffic/SEO depth, content depth.
Notes: **(1) An iframe is not a rendered checkout.** The first version of the check PASSED on a blank white container because it asserted “an iframe exists”; it now also reads Stripe's rendered text — the assertion that would have caught the `appearance` rejection immediately. **(2) `process.exit()` inside `try` skips `finally`** — my cleanup never ran, so the check leaked a listening dev server; combined with `spawn('npx', …)` re-parenting the real server, that is ALSO what made an earlier e2e run die with “Another next dev server is already running”. Both harnesses now spawn `node_modules/next/dist/bin/next` directly, SIGTERM the process GROUP, escalate to SIGKILL, and FAIL loudly if the group survives. **(3) A green-looking chain can hide a red test:** my gate chain ended in a pipe, so `22 passed` from Playwright became exit 0 — the real result was 1 FAILED / 22 passed. Never let a pipeline's exit code come from `wc -l`. **(4) A local secret changes what the tests exercise.** Adding the pk locally broke billing.spec's fallback assertion while CI (no pk in the gate jobs) stayed green — pinning the key empty in the config makes local == CI. **(5) Managed Payments is customer-visible as “Sold through Link”**, and the account offers HKD presentment (“1 USD = 8.1569 HKD; charges will vary”) — decision 12 (USD) needs a Dashboard call before soft-launch. **(6) `@next/env` only fills keys ABSENT from `process.env`, and `''` counts as present** (verified in its source) — that is what makes the empty-string pin a reliable override of `.env.local`.

---

## 2026-09-13 — CORRECTION: Embedded Checkout + Managed Payments stay ON (the custom form was the wrong branch)
Git HEAD: `b088a1c` (develop, tree dirty, uncommitted — same session as the entry below)
Done: **Supersedes the entry below.** The user confirmed Managed Payments is their intent, and measurement settled the conflict: `ui_mode=form` is impossible on this account while MP is on, so the custom form was the wrong branch. Switched to `ui_mode=embedded_page` with `managed_payments.enabled=true` — Stripe's checkout still renders in an iframe ON our page, WITH Stripe as merchant of record (`automatic_tax.liability.type="stripe"`). Client: `stripe.createEmbeddedCheckoutPage({fetchClientSecret, appearance})` replaces `initCheckoutFormSdk`/`createForm`/`loadActions`, and the session POST moved INSIDE `fetchClientSecret` (one session per click, and Stripe can refresh an expired one; the old pre-POST would have created two). Beta flag dropped; the pin is now version-only (`2026-03-25.dahlia` — the release that renamed `initEmbeddedCheckout`→`createEmbeddedCheckoutPage` AND the ui_mode values `embedded`/`hosted`→`embedded_page`/`hosted_page`). `BillingPanel` now renders `formError ?? error` in the checkout branch (a 503/409 raised while fetching the secret used to be set and never displayed — pinned by a new test). `STRIPE_INTEGRATION_TODO.md` rewritten for the MP path (publishable key, ci.yml lines, live product+tax code, local click-through, live webhook, go-live order, test cards), and its verification command was RUN to prove it prints what it claims. AGENTS.md E4 bullet rewritten.
Verified: unit **1348/1348** (121 files), tsc clean, eslint 0 errors, `build:static`+`verify:sitemaps` **334/334**, e2e billing **4/4** + app **19/19**, UX **84/84** shots (stub updated to `createEmbeddedCheckoutPage`), and **LIVE test-mode API** for the final shape: the real client created an `embedded_page` session with MP on under the version-only pin, `retrieveSubscription`/`billing_portal` still fine under that pin, and the documented curl printed `managed_payments: { enabled: true } | tax liability: stripe | client_secret: true`.
Next: (1) USER — `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` (`.env.local` + `STRIPE_PUBLISHABLE_KEY_TEST`/`_LIVE` secrets + the `ci.yml` line in each deploy job's `env:`; it is a BUILD-time value). (2) USER — live product + 2 prices WITH tax code `txcd_20060058`, live webhook endpoint, `_LIVE` fields, then flip the deferred `_health` live gate. (3) Do NOT enable Portal plan switching while MP is on. (4) Standing queue: illustrations 106, traffic/SEO depth, content depth.
Notes: **(1) Managed Payments and the custom Checkout form are mutually exclusive — measured, and absent from the docs I could reach.** The API says *“Managed Payments currently only supports ui_mode: hosted_page and ui_mode: embedded_page”*, and the account enables MP by default. There is no manual step that reconciles them; the product decision is embedded_page (on-site, MP on) vs form (MP off ⇒ tax filing becomes ours). **(2) The ui_mode enum was RENAMED** in this API generation: `embedded`/`hosted` now 400 with *“no longer supported. Use `embedded_page` instead”*, and `stripe.initEmbeddedCheckout()` became `stripe.createEmbeddedCheckoutPage()` in 2026-03-25.dahlia — the pin is now load-bearing for the browser side, not just tidiness. **(3) Always run the commands you put in a runbook** — the first version of the tax check in the TODO used a `grep` that could not match nested JSON braces; running it caught that before the user did. **(4) The session POST belongs inside `fetchClientSecret`**, otherwise a click creates one session eagerly and Stripe creates another when it mounts.

---

## 2026-09-13 — Stripe Checkout goes EMBEDDED (Checkout Studio form) — and two live-account constraints the docs did not mention
Git HEAD: `b088a1c` (develop, tree dirty — uncommitted work)
Done: **Scenario A** (a Checkout Session call already existed), so the server change is ONE call: `StripeRestClient.createCheckoutSession` now sends `ui_mode=form` + the Checkout Studio fields (`billing_address_collection=auto`, `phone_number_collection.enabled=false`, `automatic_tax.enabled=true`, `payment_method_collection=always` (mode=subscription), `submit_type=auto`, `integration_identifier=custom_embedded_web_0001`) and pins `Stripe-Version: 2026-03-25.dahlia; custom_checkout_payment_form_preview=v1` on EVERY call (no Stripe SDK here — the header IS the apiVersion). `success_url`/`cancel_url` are REMOVED (the API rejects them under `ui_mode=form`); `params.successUrl` now rides as `return_url`. `mode`/`line_items` kept because they carried real values, not placeholders. Handler returns `{client_secret, url?}`; `types.ts`/`dummy.ts` carry `clientSecret` (the dummy also keeps a hosted URL so a local run with no publishable key stays clickable — that fallback is what keeps the existing e2e green with zero test rewrite). Client: `BillingPanel` mounts `initCheckoutFormSdk` → `createForm({layout:'expanded'})` → `loadActions()`/`confirm` into `#checkout-form`, and `app/layout.tsx` loads `js.stripe.com/dahlia/stripe.js` (React hoists the async tag into `<head>` — VERIFIED in the exported HTML). New `STRIPE_INTEGRATION_TODO.md` = single source of truth for what is left (env/CI wiring + the MoR decision). AGENTS.md E4 + CI bullets corrected where they now contradicted the code; `scripts/stripe-sandbox.mjs` + `scripts/capture-billing-ux.mjs` updated for the new contract.
Verified: unit **1347/1347** (121 files; +4: 3 BillingPanel incl. the blocked-SDK regression, 1 StripeRestClient), tsc clean, eslint 0 errors (29 pre-existing warnings — the two in files touched here are present on HEAD too). `build:static` + `verify:sitemaps` **334/334**, e2e billing **4/4** + app **19/19**. **LIVE test-mode API, not mocks:** the real `StripeRestClient` created a `ui_mode=form` session on `acct_1UDQFaJb0a9Fh6tv`, and `retrieveSubscription`/`billing_portal` ran under the pinned version. UX: **84/84** screenshots (14 states × 3 viewports × 2 themes) incl. the 2 new form states; I read them and fixed what they showed.
Next: (1) USER — `STRIPE_PUBLISHABLE_KEY_TEST`/`_LIVE` secrets + `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY: ${{ secrets.… }}` in each deploy job's `env:` (a BUILD-time value; one secret per environment, because one key cannot be both test and live). Until then prod has no working checkout button and local falls back to the dummy URL. (2) USER — decide the merchant-of-record question below, and set up Stripe Tax registrations. (3) Live activation, then the deferred `_health` live-key gate. (4) Standing queue: illustrations 106, traffic/SEO depth, content depth.
Notes: **(1) `ui_mode=form` is INCOMPATIBLE with Managed Payments — measured, not read.** Stripe answers *“Managed Payments currently only supports ui_mode: hosted_page and ui_mode: embedded_page”*, and this account enables it BY DEFAULT, so omitting the flag 400s as well. The session now sends `managed_payments.enabled=false`, which means **Stripe is NOT the merchant of record any more** and indirect-tax registration/filing is ours again — this supersedes the 2026-09-13 MoR note (plan §0.2 item 0 already documents `false` as the "liability returns to us" option). It is a business decision the user must own; written up in `STRIPE_INTEGRATION_TODO.md`. **(2) `success_url`/`cancel_url` are rejected under `ui_mode=form`** — the API names the parameter. **(3) A bad version string fails loudly** ("Invalid Stripe API version"), which is what makes the pinned run evidence rather than a coincidence. **(4) A BLOCKED Stripe.js hung the UI for ever — found by the screenshot pass, not by any test.** `whenStripeReady` listened only for the script's load/error events, and a script that ALREADY failed before the click (ad blockers block `js.stripe.com`) fires neither, so the promise never settled: empty box, no message, for ever. Now bounded (5s) and pinned by a unit test. **(5) Two capture-harness bugs of my own, both from waiting on the wrong thing:** `locator.waitFor()` defaults to state `visible`, so a zero-height container counted as "not rendered" and timed out on a branch that HAD rendered; and `getByRole('alert')` matched an unrelated alert (the offline banner), so the shot was taken 0.6s after the click — before the 5s bound — and showed no message at all. Wait for the TEXT you expect, and assert a contract (`state: 'attached'`) rather than a coincidence. **(6) A checkpoint can be stale in a way tests don't see:** `stripe-sandbox.mjs check` printed `body.url`, which no longer exists for a form session — a dev tool that "passes" while printing `undefined`. **(7) The Studio appearance is light-only** (`colorBackground #ffffff`), so Stripe's iframe will be a white form inside the dark theme: documented, not overridden (`fixed_by_ui` is authoritative). **(8) Loading Stripe.js site-wide** costs one request on every page; scoping it is a TODO, not an oversight.

---

## 2026-09-13 — E4.4: server-only entitlements, trial-ending reminder email, webhook-failure alarm
Git HEAD: this commit (develop, pushed). Carries the unpushed `7b276fc` docs commit.
Done: **(a) the client no longer derives entitlements.** `verify-otp` now returns `entitlements: featuresForTier(user.tier)` exactly like `me()`, `verifyOtp` passes the payload through, and `AuthContext.login` renders the SERVER list — the `featuresForTier(next.tier)` fallback is deleted. Grep confirms `featuresForTier` is now referenced ONLY by the server handler: no client code imports the tier→features map any more (the standing AGENTS requirement for E4). **(b) trial-ending reminder email** (`src/lib/subscriptions/email.ts` + delivery through the same `ReportEmailSender` seam contact/report use, `EMAIL_PROVIDER`/`SES_FROM_ADDRESS` added to the subscriptions Lambda): fires only on `customer.subscription.trial_will_end`, names the CARD + exact DATE + AMOUNT and gives the cancel route (plan §2.2 no-surprise guard rail). Best-effort by design — a mail outage logs and the webhook still returns 200, since the tier write already landed; a missing provider SKIPS rather than throws (unlike contact, billing must not stop because email isn't configured). **(c) webhook-failure alarm**: CloudWatch `Errors` ≥3 in 5 min on the function → SNS topic → addresses derived from `ANALYTICS_ADMIN_EMAILS`, `treat_missing_data = notBreaching`. Terraform-only, no code, no extra IAM. **(d) MRR decision recorded (not built):** users-based metrics in the daily report, NOT the plan's `subscription_started`/`_canceled` events — event counts are not MRR, and the event route would need a new analytics write grant on the subscriptions Lambda.
Verified: tsc clean; eslint 0 errors; unit **1343/1343** (121 files; +17: 11 email, 4 reminder-handler, 2 auth); e2e auth+billing **17/17** (the login payload changed); `build:static` + `verify:sitemaps` **334/334**. UX artefact: the reminder was RENDERED to PNG (desktop + mobile 390px) and read — which caught a copy defect no assertion had: the date appeared twice in one sentence ("On that date … we'll charge US$20.00 on 27 September 2026 to Visa ending 4242"). Fixed, plus the unknown-amount/card branches now degrade to real sentences, and the tests pin each branch. `terraform validate` + `fmt` clean; plan reviewed: 3 to add / 13 to change / **1 to destroy — checked, not assumed**: it is the expected `terraform_data` provisioner replacement forced by the Lambda env change (the mechanism that re-adds `InvokedViaFunctionUrl`).
Next: (1) USER — click the SNS confirmation email for `${var.name_prefix}-subscriptions-alerts`; until then the alarm is armed but reaches nobody. (2) E4.5/live: activate the account + LIVE product/prices/endpoint + the `_LIVE` fields, in the same change as the deferred `_health` live-key gate and a prod webhook probe. (3) Optional: align `/pricing`'s "$20" labels with the email's `US$20.00` (Intl disambiguates USD, which matters for an HK business). (4) Standing queue: illustrations 106, traffic/SEO depth, content depth.
Notes: **(1) An email is an artefact: render it and read it.** Every unit assertion passed while the rendered body said the date twice — the copy only reveals itself as prose. **(2) `Intl` + `en-GB` writes USD as `US$20.00`**, not `$20.00` (deliberate disambiguation) — expect that in any locale-formatted money on this site. **(3) `terraform var.trim()` needs a cutset**; use `trimspace()` — miscounted the args and validate caught it. **(4) Cancelling does NOT change `status`** (the dummy is right, matching Stripe): so a "did the trial convert?" guard must read `status`, not `cancel_at_period_end` — my first version of that test was wrong, and the corrected one now covers the real out-of-order case.

## 2026-09-13 — dev now has a REAL Stripe test-mode webhook endpoint (secret switched off the CLI)
Git HEAD: this commit (develop, pushed). `main` = `ef98615`
Done: created `we_1UF8hiJb0a9Fh6tvXP0zUak5` (test mode, account `acct_1UDQFaJb0a9Fh6tv` — "Octav Learning sandbox", the account ALL our test objects live in) via `POST /v1/webhook_endpoints` — no dashboard clicking needed — for `https://dev.octavlearning.com/api/subscriptions` with exactly the 7 event types our handler acts on and NO api-version pin (account default `2026-08-26.dahlia`, matching the client's no-pin decision). Created **disabled** on purpose: Stripe must not deliver into a Lambda that still holds the CLI secret, or it accrues `400 invalid_signature` failures that look like a routing bug. USER pasted the endpoint's `whsec_` as `WEBHOOK_SECRET_TEST` in the GitHub `STRIPE_ENV` secret (one value changed; `SECRET_KEY_TEST` + both price IDs unchanged); this push applies it via `deploy-dev`. Next: (done 2026-09-13) endpoint ENABLED and a STRIPE-NATIVE delivery proven — a fresh fixture event (`evt_1UFBq8Jb0a9Fh6tvpIFOZyM2`) was resent with `--webhook-endpoint=we_1UF8hiJb0a9Fh6tvXP0zUak5`, a NEW `stripe-event:` ledger row appeared for that never-before-delivered id (so it can only have come from the endpoint, not the CLI forwarder), and CloudWatch showed the handler's domain log — *"subscription … has no userId metadata — ignored"* — with NO `signature rejected` line. That proves routing + the endpoint secret + the ledger write + a real Stripe re-read on the deployed Lambdas. NOT exercised on dev: the APPLIED path (a tier write), which needs a real dev user id and dev shares the prod tables — that path is covered by unit tests + the local dummy e2e. A full dev click-through still needs a real OTP login.
Next (still open): E4.4 hardening (trial-reminder email on `trial_will_end`, alerting on repeated webhook failures, server-side `subscription_started`/`_canceled` analytics); the deferred `_health` live-key gate + a prod webhook endpoint join the change that adds `_LIVE`; standing queue (illustrations 106, traffic/SEO depth, content depth).
Notes: **(5) zsh does not word-split unquoted expansions** — the secret watcher printed "not yet" for 21 minutes while the secret WAS applied, because `set -- $MATCH` (MATCH="true 298") yielded ONE parameter, so `[ "$1" = "true" ]` never matched. Third zsh-shaped trap this session (after `nomatch` aborting a globbed command, and `cmd | tail` hiding a hang). The habit that saved it: a direct, independent check of the same fact rather than trusting the watcher. **(6) When proving a NEW path, use a NEW object.** The first resend reused an event id the CLI had already delivered, so its ledger row was ambiguous — a passing check that cannot distinguish old state from new is not evidence.
Notes: **(1) THE CLI SECRET AND THE ENDPOINT SECRET ARE DIFFERENT, AND BOTH ARE NEEDED.** `stripe listen` signs localhost deliveries with ITS secret (len 70), while Stripe signs endpoint deliveries with THE ENDPOINT'S (len 38). They share one env var name, so `.env.local` keeps the CLI value in `STRIPE_ENV` (the Next dev routes verify localhost forwarding) and stages the deployed value separately as `STRIPE_TEST_WEBHOOK_SECRET_ENDPOINT`. Pasting the endpoint secret into a local run, or the CLI secret into GitHub, silently 400s every delivery. **(2) A signing secret is returned ONCE** — `GET /v1/webhook_endpoints/{id}` does NOT expose it (verified). Lose it and the endpoint must be recreated/rotated, so the GitHub secret is the durable copy (`.env.local` is gitignored). **(3) The deploy smoke cannot detect a WRONG secret** — `_health` only asserts the key set is complete, so a foreign-but-well-formed `whsec_` passes green; only a real signed delivery proves it. **(4) Two sandboxes exist** (`acct_1UDQFOQugHqfqkHy` "Octav Learning" vs `acct_1UDQFaJb0a9Fh6tv` "Octav Learning sandbox"); only the latter holds our key, product, prices and endpoint — every ID carries its `…Jb0a9Fh6tv` suffix. Ask which account an ID belongs to before trusting a pasted secret.

## 2026-09-13 — E4.3 billing UI + a UX review that caught four real defects
Git HEAD: `6d36495` (develop, pushed; `main` = `ef98615`)
Done: **E4.3 shipped**: `/pricing`'s Premium card and a new `/account` Billing card carry the real entry points (plan buttons → Checkout, Manage billing → Portal, plan/trial/renewal/cancellation/card state) through ONE `BillingPanel` with two layouts. `GET /api/subscriptions/status` gained **`billingAvailable`** (derived from `stripeFor(req)`, so UI and API can't disagree): prod reports false until a `_LIVE` key set exists → the page says "not taking payments yet" instead of offering a button whose only answer is 503, and it flips by itself when live keys land. New gates: 12 component tests, **billing-fields tests** for the Stripe→row mapping, a `billingAvailable` contract test, and 4 e2e (Stripe never contacted — the status/checkout/portal calls are route-intercepted).
**A fresh-context UX review of the screenshots found four defects I would have shipped** (all fixed in the same commit): (1) **the card summary could never render** — `cardBrand/cardLast4/cardExpMonth/cardExpYear` had NO WRITER anywhere in the repo and `retrieveSubscription` never expanded the payment method, so the data was never fetched; the shots showed it only because the capture script mocks `/status`. Verified against the live account that our subscriptions DO carry one under Managed Payments (`visa ****4242`), then expanded + mapped it. (2) **a fix that did nothing** — grid items stretch regardless of `w-full`, so my "/account buttons are content-width" comment was false until the container changed from `grid` to `flex-wrap`. (3) **an eternal spinner** — any non-200 (5xx, expired session, or the dev allowlist's 403) pinned the panel on "Checking your plan…" with no recovery. (4) **false copy** — `incomplete` claimed "Stripe is retrying your card" when the first payment never completed and no subscription is active.
Verified: tsc clean; eslint 0 errors; unit **1326/1326** (+9); e2e billing **4/4**; `build:static` + `verify:sitemaps` **334/334** (pricing metadata unchanged, titles unique); **72/72 screenshots** (12 states × 3 viewports × 2 themes, incl. loading + error) with zero FAILED, every distinct state reviewed. Two review nits waived with reasons: price-only plan labels (the annual saving is the caption below the pair), and the amber warning colour — now documented as a semantic token in `UX_GUIDELINES.md` rather than waived silently.
Next: (1) USER — the test-mode **webhook endpoint** at `https://dev.octavlearning.com/api/subscriptions` + swap its `whsec_` into `STRIPE_ENV` (still 0 endpoints; the pasted value is the `stripe listen` CLI's), then a real dev click-through needs a real OTP login; (2) E4.4 hardening (trial-reminder email on `trial_will_end`, alerting on repeated webhook failures, `subscription_started`/`_canceled` analytics — server-side, since only the webhook knows); (3) the deferred `_health` live-key gate + the prod webhook probe join the same change that adds `_LIVE`; (4) standing queue: illustrations 106, traffic/SEO depth, content depth.
Notes: **(1) Screenshots only prove what the SERVER can actually produce.** The capture script mocks the status response — which is exactly how a card line that no code path could ever populate passed a visual review. When a shot shows data, ask which layer produced it. **(2) A green status code is not an assertion** (the deploy watcher lesson) and a silent background task is usually buffering: `cmd | tail` prints NOTHING until exit, so a hung run is indistinguishable from a slow one — stream with `tee` and put a timeout on every Playwright wait (this cost ~25 min of a hung capture). **(3) Capture artefacts:** fixed-position chrome (bottom nav, DEV badge, help bubble) is drawn mid-page in `fullPage` shots and looks like a layout bug — capture the CHANGED CARD at a tall viewport instead.

## 2026-09-13 — E4.2 billing infra LIVE ON DEV; a reserved-word bug that no local gate could see
Git HEAD: `91ba238` (develop, pushed; `main` = `ef98615` + the earlier SEO/og round)
Done: **(1) E4.2 infra shipped to dev** (commits `37391b5`, `e79162d`, `f984b33`, `9e9cbb8`): `terraform/modules/subscriptions_api` (9th Lambda), the `/api/subscriptions` (exact) + `/api/subscriptions/*` behaviours, `envs/prod` wiring, `TF_VAR_stripe_env` + a `_health` smoke line in both deploy jobs; the env-label decoupling (the `X-Octav-Env` money marker no longer derives from `dev_brand_rewrite`); `managed_payments[enabled]` sent explicitly; product tax code set to **`txcd_20060058` (Training Services – Self-study Web-based)**. Terraform applied in ~15 min; the other 11 in-place Lambda updates in the plan were just local `build:lambda` zip hashes.
**(2) Found + fixed a bug that shipped green** (`91ba238`): the ledger's conditional PutItem used a bare `bucket`, which is a DynamoDB RESERVED WORD — server-side `ValidationException` → **every Stripe webhook 500'd on its first write**, so no subscription event could ever apply and `tier` could never flip. Three layers missed it: the unit test *pinned my wrong assumption* (asserted the literal bare string); the local e2e ran on the in-memory dummy ledger (mocks skip DynamoDB's validator); and the deploy smoke only checked `_health`, which was legitimately green throughout.
**(3) Two new gates so the class cannot recur:** `scripts/webhook-probe.mjs` (signs a throwaway payload with the deployed secret, requires our own `{"received":true}` + 400 for an unsigned delivery — proves routing, signature verification, the ledger WRITE and a real Stripe re-read in ONE request) is now wired into the DEV deploy smoke; `scripts/verify-subscriptions-routing.mjs` (6 read-only checks, diagnoses "answered by the FEEDBACK Lambda").
Verified: signed probe PASSES on dev; routing matrix **6/6**; a real Stripe-generated delivery through `stripe listen → dev` returns **200**; **16 `stripe-event:` ledger rows present with 30-day TTLs** (the write genuinely works); dev Lambda config = nodejs24.x/arm64/timeout 15/memory 256 with `SUBSCRIPTIONS_STORAGE=dynamodb`, `STRIPE_MODE=test` + all three tables; deployed IAM = exactly 3 statements (users Get+Update, sessions Get+Update+Delete, rate-limits Update+**Put**), no Query/SES; CloudWatch clean since the fix. Unit **1306/1306**, tsc + eslint clean, ci.yml parses (7 jobs). The probe was confirmed to FAIL (exit 1, exact exception) against the pre-fix deploy, so its pass means something.
Next: (1) USER — create the **test-mode webhook endpoint** `https://dev.octavlearning.com/api/subscriptions` and swap its `whsec_` into `STRIPE_ENV` (the pasted one is the `stripe listen` CLI's; confirmed by a hand-signed probe succeeding); (2) **E4.3 billing UI** (checkout/portal buttons + `/account` billing state) — the missing entry point for any real dev click-through, and a dev full checkout→tier flip still needs a real login (dev auth is live, emails OTP); (3) E4.4 webhook hardening (trial-reminder email on `trial_will_end`, alerting on repeated failures); (4) live-mode checklist: activate/verify the account (charges+payouts are still disabled), create LIVE product+2 prices+endpoint, add `_LIVE` fields AND flip the deferred `_health` live-gate + add the prod webhook probe; (5) standing queue: illustrations 106, traffic/SEO depth, content depth.
Notes: **(1) A status code is not an assertion** — my first deploy watcher accepted any HTTP 200 and fired a false "SUBSCRIPTIONS LIVE" after 1 min, because the FEEDBACK Lambda already answers `/api/subscriptions*` with `{"configured":true}`. Assert the BODY (or a resource that cannot exist yet). **(2)** The same reserved word bit my ad-hoc `aws dynamodb scan --filter-expression 'begins_with(bucket, …)'` minutes later — always `--expression-attribute-names`. **(3) Managed Payments is the merchant of record** (`automatic_tax.liability.type = "stripe"`) and ON by default, which supersedes the plan's "we register and file" assumption (plan §0.2 item 0); do NOT start Stripe Tax registrations, and do NOT enable Portal plan switching while it is on. **(4)** These Lambdas' env values are readable via `aws lambda get-function-configuration` — never dump a whole env map (a redaction filter on KEY NAMES leaked a Resend API key on 2026-09-13; rotate it). **(5)** The account's default API version is `2026-08-26.dahlia`; declining the guide's preview pin was right.

## 2026-09-13 — SEO/og round LIVE IN PROD + E4.2 Stripe sandbox verified end-to-end
Git HEAD: `afe7f10` (develop, tree clean, **4 unpushed commits**; `main` = `ef98615` and deployed)
Done: **(1) Bug-fix round shipped to prod** (`ef98615`, ff-pushed `7ec2686..ef98615` to `main`; prod verified live: `/og/og-1200x630.png` 200, `/ibdp` carries `og:image`, homepage carries the new description). Three real defects: the site-wide description was hand-copied in FOUR places (root layout ×3, homepage `pageMeta`, JSON-LD org) and still said "Math, English and the Sciences" while `subjects.json` lists ten → now `SITE.description` (one source, 129 chars, under DESC_BUDGET). No `og:image` existed anywhere and `twitter:card=summary` → a 1200×630 card (`public/og/og.svg` → `og-1200x630.png` via `scripts/generate-og-image.mjs`, the Playwright mechanism the PWA icons already use) referenced by all three metadata builders, cards now `summary_large_image`. Deliberately NOT Next's `opengraph-image` file convention — measured on the real build: it emits a build-hashed URL and a route that defines its own `openGraph` object does NOT inherit the image, which is every hub/topic/tool page here (the convention reached only `/`). AGENTS.md staleness corrected (the sitemap/robots line claimed `/ks3`+`/ibdp` hubs did not exist; E4 bullet rewritten). **(2) E4.2 code + Stripe sandbox proof** — the real `StripeClient` (`src/lib/subscriptions/stripe-rest.ts`, dependency-free REST + HMAC with Stripe's 300s tolerance), `DynamoSubscriptionsStorage` (conditional-PutItem ledger + fixed-window budget; session/user writes delegated through a new narrow `DynamoUserWriter`), and `scripts/stripe-sandbox.mjs`; test product + $20/mo + $200/yr prices created in test mode.
Verified: unit **1282/1282** (was 1270; +3 metadata pins, +9 REST client, +10 adapter), tsc, eslint, `build:static` + `verify:sitemaps` 334/334, SEO e2e 12/12, **886/886 prerendered pages** carry og+twitter image tags (19 surfaces probed live on dev). **Stripe test mode end-to-end PASSED**: dummy-OTP login → real Checkout Session → paid with 4242 on Stripe's hosted page → real deliveries via `stripe listen` → signature verified → subscription re-read → `tier` flipped free→premium, `status=trialing`, `trialEnds=2026-09-27` (14d per §2.2). Webhook branches driven through the real route with hand-signed payloads: new id → `{received:true}`, replay → `{duplicate:true}`, forged sig → 400, stale-but-valid (>300s) → 400. UX-review: metadata-only diff, waived; the social card itself was rendered and reviewed in-session.
Next: (1) push the 4 commits to develop (deploy-dev), then finish E4.2 **infra**: `terraform/modules/subscriptions_api` (needs PutItem on octav-rate-limits for the ledger + AUTH_* table env; `build-lambdas.sh` already builds it), CloudFront `/api/subscriptions` (exact) + `/api/subscriptions/*` before `/api/*`, `STRIPE_ENV` GitHub secret, smoke probe. (2) E4.3 billing UI (checkout/portal buttons + `/account` billing state) — the sandbox harness now proves the API under it. (3) USER/accountant: confirm the product tax code (`txcd_10000000`) and whether local-currency presentment (the HKD/USD selector seen on Checkout) is acceptable given decision 12 (settle USD) — both recorded in plan §0.2. (4) Standing queue: illustrations 106, traffic/SEO depth (thin `/igcse`+`/ibdp` hubs, internal linking), content depth.
Notes: **(1) rotate the Resend API key** — a Lambda env dump printed `EMAIL_PROVIDER`'s value (my redaction filtered on key NAMES, and that key's name contains no KEY/SECRET token). **(2)** The Stripe test key was first written to `~/projects/agentic-trading/.env.local` (a different project); it is now also in this repo's gitignored `.env.local` — consider removing the stray copy. **(3) Latent defect found, NOT fixed:** `src/app/api/*/_health/route.ts` is unreachable in dev/e2e because Next treats `_folder` as a PRIVATE (unroutable) folder — those paths 404 locally; production is unaffected (the Lambda serves them via CloudFront). Affects progress/analytics/feedback/contact/leaderboard/subscriptions `_health`. **(4)** Local sandbox runs need `AUTH_TEST_MODE=1 AUTH_STORAGE=dummy npm run dev` (the deterministic `123456` OTP is what playwright.config.ts sets; plain `npm run dev` withholds the code). **(5)** A dev deploy is slow enough that a mid-sync probe shows mixed `last-modified`s — check S3 object timestamps (`aws s3api head-object`) before concluding anything about a deploy. **(6) Do not use `write` on this file** — it is append-only; prepend with an edit.

## 2026-09-12 — Round: clock-poison sync recovery + mobile heading wrap (bug-fix round)
Git HEAD: `7ec2686` (main = develop; this round to commit)
Done: **(1) known issue 2026-08-16 FIXED** — a >24h-fast device clock poisoned stored event dates so every re-upload 400'd and the chunk was silently dropped on every login forever. Now the sync 400 body carries `serverNow` (http-handler); sync-manager clamps chunk dates + `clientMeta.lastStudyDate` to `serverNow + MAX_CLOCK_SKEW_MS` (exported from types), persists, retries the chunk ONCE — self-limiting: a second 400 clamps nothing and falls through to the terminal drop. 2 new sync-manager tests (re-stamp+retry drains; clean-date 400 still drops) + handler test pins `serverNow` in the skew 400. **(2)** Breadcrumbs `currentAsHeading` h1 on mobile now takes its own full-width line below the fixed pill (`max-sm:basis-full max-sm:mt-9`, chevron hidden, `truncate` + 45vw cap removed from the h1) — paper-runner titles ("Math — IGCSE 0580 Practice Set 1") were elided/under-pill at 375px; hubs keep one-line trails on desktop. Artefacts: `ux-screenshots/paper-h1/` (2 shots) + regenerated hub sheet. **(3)** UX_GUIDELINES stale lines corrected (reduced-motion IS gated via MotionProvider; theme-toggle nav slot long gone). `.pi/tasks/` housekeeping item was already stale (gitignored + untracked).
Verified: unit **1270/1270** (+2), tsc ✓, eslint ✓ touched files, e2e per-project --workers=1 **Desktop 254 passed / iPhone SE 241 passed** (first attempt collided with the capture script on webServer port 3233 — re-ran after capture finished; `| tail` had masked the failure exit code, now grepped EXIT= lines). Pixel-checked paper + hub heading crops both themes.
Next: push (deploy-dev+prod gates). Standing queue: illustrations 106, og:image, E4.2 draft (Stripe-blocked), native invoked_via_function_url, reserved_concurrent_executions (quota-blocked), octav-progress compaction (no symptom).
Notes: (1) playwright webServer port == capture-hub-ux port (3233) — never run capture and e2e concurrently. (2) pipe-masked exit codes bit me: use explicit EXIT= echoes in bg e2e runs. (3) the clamp preserves in-window dates untouched, so borderline-legit +24h-skew events are NOT rewritten.

---

## 2026-09-12 — IGCSE wave 2 + UX pass LIVE IN PROD; wip branch deleted — wave-2 chain CLOSED
Git HEAD: `7704e9c` (main = develop = 7704e9c, tree clean; ff-promoted `fe7ff06..7704e9c`, 7 commits: wave-2 content, OSV dep bumps, hub UX pass)
Done: user-directed direct ff-promotion after confirming develop's CI run fully green (incl. deploy-dev + its live dev SEO gate — that covered the chain's `verify:seo:live --env=dev` step). deploy-prod run 34669785605 **completed/success** (its own `verify:seo:live --all` = the prod gate). Deleted `wip/igcse-wave2-topics` local + origin. Live prod probes: `/igcse/math` 200 with all 16 topics incl. circle theorems / vectors / both trigs / histograms, card titles rendering as `h2` (single-group fix live), `/papers/math-igcse/math-igcse-set-3` 200.
Verified: CI deploy-prod green (build:static, verify:sitemaps, smoke, verify:seo:live --all); prod origin probes above. NOT run locally: verify:seo:live --all (CI's gate is the same script against the same origin — re-running locally adds nothing).
Next: standing queue — illustrations backlog (106), og:image, E4.2 infra draft (Stripe-blocked), `.pi/tasks/` gitignore, native `invoked_via_function_url` migration, reserved_concurrent_executions (quota-blocked). Wave-2 chain has no remaining items.
Notes: (1) paper set URLs are `/papers/<course>/<course>-set-N`, NOT `/exams/.../paper-N` — my first two probes 404'd on wrong paths, not missing pages. (2) promote-by-ff-push remains the mechanism (no gh CLI locally).

---

## 2026-09-12 — Hub contact-sheet UX pass DONE (model-reviewed; 5 fixes, 1 waiver)
Git HEAD: `095caec` (develop; this entry + the 5-file chrome fix to commit)
Done: regenerated the 28-shot hub contact sheet (`scripts/capture-hub-ux.mjs` → gitignored `ux-screenshots/hub/`, 3 runs: before/after/final) and reviewed the PNGs in-session (model CAN render images). Fixed: (1) tier crumb `hideOnMobile: true` on the 3 `[subjectId]` hub pages — breadcrumb-h1 no longer truncates to "IGCSE Ma…"/"KS3 Englis…" under the top-right pill at 375px; (2) DEV badge `bottom-20 md:bottom-2` — stopped covering the 5th nav label on mobile dev (the old "red active pill" nit WAS the DEV badge, prod was never affected); (3) footer `pb-24`→`pb-36` mobile — legal text clears the floating "?" bubble at rest; (4) single-group hubs shipped h1→h3 (a11y skip) — card titles now render `h2` when `groups.length === 1` (`CardTitle` const on the 3 pages; multi-group hubs keep h2 group + h3 cards); (5) footer legal text `text-gray-400 dark:text-gray-500` → `text-gray-500 dark:text-gray-400` (was ~2.3:1 / ~4.1:1, below AA at 12px). WAIVED (conscious): "?" bubble overlaps footer text in a ~904–940px desktop width band at full scroll — pre-existing, cosmetic, fix costs dead space on every desktop page.
Verified: fresh-context `reviewer` subagent read the post-fix PNGs + diff — all fixes hold, no new violations (it timed out mid-report but the full findings list survived in its output log); pixel spot-checks of h1/nav/footer crops; `tsc --noEmit` ✓, eslint ✓ on touched files, unit 1268/1268 ✓. NOT re-run: e2e (heading assertions only cover /subjects/* + multi-group KS3 hub, both untouched).
Next: commit + push (chrome change → deploy-dev); then wave-2 promotion chain (verify:seo:live --env=dev → ff develop→main → --all → delete wip branch). Standing queue unchanged: illustrations 106, og:image, E4.2 draft (Stripe-blocked), `.pi/tasks/` gitignore, native InvokedViaFunctionUrl.
Notes: (1) the reviewer's h1→h3 + footer-contrast findings were NOT in the earlier waived list — the contact-sheet pass earns its keep; keep running it model-side. (2) reviewer subagent 30-min timeout hit while streaming its report — retrieve findings from the run's output-0.log, don't re-run. (3) never run `tsc --noEmit` while capture-hub-ux's dev server is up (stale `.next/dev/types` errors).

---

## 2026-09-11 — OSV scanner fix: dependency patch bumps (6 vulns cleared)
Git HEAD: `bedac81` (develop, tree dirty — package.json + package-lock.json to commit)
Done: bumped next ^16.3.0→^16.3.3 (GHSA-2xp9-vwfh-vxw4 9.5, GHSA-p293-qw3h-jr36 9.0), vitest ^4.1.8→^4.1.11 (+ @vitest/mocker 4.1.11, GHSA-82fw-gwwq-j7x9), transitive sharp 0.35.3→0.35.4 (GHSA-rgj7-g3m4-5g8c) and js-yaml 4.3.1→4.3.2 (GHSA-2883-xcg3-v3hh) via lockfile refresh. sharp NOT added as a direct dep (stays transitive under next).
Verified: `osv-scanner --lockfile=package-lock.json` → No issues found; `npm test` 114 files / 1268 tests pass on vitest 4.1.11; `npm run build` succeeds on next 16.3.3.
Next: commit + push to develop and confirm the CI osv-scanner job goes green. Unrelated: e2e suites not re-run (patch bumps only).
Notes: npm 10.9.8 arborist crashes with "Cannot read properties of null (reading 'edgesOut')" when resolving vitest 4.1.11's optional peers (canvas/jsdom/msw) against the OLD lockfile — workaround was `npx -y npm@latest install --package-lock-only` once; after the lockfile updated, stock `npm install` works again. If it recurs, use the newer-npm-via-npx trick, don't hand-edit the lock.

---

## 2026-09-08 — IGCSE wave 2: ALL gates green (334 indexable), single ship commit pushed — dev/prod live verify pending
Git HEAD: `34ae363` (develop, pushed; the wip checkpoint `94d228a` was squashed into this ONE commit via `git reset --soft e4ad874` per plan §6 — origin/develop was at e4ad874 so the push was a fast-forward, no force)
Done: **Phase B** per docs/igcse-wave2-plan.md — 6 topic files restored from `wip/igcse-wave2-topics`; order.json IGCSE block = plan §3 16-id sequence (verified exact, no dupes); `generate:registry` → 233 topics / 29 papers; `math-igcse-set-3.json` authored (8 qs, 20 marks = 2+2+2+2+3+3+3+3, 3e/3m/2h, 6 distinct wave-2 topics, ALL non-calculator per CONTENT_STYLE §"Practice papers" — the cosine-rule-with-cos50° idea became ½·8·10·sin30°=20; every answer re-derived by hand; `a[href$="-set-3"]` inert-locked on papers index); §7 churn: registry math 86→92, papers.spec rows 28→29, exams.spec free-response links 28→29, **lock rows stay 14** (component renders ONE compact LockedFeature per course, not per set), diagnostics untouched.
Verified (Phase C so far): audit:content **0/0** ✓ AFTER fixing a real defect the audit caught: `math-igcse-vectors` notes[0,1,3] had corrupted display-math (`= $\begin{pmatrix}…$$$` stray delimiters from the swarm's escaping — the PROGRESS "parent-verified" claim had NOT covered audit rules; 2 non-ASCII errors + 6 LaTeX warnings all traced to it) + a duplicated worked-example vector. validate:content ✓; validate:illustrations + illustration-layout ✓; npm test **1268/1268** ✓; tsc + eslint ✓.
Completed this session (the interrupted gates): e2e per-project `--workers=1` **Desktop Chrome 254 passed** + **iPhone SE 241 passed**, 0 failed; `build:static` + `verify:sitemaps` → **334 indexable / 550 noindex excluded / 5 child sitemaps** (plan's expectation exact); 4 UX spot shots (`ux-screenshots/wave2/`, circle-theorems study × 375/1280 × light/dark) captured by a throwaway script in the gitignored `ux-screenshots/` dir and **reviewed in-session — PASS**; the full subagent pass stays **WAIVED** (content JSON only, no `src/app/**` / `src/components/**` change). Then Phase D: squash + single commit + push (deploy-dev running at commit time).
Next: dev origin watcher → `verify:seo:live --env=dev` → ff-promote `develop→main` → prod `verify:seo:live --all` (334) → `git branch -D wip/igcse-wave2-topics` + delete remote → closing PROGRESS entry with the live verify results. Then standing queue: E4.2 infra draft, illustrations 106, hub contact-sheet pass, 375px chrome nits, og:image.
Notes: (1) **this environment CAN render PNGs** — the 2026-09-07 "cannot render images" waiver is stale; the model reviewed all 4 wave-2 shots itself. The only visible defects are the two STANDING nits (375px 5th nav label clipped in its red active pill; dark-mode intro contrast), pre-existing and unchanged — so the human hub contact-sheet pass may now be partly substitutable by a model pass. (2) fullPage screenshots show the fixed DEV rim as a mid-page red frame — capture artefact, not a defect. (3) do NOT regenerate the 6 topic files — the vectors fix is the only post-wip edit. (4) e2e per-project only; never run build:static concurrently with a dev server or e2e (it moves src/app/api aside).

---

## 2026-09-08 — IGCSE wave 2: Phase 0 shipped + Phase A complete (6 topics authored, parent-verified) — resume at Phase B
Git HEAD: `7728996` (develop, pushed; tree carried the 6 untracked topic files, now committed on `wip/igcse-wave2-topics`)
Done: **Phase 0** (already on develop): `cf95b9b` plan+docs; `7728996` validate-content gains paper-total-20-marks + control-char hard rules (both proven red-on-real-defect then green), fixes live `math-igcse-set-2` 21→20 marks, 2 new unit tests. **Phase A** (swarm, run 72e29783): 3 workers × 2 topics authored ALL SIX wave-2 files — trigonometry (Core, level omitted) / trig-advanced / circle-theorems / vectors / functions / histograms (all extended), per docs/igcse-wave2-plan.md §3. geom child timed out mid-fix on its self-found vectors-q15 distractor clash, but the rewrite HAD landed on disk and is correct — no retry needed, no salvage from its session log.
Verified (parent, not just child claims): all 6 pass the repo `topicSchema` + `checkStageConsistency`/`checkVariantGroups`/`checkControlChars`; 7/12/15 counts; difficulty mix ≥4e/≥4h; correctIndex skew ≤7; display-math one-block-per-line; out-of-scope term sweep clean; no IB vocabulary; circle-theorems ALL 15 + vectors ALL 15 answers independently recomputed (including the q15 boat/current rewrite); trig/functions/histograms claims re-derived — all confirmed. NOT run (deliberately): repo gates over the 6 files — they are not in order.json/registry yet, so validate/test CANNOT be green until Phase B. Phase 0's deploy-dev CI result unverified (no gh CLI; probes only prove nothing docs-only can break).
Next (TODO, resume in this order): (1) Phase B — `git checkout wip/igcse-wave2-topics -- 'src/content/data/topics/math/math-igcse-*.json'` to bring the 6 files back; replace the IGCSE block in order.json with the plan §3 16-id sequence; `npm run generate:registry`; author paper set 3 (plan §4: 8 qs, exactly 20 marks, ≥5 distinct topics, 3e/3m/2h, prose stems, ids math-igcse-set-3-q1..q8); count churn per plan §7 (registry test math 86→92; papers.spec 28→29 rows + COMPUTE the set-3 lock-row question, don't guess; exams.spec 28→29; diagnostics stays 14). (2) Phase C gates in plan order; expect **334 indexable** in verify:sitemaps; audit 0/0; e2e per-project --workers=1 Desktop + iPhone SE. (3) UX pass waived with content-only reason + 4 spot screenshots of one new study page (375/desktop × light/dark). (4) Phase D: SINGLE commit on develop (topics+order+registry+set3+counts — no green intermediate exists), push, deploy-dev, verify:seo:live --env=dev, ff-promote to main, prod verify --all 334, then delete the wip branch. (5) After ship: E4.2 infra draft (Stripe-account-blocked), illustrations backlog (now 106), human hub contact-sheet pass.
Notes: (1) the 6 topic files exist ONLY on branch `wip/igcse-wave2-topics` (pushed as backup; CI does not run on it) until Phase B lands them — do not regenerate, they are verified. (2) trig child's flag re our prompt: the "\pounds inside math" line was garbled by my escaping; CONTENT_STYLE is the authority, none of the 6 files uses currency. (3) live prod math-igcse-set-2 still shows 21 marks until the next deploy carries 7728996 (dev will get it on the next develop event too — verify after deploy-dev). (4) swarm model = session model (qwen3.8-flash, worker thinking high); output quality was good with mandatory parent checks.

---

## 2026-09-07 — IGCSE wave-2 plan drafted (docs/igcse-wave2-plan.md); LATENT DEFECT: math-igcse-set-2 = 21 marks
Git HEAD: `d0ff68b` (develop, tree dirty — plan doc + this entry uncommitted)
Done: traced the wave-2 surface before planning: pilot machinery all live (10 topics, /igcse hubs, math-igcse matcher already covers new 0580 topics — NO courses.ts change; hub descriptions dynamic). User locked 4 decisions via questionnaire: maths 0580 only / the 5 named strands / trig splits into TWO topics (right-angled level-omitted + advanced extended — a mixed topic can't carry one honest level tag) / paper set 3 IN, illustrations out (backlog 100→106). Syllabus tags verified against the official 2025–2027 PDF: functions (E2.13), non-right-angled trig (E6.4/E6.5), circle theorems, vectors, histograms all Extended supplement; right-angled trig + Pythagoras Core. Plan = Phase 0 validator hardening + set-2 fix (own commit) → 3×2 swarm → parent integration (order.json 16-block, set 3, counts) → gates (expect 233 topics / 29 papers / **334 indexable**) → single ship commit; UX full pass WAIVED (content-only, no chrome) with 4 spot screenshots as artefact.
Verified: plan doc only — no code changed. **Found while sweeping all 28 paper sets: `math-igcse-set-2.json` totals 21 marks (2+2+2+2+2+3+4+4), violating CONTENT_STYLE's "exactly 20"; all 27 other sets total 20; `validate-content.ts` has NO total-marks rule — that's why the pilot gate passed it.** Phase 0 adds that rule + a control-char scan rule (the pilot's tab-mangled \text class) and fixes set-2 (drop 1 mark + 1 markscheme point from the last question).
Next: execute Phase 0 (small, independent, unblocks nothing else but fixes a live premium surface), then Phase A swarm when scheduled. Standing queue otherwise unchanged: E4.2 infra terraform (Stripe-account-blocked), human visual UX pass on hub contact sheet, illustrations (100 topics), og:image, native InvokedViaFunctionUrl, reserved_concurrent_executions (quota-blocked).
Notes: (1) papers.spec.ts:22-23 lock-row counts need COMPUTING at integration (per-set vs per-course rendering — don't guess 14→15). (2) diagnostics.spec stays 14 courses — no new course. (3) e2e per-project --workers=1 only (shared-dummy OTP budget). (4) swarm model choice open: pilot's flash:low children shipped all-zero correctIndex + JSON-escape corruption; session model or mandatory parent spot-checks.

---

## 2026-09-07 — Tier-hub polish PROMOTED TO PROD (main = fe7ff06, corrected IGCSE copy live)
Git HEAD: `fe7ff06` (main and develop both; tree clean)
Done: ff-merged `develop → main` (`7b3dad7..fe7ff06`, direct push — no `gh` CLI locally, same mechanism as the previous promotion) and pushed; `deploy-prod` CI ran the full pipeline. Pre-merge probe confirmed dev already served the corrected description. Background watcher polled `octavlearning.com/igcse` and confirmed the flip from "10 IB Diploma Programme topics…" to "10 IGCSE topics across 1 subject…" after 18 minutes; `/igcse/math` spot-check also serves "10 IGCSE Maths topics…". This closes the tier-hub-polish entry's first Next item (nit-4 copy fix now on prod).
Verified: live prod probes on `/igcse` + `/igcse/math` (above); deploy-prod's own gates (build:static, verify:sitemaps, smoke, `verify:seo:live --all`) ran in CI — a red deploy would not have invalidated/swapped the copy, and the corrected descriptions serving proves the new build reached S3+CloudFront.
Next: human visual UX pass on the 28-shot hub contact sheet (the waived dark-contrast + 375px-pill items, plus standing 375px chrome nits: contact bubble/footer overlap, 5th nav label). Then choose the next content/feature session: IGCSE wave 2 (circle theorems / trig / vectors / functions / histograms) or illustrations backlog (100 topics). E4.2 infra (`subscriptions_api` module + CloudFront behaviours + `STRIPE_ENV`) stays blocked on user-owned E4.0 Stripe account — module can be drafted (local plan/validate only) in the meantime. Standing: og:image, native InvokedViaFunctionUrl, reserved_concurrent_executions (quota-blocked).
Notes: prod copy flip took ~18 min from push (faster than the ~25 min the pilot promotion took). No new defects observed.

---

## 2026-09-07 — Tier-hub polish SHIPPED (3 waived nits + IGCSE copy bug), on `develop`
Git HEAD: `b6568170f`-ish (working tree; this entry uncommitted until the commit) — branch `develop`
Done: executed `docs/tier-hub-polish-plan.md` in one commit. **Nit 1** (lone-group `h2` restates `h1`): `groups.length > 1` / `sections.length > 1` guard on all three `[subjectId]` pages — single-group `/igcse/math`, `/ibdp/math` now drop the redundant heading; multi-group `/ks3/math` (Years 7–9) and `/ks3/english` correctly keep theirs. **Nit 2** (last crumb ≡ `h1`): `currentAsHeading` on the three `[subjectId]` pages, separate `<h1>` removed; the three tier-hub pages left alone (their crumb "KS3" ≠ `h1` "KS3 revision", as intended). **Nit 3** (mobile 2-col grid): `grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3` on the three hub pages. **Nit 4 (found during planning)**: `hubs.ts` had no `igcse` description branch so `/igcse` + `/igcse/math` shipped "IB Diploma Programme"/"IB DP" copy in their indexable meta descriptions — added the branch (and the same on `metaForTierSubject`), updated two stale comments. `Breadcrumbs.tsx` heading branch now sets `aria-current="page"` (11 existing pages benefit). New `scripts/capture-hub-ux.mjs` (public-page sibling of `capture-admin-ux.mjs`) regenerated the 28-shot contact sheet (gitignored).
Verified: `tsc --noEmit` ✓; `eslint` clean on touched files; **unit 1266/1266 ✓** (2 new regression tests: IGCSE hub + subject descriptions contain "IGCSE" and not "IB DP"/"IB Diploma Programme"); `build:static` + `verify:sitemaps` ✓ (328 URLs); **e2e seo.spec.ts 12/12 ✓** (the `/igcse` 200 + indexable + `/igcse/biology` 404 assertions still hold). **UX pass**: fresh-context `reviewer` subagent checked the 28 PNGs against `UX_GUIDELINES` — items 1–4 **PASS from source**; items 5 (dark-mode contrast) + 6 (375px pill overlap) **WAIVED**: this environment cannot render images (both the subagent and the parent model return "does not support images"), so the pixel-level pass is impossible here. Recurrence guard added to `UX_GUIDELINES.md` (breadcrumb/currentAsHeading rule). The genuinely-new surfaces (`currentAsHeading` h1 truncates at 45vw, intermediate crumbs support `hideOnMobile`) are the same patterns the earlier IGCSE pilot UX pass already accepted, so risk is low — but the visual sign-off is the one gate not fully closed.
Next: commit + push to `develop` (re-runs deploy-dev + CI gates); if deploy-dev shows green, re-promote `develop→main` so prod gets the corrected IGCSE descriptions. Then: E4.2 infra (`subscriptions_api` module, blocked on user-owned E4.0 Stripe account), illustrations (100 topics), IGCSE wave 2, standing: og:image, 375px chrome nits (the human screenshot pass on the hubs should also re-check the contact bubble/footer overlap + 5th nav label, which were open before), native InvokedViaFunctionUrl, reserved_concurrent_executions (quota-blocked).
Notes: (1) The capture script hit three runner issues before producing shots — a stale detached `next dev` holding port 3231 from a force-killed run, an unimported `fs` symbol, and `localStorage` written on `about:blank` (SecurityError) — all fixed in `capture-hub-ux.mjs`; none are in the shipped diff. (2) `/ks3/math` KEEPS its Year 7/8/9 `h2`s — it is genuinely multi-group, not a regression; don't "fix" it. (3) Home (`HomePageClient.tsx` L157) still uses `grid-cols-2 md:grid-cols-3` — deliberately out of scope (different surface); flag if a human UX pass flags the homepage.

---

## 2026-09-07 — IGCSE pilot LIVE IN PROD (328/328); tier-hub polish plan drafted; verify:seo:live retry fix
Git HEAD: `7b3dad7` (main, promoted from develop by ff-merge; tree carried the docs edits below)
Done: (1) **Promoted develop→main** — `git merge --ff-only develop` on main + push (no `gh` CLI and no `GITHUB_TOKEN` locally, so a PR was not possible; direct ff push instead). CI `deploy-prod` ran green; `/igcse` 404→200 after ~25 min. (2) **Prod live SEO gate PASSED**: sitemap index + 5 children / **328 URLs**, www→apex + http→https 301, no x-robots-tag, **328/328 indexable pages** unique titles + prod canonicals + no noindex + no math leakage, 40 quiz/flashcard noindex+canonical→/study, 12/12 freshness probes byte-identical to the local build. The IGCSE pilot is now serving users. (3) **`verify:seo:live` retry fix** (`scripts/verify-seo-live.ts`): the first `--all` prod run died with an unhandled `TypeError: fetch failed / ECONNRESET` mid-way through step [3] — one transient reset from our own origin aborted the whole gate and reported a green deploy as red (same flake class as the 2026-09-05 CI smoke fix). Added `fetchRetry()` (ONE retry after 1s) and routed **all 6** fetch sites through it; a genuine outage still fails both attempts (proven: `--origin=https://octavlearning.invalid` still exits 1). (4) **Drafted `docs/tier-hub-polish-plan.md`** — execution-ready plan for the 3 waived UX nits across all 3 tiers (lone-group `h2`, last-crumb≡`h1` via the existing `currentAsHeading`, mobile `grid-cols-1 sm:grid-cols-2 md:grid-cols-3`).
Verified: `verify:seo:live --all` **PASSED on https://octavlearning.com** (328/328) after the retry fix; `npx tsc --noEmit` exit 0; `npx eslint scripts/verify-seo-live.ts` clean; sampled re-run (60/328) PASSED; failure path still exits 1. **Found while planning (not yet fixed): nit 4 — `src/lib/seo/hubs.ts` has no `igcse` description branch, so `/igcse` and `/igcse/math` shipped "10 IB Diploma Programme topics" / "10 IB DP Maths topics" in their indexable meta descriptions (verified live on dev; now also on prod).**
Next: **tier-hub polish commit** (plan §1-§8: 6 route files + hubs.ts + 1 line in Breadcrumbs + unit regression test + 24-shot UX pass) — includes the nit-4 copy fix, then re-promote to main so prod gets the corrected IGCSE descriptions. Then: E4.2 infra (`subscriptions_api` module, blocked on user-owned E4.0 Stripe account), illustrations (100 topics), IGCSE wave 2, standing: og:image, 375px chrome nits, native InvokedViaFunctionUrl, reserved_concurrent_executions (quota-blocked).
Notes: **(1)** `verify:seo:live` has NO per-item try/catch — any fetch throw is an unhandled rejection, so retry belongs in the fetch helper, not around `pool`. **(2)** Promote-by-ff-push is the current mechanism; if PRs are wanted, install `gh` or set a `GITHUB_TOKEN`. **(3)** `.pi/tasks/session-4149-4149/*` agent scratch files are committed in the repo (came in with an earlier commit) — consider gitignoring `.pi/tasks/`. **(4)** Home (`HomePageClient.tsx` L157) carries the same `grid-cols-2 md:grid-cols-3` class as the tier hubs; deliberately out of scope for the tier-hub commit (different surface, not flagged).

## 2026-09-07 — IGCSE pilot confirmed live on DEV (deploy-dev green); prod promotion pending
Git HEAD: `24a013c` (develop, tree clean, pushed; main is 16 commits behind → `/igcse` still 404 on prod)
Done: review session — no code. Confirmed the pilot actually shipped: `GET /igcse` and `/igcse/math` both **200** on https://dev.octavlearning.com, dev sitemap index = **5 children / 328 URLs**, and `npm run verify:seo:live -- --env=dev` **PASSED** (robots 200, DEV edge-noindex intact, 60 sampled indexable pages unique titles + prod-pinned canonicals + no noindex, 12 quiz/flashcard noindex+canonical→/study, 12/12 freshness probes byte-identical to the local build). This closes the previous entry's first Next item.
Verified: `verify:seo:live --env=dev` PASSED (above). Illustration backlog re-counted: **127/227 topics have an `illustration`**, so 100 lack one (was recorded as 90/217). E4.2 infra confirmed still absent: **no `terraform/modules/subscriptions_api`** (handler slice only, from 2026-09-05).
Next: **(1) develop→main PR → prod deploy → `verify:seo:live --all` on the apex (expect 328)** — the only unblocked, user-visible item. Then: E4.2 infra (`subscriptions_api` module + CloudFront `/api/subscriptions`(exact)+`/*` before `/api/*` + `STRIPE_ENV` secret), blocked on user-owned E4.0 Stripe account + §0.2 verifications; tier-hub pattern nits (one commit, all 3 tiers); illustrations (100 topics); IGCSE wave 2 (circle theorems / trig / vectors / functions / histograms + other subjects); standing: og:image, 375px chrome nits, native InvokedViaFunctionUrl, reserved_concurrent_executions (quota-blocked).
Notes: `gh` CLI is NOT installed locally — CI status was inferred from live origin probes, not the Actions API. A red/absent dev deploy would have shown as a 404 on `/igcse`, so the probe is a valid substitute here.

---

## 2026-09-06 — S6 IGCSE pilot LANDED: 10 topics, /igcse hubs, math-igcse course, 2 paper sets
Git HEAD: `2f7c881` (develop; this commit = the whole pilot, single commit per the plan's §2.2 ordering trap)
Done: executed docs/igcse-pilot-plan.md Phases A–B. **Phase A**: 5×worker swarm (4 pairs on qwen3.8-flash:low, bounds+quadratics on the session model) — 3 children clean, 2 timed out mid-recovery. **Phase B fixes to swarm output** (all in the commit): `math-igcse-area-volume` had single-backslash `\text` → JSON-parsed as TAB (KaTeX renders garbage without erroring — the strict-render check passed it; sweep by control-char scan); geometry pair had every `correctIndex=0` (seeded per-question choice shuffle); 69 singleton `variantOf` tags stripped (audit warns on size-1 groups); `£` inside inline math → `\pounds` (non-ASCII audit rule) — note `String.replaceAll`-style backslash-counting bit me here too, fixed with a math-segment-aware pass. New: `src/app/igcse/{page,[subjectId]/page}.tsx` (ks3 twins, tier='igcse'), `math-igcse` in courses.ts, 2 free-response sets (20 marks, 3/3/2 ramp, prose not markdown tables — paper stems render via InlineMath, not StudyNoteBody), order.json IGCSE block before the DP topics. Test churn: units (registry 86 math, 14 courses ×2, seo hub expectations, subject title now contains IGCSE) + e2e (diagnostics 14, mocks 19, paper rows 28, lock rows 14, seo spec: igcse hubs 200+indexable, `/igcse/biology` 404). The two admin-breadcrumb tests added on 2026-09-06 now `test.skip` below 640px — the Account crumb is hideOnMobile by design, they only failed because the combined two-project run exercised them on iPhone SE.
Verified: validate:content ✓; audit:content **0/0** ✓; generate:registry → 227 topics/28 papers ✓; npm test **1265/1265** ✓; tsc + eslint clean; `build:static` + verify:sitemaps ✓ — **328 indexable** (311 + 10 study + 2 hubs + 5 free course surfaces the entry unlocks); full e2e CI-parity per-project `--workers=1`: **Desktop 254 ✓, iPhone SE 241 ✓, 0 failed** (a combined 2-project run showed 5 admin failures = the known shared-dummy per-IP OTP budget across projects on one server — per-project runs are the CI topology and are green); spot-recomputed ~12 flagged worked answers (bounds ×/÷, quadratics roots/k, recurring→fraction, multipliers) all correct. **UX pass**: fresh-context reviewer over 8 shots (2 pages × 2 widths × 2 schemes) — **PASS**; 3 nits all inherited verbatim from the /ks3 pattern (lone-group h2 restates the h1; last crumb ≡ h1 string; mobile grid-cols-2 vs guidelines' 1-col) — **waived at page level, queued as one tier-hub pattern fix** covering ks3/ibdp/igcse together. Reviewer also diagnosed dark-shot card greyness as a 150ms `.pressable` transition capture artifact, not a defect.
Next: **deploy-dev on push** → `verify:seo:live --env=dev` spot-check the hubs → develop→main promotion → prod live-SEO (expect 328 URLs incl. igcse leg). Then: E4.2 infra + STRIPE_ENV (revenue chain), tier-hub pattern nits (one commit, all 3 tiers), illustrations for the 10 new topics (joins the 90/217 backlog), IGCSE wave 2 (more 0580 topics: circle theorems, trigonometry, vectors, functions, histograms + other subjects). **Recurring-decimals flag kept as-spec'd**: plan §3 puts it in the level-omitted fractions topic; it's Extended-only in 0580 — revisit if a Core learner complains.
Notes: **(1)** the swarm's strict-KaTeX self-checks pass tab-corrupted `\text` (renders as whitespace) — control-char scan (`codePoint<32 && !=\n` over every string) is the real guard, worth an audit rule. **(2)** flash:low children produced structurally perfect but defect-laden files (all-zero correctIndex, JSON-escape corruption) — the per-child "re-verify list" requirement earned its keep; parent spot-checks are mandatory, not ceremony. **(3)** indexable count for a new course = study topics + 2 hubs + 5 free surfaces, not just leaves. **(4)** paper stems are InlineMath-rendered — no markdown tables.

---

## 2026-09-06 — S6 IGCSE pilot plan drafted (docs/igcse-pilot-plan.md)
Git HEAD: `2f7c881` (develop, tree dirty — plan doc + this entry uncommitted)
Done: traced the whole IGCSE path before planning: schema (`stage:'igcse'`+`course`+optional `level`), id convention, `curriculum.ts` tier meta, sitemap `liveTiers` auto-promotion, tier-parameterised hub helpers, `groupTopicsByStage` IGCSE group, COURSES-derived diagnostics/exams/ladder all already exist. Missing: content (0 topics), `src/app/igcse/*` routes, `math-igcse` course entry, paper sets, hardcoded test counts. User locked 4 decisions via questionnaire: full course parity / ~10 topics across all 5 strands of 0580 / `level` omitted unless tier-specific (2 extended-tagged: bounds, quadratics) / original content via 5×2-topic subagent swarm. Plan = 4 phases (swarm → parent integration → gates incl. UX pass on the 2 new hubs → single-commit ship because routes-without-topics AND topics-without-routes both red `verify:sitemaps`; expected indexable 311 → 323).
Verified: plan doc only — no code changed, no gates run. Route-file copies + courses entry + count-churn checklist enumerated in the doc (§4, §6).
Next: execute plan Phase A (swarm) when scheduled; standing queue otherwise unchanged (E4.2 infra first, deploy-dev green check on last push, E4.3–E5, illustrations 90/217, og:image, 375px chrome nits).
Notes: the §2.2 ordering trap is the plan's load-bearing constraint — content + routes + counts in ONE commit; there is no green intermediate state. Mock sampling needs the 10-topic pool to cover {easy:5, medium:9, hard:6} per paper — check `buildQuestionSet` shortfall behaviour in Phase C.

---

## 2026-09-06 — Admin consoles: breadcrumb back-path (Account) + mobile crumb hiding
Git HEAD: `28a4763` (develop, tree dirty — this fix + entry uncommitted)
Done: user-reported UX gap — once inside /admin/analytics or /admin/dynamodb the only top-nav way out was Home (the consoles are reached from the Admin console section on /account). Breadcrumbs on both pages (all 4 render states: signed-out prompt + signed-in) are now `Home › Account › <Console>`, restoring the real parent. Side effect caught by screenshots: the 3rd crumb pushed the text-2xl h1 under the fixed top-right account/theme pill at 375px (the pre-existing waived collision class), so `Breadcrumbs` gained an opt-in `hideOnMobile` on intermediate items — below `sm` the Account crumb (and its chevron) drops and the trail renders exactly as before; ≥640px shows the full trail. Tests: new e2e round-trip in analytics.spec (dashboard → Account crumb → /account → Admin console "Analytics" link → back, asserts URL + heading) and a crumb test in admin-dynamodb.spec (Account crumb → /account → console link href). Distinct admin email per test (dummy per-IP OTP budget is shared across sign-ins in one spec run).
Verified: `npx tsc --noEmit` clean; `npm test` 1265/1265 ✓; e2e analytics + admin-dynamodb Desktop Chrome `--workers=1` **16/16 ✓** (new tests fail-by-absence proven? no — added after the fix; the round-trip test is the regression guard); eslint 0 errors on touched files (4 warnings = pre-existing set-state-in-effect, identical on stashed baseline); screenshots at 375 + 1280 of both pages' breadcrumb nav reviewed in-session — mobile trail byte-equivalent layout to pre-change (Home › Console, clears the pill), desktop full trail. UX-review subagent pass **waived**: change is one extra crumb in the existing Breadcrumbs component, no new visual language; both breakpoints screenshot-verified in-session.
Next: standing queue unchanged — E4.2 infra terraform + STRIPE_ENV secret, E4.3 UI, E4.4 webhook hardening, E4.5 soft-launch, E5; re-run deploy-dev to confirm the smoke-retry fix green; S6 IGCSE pilot; illustrations (90/217); og:image decision; 375px chrome nits (contact bubble/footer overlap, nav 5th label) still open.
Notes: `hideOnMobile` is opt-in per item — do NOT turn it on for the first (Home) or last (current) crumb; the h1 must stay visible at all widths. The pill-adjacency collision remains waived site-wide for long h1s; this fix only keeps the admin pages out of it.

## 2026-09-05 — CI: smoke check retry (dev deploy flake fix)
Git HEAD: `f279e2f` (develop, tree dirty; this entry + ci.yml fix uncommitted)
Done: `deploy-dev` (and `deploy-prod` for symmetry) Smoke-check step now wraps all curls in an escalating retry — initial run, retry after 5s, retry after another 10s, then fail — instead of a single `curl -fsS` with no retry (commit `cfe2985` was a naive 5×5s loop; this is the agreed backoff). Diagnosed a dev-deploy failure whose only symptom was `curl -fsS "$SITE_URL/"` exit 1 at the Smoke step. Ruled out a regression: my E4.2 push only adds API-route handlers + the subscriptions module + a Lambda zip; `build:static` stashes `src/app/api` aside so the static export (and the homepage HTML) is untouched, and the live dev homepage returns **200** now. Root cause = transient curl blip immediately after the `/*` CloudFront invalidation (no retry in the step).
Verified: js-yaml parses the workflow (7 jobs intact); both smoke `run:` blocks pass `bash -n`; synthetic run confirms a persistent failure still fails all 5 attempts and keeps the step red (retry does NOT mask real regressions). Not deployed yet — CI runs it on next push/dispatch.
Next: re-run deploy-dev to confirm green; if it still fails, the failure is real (not a flake) and needs infra investigation, not more retries. Standing queue otherwise unchanged (E4.2 infra terraform + STRIPE_ENV secret, E4.3 UI, E4.4 webhook hardening, E4.5 soft-launch, E5).
Notes: a flaky smoke must NOT be "fixed" by loosening assertions (e.g. dropping the 403 gate check) — that would reopen the DEV allowlist hole or hide a real outage. The retry is the right layer; the assertions stay strict.

---

## 2026-09-05 — E4.2 billing endpoints + Lambda (handler slice, uncommitted)
Git HEAD: `3e70db5` (develop; data-model+dummy already committed, this slice on top)
Done: **E4.2 handler layer complete** (plan §6.2). New `src/lib/subscriptions/http-handler.ts` (`handleCheckoutPost` 401/403/400/409/429/503/502, `handlePortalPost` 409 `no_billing_account`, `handleStatusGet` stale re-read, `handleWebhookPost` signature→idempotency→applyEvent re-read, `handleSubscriptionsHealth` table-probe+`STRIPE_ENV`), Next routes `src/app/api/subscriptions/{route,checkout,portal,status,_health}.ts`, `lambda/subscriptions/index.ts` (bare path = webhook), `scripts/serve-static.ts` + `scripts/build-lambdas.sh` wired. Supporting changes: `auth/types.ts` `tierFromSubscription` + `updateUser` accepts `tier`; `auth/dummy.ts` + `auth/dynamodb-storage.ts` tier passthrough; `auth/dev-gate.ts` `isProdRequest`; `subscriptions/{types,deps}.ts` budgets/config/`resolveStripeMode`/`originForRequest`/stale. **27 handler tests** green (401/403/400/409/429/503, webhook accept+reject+idempotency, stale self-heal, downgrade leak-close, `_health`). Root-cause of an earlier all-red run was a test-harness bug (handler calls missing `ctx.deps`), NOT src; fixed and cleaned.
Verified: `tsc --noEmit` clean; `npm test` 1265/1265 ✓; `eslint` clean on changed files; `npm run build:lambda` builds `subscriptions-lambda.zip`. **Live Stripe client deferred** (plan §6.3): `stripeFor` returns `null` → 503 `billing_unavailable` until E4.0 account + prod wiring exists (NOT a stubbed half-working path).
Next: **E4.2 infra** — `terraform/modules/subscriptions_api` (Lambda + Function URL + IAM incl. the new `octav-subscriptions` GetItem/Update + `octav-rate-limits` charge-budget grant), CloudFront `/api/subscriptions`(exact)+`/api/subscriptions/*` behaviours listed **before** `/api/*`, `STRIPE_ENV` secret (single-line JSON, both test+live key sets) threaded from CI, serve-static + deploy smoke for billing. Then E4.3 Checkout/Portal/UI, E4.4 webhook+tier sync hardening (**keep strong model**), E4.5 soft-launch, E5 server-served premium content. E4.0 (Stripe account) user-owned, can run in parallel.
Notes: **(1) Dummy Stripe client works in SECONDS; the handler `clock` works in MILLISECONDS** — keep the two clock conventions separate in tests (`makeCtx` now splits `clockMs`/`clockSec`). **(2)** `resolveStripeMode` is fail-safe: live ONLY when `X-Octav-Env: prod` (lower-cased, CloudFront-overwritten) AND the live key set is present; a client `PROD`/`prod` with no live keys resolves test. The spoof guard is the CloudFront Function overwriting the header, not case-sensitivity. **(3)** `_health` does a table probe + `STRIPE_ENV` presence and NO Stripe network call — a wiped/partial secret surfaces at deploy without coupling to Stripe uptime.

---


## 2026-09-05 — E4.1 DONE: DEV access gate (handlers + infra)
Git HEAD: `780cd31` (develop, tree clean; 2 commits pushed this half: `b83bd0c` handlers, `780cd31` infra)
Done: **E4.1 complete** (docs/stripe-subscriptions-plan.md §6.8). (1) `src/lib/auth/dev-gate.ts` + wired into every authenticated `/api/*` handler — progress GET+POST, leaderboard, feedback POST, analytics summary, admin ×2, auth `/me` — and `request-otp` gated on the submitted email **before** any OTP counter or email is spent, so a non-allowlisted address can never obtain a DEV session. 10 unit tests. (2) Infra: new `api_env_header` CloudFront viewer-request Function sets `X-Octav-Env` to the distribution's own label, **overwriting** any client value, associated with all 10 `/api/*` behaviours; `dev_allowed_emails` (sensitive) threaded as `DEV_ALLOWED_EMAILS` into the 6 Lambdas running gated handlers; CI passes `TF_VAR_dev_allowed_emails` from **both** deploy jobs and deploy-dev's smoke now asserts **403** on request-otp (prod keeps 200/429). Also pinned the trial-cancellation design (`6cb3781`): cancel sets `cancel_at_period_end=true`, no invoice is ever generated so no refund is needed, and Stripe stays the source of truth with DynamoDB as a self-healing cache.
Verified: `npm test` **1224/1224** ✓; `tsc --noEmit` clean; `eslint` clean; `terraform fmt -check` + `validate` clean on **both** `modules/site` (after a local `init -backend=false`) and `envs/prod`; CI YAML parses and both deploy jobs carry the var with the right per-job smoke assertion. **No apply** (CI-only rule) — the cloudfront Function is therefore NOT live until deploy-dev runs.
Next: **E4.2** — data model + `subscriptions` Lambda + CloudFront `/api/subscriptions` behaviour + `STRIPE_ENV` secret + dummy + `_health` (plan §6.2–6.7). Then E4.3 Checkout/Portal/UI, E4.4 webhook+tier sync (**keep on the strong model**), E4.5 soft-launch, E5 server-served premium content. Standing queue: native InvokedViaFunctionUrl, reserved_concurrent_executions (quota-blocked), illustrations (90/217), S6 IGCSE (0 topics), DP beyond maths, og:image, 375px chrome nits. E4.0 (Stripe account setup) is user-owned and can run in parallel.
Notes (three things a future session must not undo): **(1) BOTH distributions get the env-marker Function**, not just dev — without the overwrite on PROD a client can send `x-octav-env: dev` and give every non-allowlisted user a 403 (a trivially triggerable prod outage), and without it on DEV a client sends `prod` and bypasses the gate. **(2) BOTH deploy jobs must pass `TF_VAR_dev_allowed_emails`** — they apply the same Terraform root, so a job that omits it wipes the value back to empty. **(3) An empty `DEV_ALLOWED_EMAILS` leaves the gate INERT by design** (a missing secret must not brick staging); the deploy-dev 403 smoke is the guard from the other side, so a red deploy-dev smoke can mean "secret unset" as well as "gate broken" — check the secret first. Deliberately left open: `*/_health` probes, analytics ingest, Contact POST and feedback GET (documented carve-outs). Carve-out rationale: `_health` never resolves a session (CI smoke must keep working), and closing analytics ingest would erase the dev/prod traffic split the host-preserving Function exists to keep.

---

## 2026-09-05 — E4 Stripe plan drafted (docs/stripe-subscriptions-plan.md)
Git HEAD: `cf0853a` (develop, tree dirty — new plan doc + this entry uncommitted; 3 prior commits pushed)
Done: committed + pushed the quick-wins sweep and S4 JSON-LD as 3 commits (`3683196` fix(content) KaTeX/year-tags/prebuild hook, `1132033` feat(seo) S4 JSON-LD, `cf0853a` docs PROGRESS). Then drafted **`docs/stripe-subscriptions-plan.md`** — E4 (Stripe billing) + E5 (server-served premium content), with the user's locked decisions: USD $20/mo + $200/yr, markets UK/UAE/SG/DE/CH/IN/AU/**HK**, v1 = hosted Checkout + Portal with the §2.9 Feature/Entitlement tables deferred, one subscription covers all child profiles, 14-day trial, HK-based business (no Stripe account yet), premium content moves server-served, keys stay in GitHub secrets (keys→SSM dropped from the queue).
Verified: plan is a doc only — no code changed, no gates run. Fee/tax figures sourced from Stripe's HK pricing + Tax docs and Checkout trial docs (cited in §10).
Next: **E4.1 (DEV access control)** recommended first, then E4.2 `subscriptions` Lambda → E4.3 Checkout/Portal/UI → E4.4 webhook + tier sync → E4.5 soft-launch → **E5 server-served premium content**. E4.0 Stripe account setup is user-owned and can run in parallel. Standing queue otherwise unchanged: native InvokedViaFunctionUrl, reserved_concurrent_executions (quota-blocked), illustrations (90/217 topics), S6 IGCSE (0 topics), DP beyond maths, og:image, 375px chrome nits. **keys→SSM dropped from the queue** (user decision 9: secrets stay in GitHub Actions, no local terraform apply).
Notes (the three findings that shaped the design): **(1) dev and prod share the same Lambdas AND the same DynamoDB tables**, so a single `subscriptions` Lambda serves both origins — the plan selects test-vs-live keys **by request origin** with a hard assertion that a dev-origin request can never resolve the live key; and it closes the pre-existing hole where **anyone could use dev.octavlearning.com against production data** via the new DEV allowlist (§6.8). **(2) Tax is collected from the customer on top of the price and does NOT reduce our $20** — HK has no VAT/GST, so the whole exposure is cross-border B2C digital services (UK/EU/AU/SG/UAE/IN), where several regimes require non-resident registration from the first sale. Stripe Tax is supported for HK-based businesses; Tax Complete chosen; I am not a tax adviser (flagged in the plan). **Card storage answered: we never touch card data** — hosted Checkout keeps us in PCI SAQ A; we store only `stripeCustomerId`/`stripeSubscriptionId`/status/dates and card brand + last4 for the billing UI.
Notes (decisions locked this session, plan §0.1 rows 10–14): trial **collects the card at start** (`payment_method_collection=always`, no charge during trial); Stripe account = **individual/sole proprietor with HKID**; settlement **USD** (contingent — see §0.2 item 2); **Tax Complete**; **DEV `/api/*` allowlist** = yong.ouyang@gmail.com, evanling@gmail.com, louise.rx.ouyang@gmail.com, gzkerry@hotmail.com. **Two items I could NOT verify** (Stripe's HK pages are JS-rendered and unreadable to my fetcher), recorded as confirm-at-setup in plan §0.2: (a) whether Stripe HK offers Individual/sole-proprietor with HKID; (b) whether Stripe will pay out USD to an **HK-located** USD account — Stripe documents multi-currency settlement as available in HK, but also says bank accounts "generally must be located in a country where the settlement currency is an official currency", so the USD destination may need to be US-based. Fallback = settle HKD, ~2% conversion, monthly net $18.52 vs $19.02 (~2.5% revenue difference), not a blocker.

---

## 2026-09-05 — Quick-wins sweep (KaTeX, year tags, prebuild hook) + S4 JSON-LD shipped
Git HEAD: `ecc2468` (develop, tree dirty — 15 modified + 3 new files, not committed)
Done: (1) **KaTeX render bugs** — the 5 production notes that crammed two display-math (`$$`) blocks on one line (math-dp-ai-complex-numbers, math-dp-ai-matrices ×2, math-yr8-linear-equations, physics-simple-machines-1) now put each block on its own line; fixed by a scripted pass over the parsed JSON (backslash-free anchors). (2) **Year tags** — `bio-reproduction-1` → year 8 (Human Reproduction is Y8 by sibling context), `phys-energy-resources-1` → year 7 (Energy is Y7). (3) **`prebuild:static` hook** in package.json = `rm -rf .next/dev` (kills the stale-`.next/dev`-breaks-`next build` footgun, which had bitten twice). (4) **S4 JSON-LD landed** — new `src/components/json-ld.tsx` (the only JSON-LD renderer), `src/lib/seo/organization.ts` (org graph: EducationalOrganization + WebSite, mounted once in `src/app/layout.tsx`), `src/lib/seo/course.ts` (`courseNode` + `breadcrumbNode`, mounted on the study page). KS3 correctly omits `educationalCredentialAwarded` (no award); IGCSE/DP emit it via `credentialFor`. (5) **Durable `audit:content` rule** `multi_display_math` (severity error) + 4 unit tests, so the two-blocks-per-line bug can never ship silently again.
Verified: `npm run audit:content` 0/0 ✓; `validate:content` ✓; `generate:registry` green (10 subjects, 217 topics); `npm test` **1214/1214** ✓ (4 new audit + 4 new seo tests); `tsc --noEmit` clean; `eslint` clean on all touched files; **`npm run build:static` green** + `verify:sitemaps` 311/311; extracted `application/ld+json` from `out/index.html` and `out/subjects/math/math-yr7-angles/study.html` and JSON-parsed it — home shows EducationalOrganization+WebSite, study shows Course(Angles, code MATH-KS3-Y7-ANGLES, no credential) + 4-step BreadcrumbList (Home→KS3 hub→KS3 Math→Angles).
Next: Standing queue unchanged at the strategy level — **E4 Stripe** (revenue, outline-only plan), **keys→SSM** (unblocks local terraform applies), **reserved_concurrent_executions** (needs quota increase), **illustrations** (90/217 topics still have none), **S6 IGCSE content** (0 topics; highest-volume query family + unlocks `/igcse` sitemap leg — recommend piloting IGCSE Maths 0580). Small queue items resolved this session: the 5 KaTeX `$$` bugs, the 2 KS3 year tags, the 375px chrome overlaps (still open — see Notes), prebuild hook. og:image design decision still open.
Notes: **Gotcha that cost a revert:** `String.replaceAll(from, to)` treats `$$` in the *replacement* as a single `$`, so my first KaTeX pass silently collapsed every `$$…$$` into `$…$$` and broke the audit (13 errors, 27 warnings) by unbalancing the math delimiter state machine in `findLatexIssues`. Fixed by using a function replacer `() => op.to` and reverting the 4 corrupted files. Lesson: never use a string-literal `to` containing `$$` with replaceAll — use a function. The 375px chrome nits (Contact bubble over footer, nav clipping 5th label) were NOT done this session — they need a layout decision + the standing UX-review subagent pass, defensible to defer. The JSON-LD `courseCode` uniqueness test (seo.test.ts) already covered 217/217 uniqueness from S2a; S4 added node-shape + KS3-credential-omission + breadcrumb-step tests. Not committed — user to review then commit; `FEEDBACK_ENV` etc. unchanged so no deploy side effects from the uncommitted tree.
> Read the last 2–3 entries before starting work; append one entry when done.
> See `AGENTS.md` for the entry format rules.

---

## 2026-09-03 — S5 DONE: GSC verified + sitemap submitted; Bing imported (48 h lag)
Git HEAD: `3d06c9c` (develop)
Done: user completed the console half of S5 — GSC **domain** property `octavlearning.com` verified via DNS TXT at the registrar (DNS lives outside Route53/terraform, per plan §4.4 item 5's DNS-preferred route), `https://octavlearning.com/sitemap/index.xml` submitted successfully; Bing Webmaster Tools imported from GSC (Bing warns imported-site data/reports take up to 48 h — user re-checks over the weekend). Plan §5 S5 row marked DONE.
Verified: user-reported console success; IndexNow half already proven live end-to-end earlier today (CI run 223).
Next: user confirms Bing import data landed (weekend); watch GSC "Discovered – currently not indexed" ratio over coming weeks; then S4 JSON-LD, og:image design decision. Standing queue unchanged.
Notes: S5 is the last sitemap/discovery plumbing — remaining SEO upside is S4 (JSON-LD entity clarity) and S6 (IGCSE content, the biggest one).

---

## 2026-09-03 — S5 IndexNow LIVE end-to-end; GSC/Bing steps queued for user
Git HEAD: `9ff3044` (main; committed `c142432` on develop, pushed, merged to main, pushed)
Done: IndexNow half of S5 per plan §4.4 item 4: (1) `scripts/ping-indexnow.mjs` + `ping:indexnow` npm script — reads `public/sitemap/index.xml`, remaps child `<loc>`s onto `--origin` (the verify:seo:live trick; sitemap locs are absolute prod URLs by design), POSTs to `api.indexnow.org/indexnow`, no-ops when `INDEXNOW_KEY` is unset (so the CI step is unconditional), exits 1 on non-200/202. (2) `ci.yml` both deploy jobs: `INDEXNOW_KEY` env from the secret, a `Write IndexNow key file` step (`printf %s "$INDEXNOW_KEY" > out/$INDEXNOW_KEY.txt`) BEFORE `Sync static site to S3` (the sync is `--delete`, so the file must be in `out/` first), and `Ping IndexNow` right after `Invalidate CloudFront`. (3) Generated the 32-hex key locally; user added it as the `INDEXNOW_KEY` repo secret (`gh` CLI not installed locally). (4) AGENTS.md CI bullet + plan §5 S5 row updated.
Verified: script no-op path exit 0; malformed-key path exit 1; real call with a dummy 32-hex key → **HTTP 202, 4 child sitemaps pinged** (api.indexnow.org defers key validation, as expected); `yaml valid` on ci.yml ✓ + parsed step order correct in both jobs. **End-to-end: user set the secret mid-pipeline (secrets resolve per job start), main merge `9ff3044` → CI run 223 ALL gates green → `deploy-prod` success with `Write IndexNow key file` + `Ping IndexNow` steps SUCCESS → `curl https://octavlearning.com/<KEY>.txt` returns the key verbatim.** Live SEO verification (prod) also green on the same run.
Next: USER — GSC + Bing Webmaster verification (DNS preferred: add each console's TXT record at the registrar — DNS is NOT in Route53/terraform) then submit `https://octavlearning.com/sitemap/index.xml` in both; Bing accepts GSC import. Then S4 JSON-LD, og:image decision. Standing queue unchanged.
Notes: IndexNow key file is served at site root and contains the key verbatim (IndexNow spec) — it is NOT a secret worth protecting (it only authorizes URL-submission for our own host), but it lives only in `out/` at deploy time, never in the repo. Dev pings use the cloudfront.net origin — harmless: IndexNow just ingests the dev host's sitemaps (dev is globally noindex'd, so nothing gets indexed).

---

## 2026-09-03 — Prod live SEO verification PASSED (post-merge apex sweep)
Git HEAD: `76fa0a9` (develop, tree clean)
Done: the develop→main PR (#16, merge `43cdc6a`) shipped sitemaps/hubs/robots v2 to prod, so the 2026-09-02 "NOT verified: prod" gap was closed: ran `verify:seo:live --all` against https://octavlearning.com.
Verified: robots.txt 200 (29 lines); sitemap index + 4 children live, 311 URLs; www→apex 301 and http→https 301; prod sends no x-robots-tag; 311 indexable pages all unique titles / prod-pinned canonicals / no noindex / no KaTeX leakage; 40 quiz/flashcard URLs noindex+follow with canonical → /study; 12/12 freshness probes byte-identical to the local build. Bonus probes: dev apex still carries `x-robots-tag: noindex, follow` (S0 live, correct); prod `/api/contact/_health` + `/api/progress/_health` 200, `/api/feedback` `{configured:true}`, `/api/auth/me` 401.
Next: **S5** — GSC/Bing verification + `INDEXNOW_KEY` secret + submit `sitemap/index.xml`; og:image design decision. Standing queue unchanged (E4 Stripe, keys→SSM, reserved_concurrent_executions, illustrations for 66 topics, KS3 year-tag cleanup, S4 JSON-LD, S6 IGCSE, the 5 `$$`-on-one-line KaTeX content bugs).
Notes: prod SEO is now fully green end-to-end (build gate + origin gate); nothing blocking except S5's user-owned steps (GSC/Bing account access, repo secret).

---

## 2026-09-02 — SEO live verification + S2b/S3 shipped (sitemaps deploy; hubs live; robots v2)
Git HEAD: `486390a` (develop, tree clean after commit)
Done: (1) **new `scripts/verify-seo-live.ts`** + `verify:seo:live` — the origin-facing SEO gate (sitemap reachability, per-page robots/canonical/title/description, edge headers, redirects, build-vs-live freshness; `--all`/`--env=dev`/`--origin`/`--sample`). Its first run found the P0: `public/sitemap/` is gitignored and NOTHING ever called `generate:sitemaps` → every sitemap URL 404'd in both envs while the local `--verify` gate stayed green. (2) **S3 hub routes** (`d6b5e3f`, worker subagent): 13 pages `/ks3`, `/ks3/<subject>`×10, `/ibdp`, `/ibdp/math` — registry-derived via new `src/lib/seo/hubs.ts` (no hardcoding, no `/igcse`), pageMeta + hreflang alternates, breadcrumbs, hero KS3/IB DP discovery links. (3) **step-3 fixes** (`8e4957c`): `/account` title → 'Your account' (was the double-brand defect class); homepage `page.tsx` → server wrapper + `HomePageClient` with `pageMeta(absolute:true)` → canonical + index robots, title exactly "Octav Learning", zero DOM change. (4) **S2b** (`c72f229`): `build:static` = generate && build && verify (plan §1.4's verbatim wiring, never applied since 2026-08-31); `robots.ts` v2 per plan §4.1 (Sitemap: line; answer engines incl. ChatGPT-User explicitly allowed; non-page surfaces Disallow'd); ci.yml post-deploy **Live SEO verification** step on both deploy jobs; AGENTS.md CI bullet updated. (5) `486390a`: verify:seo:live remaps sitemap child `<loc>`s (absolute prod URLs by design) onto the checked origin — the dev gate's first CI run fetched them from prod (no sitemap there yet) and went red.
Verified: `verify:sitemaps` green — **311 sitemap URLs all live + indexable, 511 noindex excluded**; npm test **1206/1206**; tsc + eslint clean; e2e seo+app Desktop 31/31 (2 new hub tests + homepage canonical test); `build:static` green; **UX pass: 24 screenshots** (6 pages × 375/1280 × light/dark, /tmp/hub-ux) reviewed in-session against UX_GUIDELINES — pass, nits only (pre-existing contact-bubble overlap; long index pages). Fresh-context subagent UX pass attempted 3× and killed by provider timeouts — parent did the review instead (waived with reason: infra failure). **CI run 33676316873: all jobs green incl. `Live SEO verification (dev)` success**; `verify:seo:live --all` **PASSES on dev.octavlearning.com** (sitemap live: index + 4 children, 311 URLs). NOT verified: prod (sitemap absent until main merges).
Next: **create + merge a develop→main PR (none open)** to ship sitemaps/hubs/robots v2 to prod, then `verify:seo:live --all` against the apex; **S5** — GSC/Bing verification (hashes or DNS) + `INDEXNOW_KEY` secret + submit `sitemap/index.xml` (plan §4.4 items 4–5); **og:image** needs a design decision (1200×630 asset; zero plan exists). Standing queue: E4 Stripe, keys→SSM, reserved_concurrent_executions, illustrations for 66 topics, KS3 year-tag cleanup, S4 JSON-LD, S6 IGCSE, the 5 `$$`-on-one-line KaTeX content bugs; optional: 3 German titles at 66–67 chars.
Notes: **plan S2b gate deviation** — `check:sitemaps` NOT added to build-and-test: `public/sitemap/` is gitignored so a fresh checkout has no baseline and `--check` would always fail there; the real CI gate is `verify:sitemaps` inside `build:static` on the deploy jobs. **Subagent infra was flaky tonight**: fork-context child died on a provider request timeout (~160k inherited tokens/turn); fresh-context worker finished the implementation but died at the 60-min cap exactly as it started gates; reviewer died at 2 turns. Pattern for future sessions: fresh context always, tasks ≤ ~30 min of work, parent finishes gates. verify:seo:live expectations: root canonical renders WITHOUT trailing slash; dev canonicals point at prod by design (metadataBase pinned) — that is correct staging behaviour, not a defect.

---

## 2026-09-02 — SCA gate unblocked: postcss-selector-parser 6.1.2 → 6.1.4 (first npm `overrides`)
Git HEAD: `7a17273` + this commit (develop, tree clean after commit)
Done: `ci.yml`'s OSV job (`--fail-on-vuln=true`) went red on **GHSA-w9m9-85wc-3x92** (Medium 4.3) in `postcss-selector-parser@6.1.2` — a *transitive* dep of `tailwindcss@3.4.19` (also reached via `postcss-nested`), so it blocks the deploy-dev `needs`. `npm update` cannot reach the fix: tailwind 3 declares `^6.1.2` and no 3.x release bumps the pin. Added `"overrides": { "postcss-selector-parser": "^6.1.3" }` to `package.json` — the repo's **first** overrides block — resolving to **6.1.4** deliberately kept on the 6.x line (`^` not `>=`: a v7 override satisfies npm but breaks tailwind's `^6.1.2` contract; it resolved to 7.1.5 on the first attempt and was walked back). `package-lock.json` now carries two nested 6.1.4 copies (`node_modules/tailwindcss/node_modules/…`, `node_modules/postcss-nested/node_modules/…`) and **no** hoisted entry — npm nests override-scoped resolutions; the 2 duplicated packages are ~17KB of build-time tooling, harmless.
Verified: `osv-scanner scan --lockfile package-lock.json` and `osv-scanner scan -r .` (the CI `security:sca` form) both **"No issues found"** (was 1 medium, 0 ignored); `npm audit` 0 vulnerabilities; `npm test` **1200/1200** ✓; `npm run build:static` ✓ all 809 routes prerendered, and the built CSS was inspected to prove Tailwind still compiles the selector-parsing features — `md\:grid-cols-3` (variant), `rounded-\[14px\]` (arbitrary value), `.pressable` (nested), `group-hover`, `@media (min-width:768px)` all present; `npm run lint` 0 errors / 27 warnings (= documented baseline). **Not run:** e2e (the dep is build-time CSS tooling, no runtime surface — waived), content/sitemap gates (no content or route touched), semgrep (no source changed).
Next: unchanged standing queue — E4 Stripe, native InvokedViaFunctionUrl, reserved_concurrent_executions re-enable, keys→SSM, illustrations for the 66 new topics, KS3 year-tag cleanup, S0 live-verify dev x-robots-tag, S3 tier hubs (unblocks S2b robots v2), S4 JSON-LD, S5 IndexNow, S6 IGCSE content, the 5 `$$`-sharing-a-line KaTeX content bugs, and the 3 items from 2026-09-01 (contact-bubble overlap / nav 5th label, per-IP dummy budget when projects share one serve-static, `--workers=1` for illustrations+pwa specs).
Notes: **pattern for future transitive CVEs** — if OSV flags a package not in `package.json`'s dependency lists and no upstream release adopts the fix, add a tight `overrides` pin here rather than widening `osv-scanner.toml` (which the header comment keeps at zero active ignores). A stale `.next/dev` broke `build:static`'s type-check again (2nd occurrence); `rm -rf .next/dev` is the fix — worth a `prebuild:static` hook if it keeps biting.

---

## 2026-09-01 — CI e2e fix: fixed mobile chrome vs scroll-into-view (+ SSR-safe mixed-review draw)
Git HEAD: `91237cb` + this commit (develop, tree clean after commit)
Done: **Root cause of the iPhone SE CI failures** (`app.spec:243` footer Terms link, `flashcard-progress.spec:53` due-card link): Playwright's `scrollIntoViewIfNeeded` scrolls minimally, which parks the target inside the 64px band covered by the fixed bottom nav → "nav subtree intercepts pointer events" forever. Fixed product-side, not test-side: `globals.css` gained `@media (max-width:767.98px) { html { scroll-padding-bottom: calc(4rem + env(safe-area-inset-bottom) + 1rem); scroll-padding-top: calc(1rem + 3rem) } }` (the top reserve is for the floating account/theme pill — screenshots showed the "Browse subjects" anchor jump landing under it; it now clears by 17px). Also defined the `.safe-area-bottom` utility the Nav has referenced since day one (no-op until `viewport-fit=cover`). **Second CI log item — the React hydration error** on /mixed-review: `buildMixedReviewQuestions` called `Math.random()` during render, so the prerendered question ≠ the hydrated one ("server rendered text didn't match the client", tree discarded). `stratifiedSample`/`buildMixedReviewQuestions` now take an optional seed (`seededShuffle`, zero `Math.random`), and `MixedReviewClient` follows the existing `QuizPageClient` pattern (deterministic seed → reseed in an effect → `key` on QuizGame); the reseed is skipped once the learner has answered (`touchedRef`) so late-arriving progress can't clobber a live session. Side benefit: weak mode now actually draws weak topics (progress lands after the first draw). Shared `randomSeed()` moved into `quiz-utils`. `pwa.spec:105` (install button) was a deterministic race — the synthetic `beforeinstallprompt` fired before hydration attached the listener; now re-dispatched under `toPass`. Docs: UX_GUIDELINES scroll-padding rule, AGENTS render-purity convention.
Verified: e2e **all three projects, dev mode, --workers=1: iPhone SE 238 ✓, iPad Pro 237 ✓, Desktop Chrome 249 ✓, 0 failed** (was 2 failed on iPhone SE); **static/prod gate `test:e2e:static` iPhone SE 242 ✓, 0 failed**; pwa.spec Desktop 5/5 ✓ (it fails on HEAD — proved with a stashed baseline build); `npm test` **1200/1200** ✓ (6 new: 4 in a new `mixed-review-client.test.tsx`, 2 in quiz-utils — each new guard re-verified to fail against the pre-fix code); tsc clean; lint 0 errors (28→27 warnings: one new `set-state-in-effect` in MixedReviewClient, matching the accepted QuizPageClient pattern); validate:content ✓, audit:content 0/0 ✓, validate:illustrations ✓, validate:illustration-layout ✓, generate:registry → registry byte-unchanged ✓, check:sitemaps green (was stale, regenerated). UX pass: 8 mobile screenshots (375px, light+dark, prod build) reviewed in-session; no fresh-context subagent pass (none available this session) — **waived with reason: no layout/DOM change, scroll-into-view geometry only.**
Next: standing queue — E4 Stripe, native InvokedViaFunctionUrl, reserved_concurrent_executions re-enable, keys→SSM, illustrations for the 66 new topics, KS3 year-tag cleanup, S0 live-verify the dev x-robots-tag, S3 tier hubs (unblocks S2b robots v2), S4 JSON-LD, S5 IndexNow, S6 IGCSE content, the 5 `$$`-sharing-a-line KaTeX content bugs (PROGRESS 2026-08-31). NEW: (1) at 375px the floating Contact "?" bubble overlaps the footer's last line at full scroll (measured: text bottom 500 vs bubble top 460) and the bottom nav clips its 5th label ("Pr…") — cosmetic, needs a layout decision; (2) `contact.spec:96` + `analytics.spec:77` fail when several Playwright projects share ONE serve-static instance (the dummy per-IP budget is shared) — always run projects separately, as CI does; (3) `illustrations.spec`/`pwa.spec` still need `--workers=1`.
Notes: `pb-24` on `<main>`/`<footer>` only fixes the *static* overlap — fixed chrome must ALSO be reserved as `scroll-padding`, or every scroll-into-view lands under it; keep the two in sync if the nav/pill changes size. `vi.stubGlobal('Math', { ...Math, random })` is a trap (Math's props are non-enumerable → the stub has no `abs`/`floor`) — the two affected specs now use `vi.spyOn(Math,'random')`. A hydration mismatch surfaces on Playwright's `pageerror` channel, not `console`, and is NOT reliably reproducible from a `sort(() => Math.random()-0.5)` draw (biased sort often leaves the head in place) — which is why the guard is a unit test on the render-phase seed rather than an e2e console assertion.

---

## 2026-08-31 — S0 dev noindex (CloudFront, DEV-only) + S1 per-page metadata on all 809 routes
Git HEAD: `ab6268b` (develop, tree dirty — SEO work uncommitted, awaiting review)
Done: **S0** `terraform/modules/site/main.tf` — new `aws_cloudfront_function.dev_noindex` (`count = var.dev_brand_rewrite ? 1 : 0`) associated to the DEV distribution's default behavior as `viewer-response`, setting `x-robots-tag: noindex, follow`; `module.site_prod` is untouched (no flag → no count → no association). **S1** new `src/lib/seo/{text,page-meta,meta,assessments,topic-ref}.ts` + `generateMetadata`/`metadata` on EVERY route: 217 study (brand-free, curriculum-qualified: "Angles — KS3 Year 7 Maths"), 434 quiz/flashcards (`noindex, follow` + canonical → /study), 10 subject pages, 3 assessment hubs, 13 diagnostics, 13 ladder overviews, 65 ladder levels (1–2 index / 3–5 noindex), 17 timed mocks (noindex — premium), 26 paper sets (set 1 index / 2+ noindex), pricing/terms (brand-duplication fixed), offline/leaderboard/login/mixed-review, and segment `layout.tsx` noindex wrappers for the `'use client'` pages /account /progress /admin (client pages cannot export metadata). Indexability is READ FROM the entitlement helpers (`isFreePaperSet`/`isFreeLadderLevel`), not copied. `scripts/generate-sitemaps.ts --verify` upgraded to 3 cross-checks (404 / sitemap∩noindex / indexable-not-in-sitemap) and now emits `/papers`, which the audit found missing. Docs: `docs/seo-technical-plan.md` §6 + §5 table updated.
Verified (full sweep, all gates): `npm test` **1192/1192** ✓ (26 new SEO tests incl. a 23 115-string KaTeX-leak sweep); `npx tsc --noEmit` ✓; `npm run lint` — **0 errors, and 0 problems in ANY file touched here** (the 26 warnings are the pre-existing react-hooks set-state-in-effect/globals ones); `validate:content` ✓; `audit:content` 0/0 ✓; `validate:illustrations` ✓; `validate:illustration-layout` ✓; `generate:registry` → registry byte-unchanged ✓; `npm run build:static` ✓ then walked all 809 `out/*.html`: **298 indexable / 511 noindex, 0 duplicate titles among indexable pages, 0 sitemap∩noindex conflicts, 0 indexable pages missing from a sitemap**; `check:sitemaps` green (311 URLs), `--verify` red on exactly the 13 unbuilt hubs (and green when stub hub files are added — both directions proven); **e2e Desktop Chrome dev-mode 249/249 ✓**; **`test:e2e:static` at CI parity (`--workers=1`) on the FINAL tree: 254 passed, 3 skipped, 0 failed ✓**; new `tests/e2e/seo.spec.ts` (9 tests) green in both modes. Flake notes (verified against the stashed baseline, so pre-existing, not from this work): `pwa.spec:105` install-button failed on one earlier run and passed on the final one; `illustrations.spec` fails a RANDOM topic under multi-worker local runs — use `--workers=1`. Terraform: `fmt -check` ✓, `validate` ✓, read-only `plan` = +1 create / ~1 update on `module.site` only, `module.site_prod` absent from the diff (apply is CI-only, so the dev header is not yet live).


Next: **live-verify S0** after the next deploy-dev (`curl -I https://dev.octavlearning.com/` must show `x-robots-tag`); S1 **UX-review pass is waived, not run** (head-only change — no layout/DOM; the visible effect is the browser-tab title, which is a copy review, so run the screenshot pass if we touch visible chrome next); then **S3 tier hub routes** (unblocks S2b robots v2, which must not ship before the hubs — `--verify` fails on those 13 URLs by design); S4 JSON-LD mount (`courseNode`/`orgNodes` already drafted in the plan); S5 IndexNow + Bing/GSC verification; **S6 IGCSE content**.
Notes: **environment fixes, both cost me a detour** — (1) this working copy's `node_modules` was a pnpm symlink farm with an *extraneous* `eslint-plugin-react-hooks`, which made `npm run lint` die with `Cannot redefine plugin "react-hooks"` (it is NOT a repo bug — `npm ci` fixed it; also note Playwright self-updates to 1.62.1 here while package.json pins 1.60, so `npx playwright install` may be needed); (2) running `next dev` regenerates `.next/dev/types/validator.ts`, which then breaks `npm run build:static` — `rm -rf .next/dev` after any dev-server run; and (3) `illustrations.spec` and `pwa.spec:105` flake nondeterministically under multi-worker local runs (baseline too) — run e2e with `--workers=1` to match CI. **Pre-existing content bug found, NOT fixed here:** `math-dp-ai-complex-numbers` note n1 renders a red KaTeX ParseError in production because two `$$…$$` blocks share one line with prose (`… = -6$$,   not $$\sqrt{36} = 6$$`); exactly 5 such lines exist site-wide (also in math-dp-ai-matrices ×2, math-yr8-linear-equations, phys-simple-machines-1) and `validate:content`/`audit:content` have no rule for them — the fix is either one-`$$`-per-line content edits or a `StudyNoteBody` guard, and it deserves its own content pass. Notes: decisions a future session must not silently revisit — (1) topic-leaf titles are deliberately BRAND-FREE (`title:{absolute})`: with the template suffix 121/217 titles clipped, without it 20; hubs keep the brand. (2) `subjectSeoName()` renders "Math" as **"Maths" in metadata only** — the UI keeps `subjects.json` names (UK/Gulf search demand). (3) widths are budgeted in DISPLAY CELLS (CJK = 2) because "Fairy Tales & Fables (童话与寓言)" is 28 chars / 33 cells. (4) `pageMeta()` is the ONLY sanctioned title builder: a title string that repeats the brand renders it twice (that was the live /pricing defect). (5) noindex+follow everywhere it applies; never a robots.txt Disallow for those, or the directive stops being readable. (6) ladder/paper titles must stay distinct per level/set — duplicate-title detection over `out/` is the guard. (7) `/papers` was indexable-but-unsubmitted before this pass; re-run `--verify` after ANY route change.

---

## 2026-08-31 — Technical SEO architecture (docs/seo-technical-plan.md) + sitemap generator landed
Git HEAD: `ab6268b` (develop, tree dirty — new files uncommitted, awaiting review)
Done: senior-SEO-architect deliverable for Google+Bing written to **docs/seo-technical-plan.md** (4 parts: curriculum-split sitemaps, JSON-LD, hreflang, robots/crawl-budget). Landed the inert core of it (nothing user-visible, robots.ts untouched on purpose): `src/lib/seo/{site,curriculum,hreflang}.ts` (tier registry ks3/igcse/ibdp ↔ `Stage`, `curriculumLabel`, `credentialFor` — **null for KS3**, `courseCodeFor`, `STUDY_PATH`, H0/H1 hreflang switch), `scripts/generate-sitemaps.ts` (+ npm scripts `generate:sitemaps` / `check:sitemaps` / `verify:sitemaps`), `tests/unit/seo.test.ts` (9 tests), `.xml` MIME in serve-static, `/public/sitemap/` gitignored. **No `src/app/robots.ts` change and no sitemap advertised yet** — see Next.
Verified: generator executed → **310 URLs** (core 26 · ks3 197 · ibdp 20 · assessments 67) + index, IGCSE tier skipped (0 topics); all 5 files parse with `xml.etree`; `--check` green; **`--verify` correctly red on exactly the 13 not-yet-existing tier-hub URLs**; `npm run build:static` green (type-checks scripts/) and `out/sitemap/*.xml` served 200 `application/xml` through serve-static; npm test 1175/1175 ✓; validate:content ✓; audit:content 0/0 ✓. NOT run: e2e (Playwright browser binaries missing in this env — `Executable doesn't exist …chromium_headless_shell-1234`; the 5 pwa.spec "failures" are that, not regressions), lint (`npm run lint` fails at config parse: `Cannot redefine plugin "react-hooks"` — pre-existing/env, unrelated to these files), validate:illustrations*.
Next: **S0 dev noindex** (`dev.octavlearning.com` serves ~800 indexable clones today — `grep -rn noindex src terraform` = 0 hits; fix at the edge, §4.3) → **S1 per-page `generateMetadata`** (every deep page ships `<title>Octav Learning</title>`; verified in the built HTML) → **S3 tier hub routes** → **S2b robots v2** (must follow S3: landing the sitemap first advertises 13 404s) → S4 JSON-LD → S5 IndexNow+Bing verification → **S6 IGCSE content** (biggest real upside; the `/igcse/` leg of the plan is fiction at 0 topics).
Notes: findings that changed the design — there is **no** `/exams/<courseId>` page and **no** `/papers/<courseId>` hub (a naive per-course loop put 26 404s in the sitemap); **all timed mock papers are premium-gated** in `ExamRunnerClient.tsx` so `/exams/<c>/paper-N` must be `noindex`, not sitemap'd; `courseCodeFor` v1 collapsed 217 topics → 156 codes (fixed: keep numeric discriminators, uniqueness now asserted in CI); **`next build` type-checks `scripts/**`**, so a new script is build-blocking; a stale `.next/dev` (1.1 GB) breaks `build:static` type-check locally — `rm -rf .next/dev` first. Standing decisions recorded in the doc: indexable set cut 800 → 310 via `noindex, follow` on quiz/flashcards/app surfaces (crawl budget is NOT the constraint at this size — index quality is); hreflang kept at H0 (`x-default` + `en-GB` self-reference on hubs only) because five regional tags on identical content is the documented anti-pattern; AI-crawler policy refined to block training bots but explicitly **allow** OAI-SearchBot / Claude-SearchBot / Claude-User / PerplexityBot (current robots.ts blocks `ChatGPT-User`).

---

## 2026-08-30 — Apple "fluid" design direction applied (subject-card tiles, .pressable, springs, global reduced-motion)
Git HEAD: `e855340` (develop, tree dirty — awaiting user review/commit)
Done: user picked the fluid direction from 3 Apple-design POCs (docs/apple-poc/{fluid,materials,typography}.html — gitignored, built from ~/.agents/skills/apple-design SKILL.md; keep them for reference). Applied to the live app with the user's constraint (no layout/font-size changes beyond the subject cards): (1) homepage subject cards — emoji now in a 48px rounded-[14px] accent-tinted tile (color-mix 14% bg + 22% inset ring; the 4px accent top border is GONE — the tile carries the accent) with name + "N topics" beside the icon; entrances now critically-damped springs (framer `{type:'spring', bounce:0, duration:0.5}`, stagger capped at 12). (2) New `.pressable` class in globals.css — instant pointer-down `scale(0.97)` 100ms ease-out + colour/shadow transitions, reduced-motion-safe; replaces `transition-colors`/`active:scale-[0.98]` on subject cards, /papers set rows, /exams mock rows (don't mix both — guideline updated). (3) `MotionProvider` (MotionConfig `reducedMotion="user"`) wraps the app in layout.tsx — gates ALL framer-motion animations on the OS setting (closes the known ungated-animation debt). UX_GUIDELINES.md feedback-convention line updated. app.spec accent test now asserts the tile's color-mix (Chromium serializes as `color(srgb … / 0.14)`, not rgba).
Verified: tsc clean; eslint clean on touched files; npm test 1166/1166 ✓; e2e app.spec 19/19 + papers+exams 8/8 Desktop Chrome ✓. UX-review pass (fresh subagent, 13 shots + mid-press capture + reduced-motion emulation): PASS all surfaces — tiles visibly tinted in dark mode, no truncation, press transform matrix(0.97…) confirmed, reduced-motion gates confirmed working, /papers+/exams BYTE-IDENTICAL at rest vs pre-change baseline (0 differing bytes).
Next: user review → commit → CI deploy. Wider fluid rollout candidates if wanted: pressable on more row types (progress/subject pages), spring transitions on QuizGame/PaperRunner card swaps, frosted (materials) chrome later. Standing queue: E4 Stripe, native InvokedViaFunctionUrl, reserved_concurrent_executions re-enable, keys→SSM, illustrations for the 66 new topics, KS3 year-tag cleanup. Candidate next feature: docs/support-bot-plan.md.
Notes: UX waivers: none — zero findings this pass. KaTeX quiz e2e (app.spec:155) flaked once in a full-suite run, passed on retry and in the re-run — watch it. `.gitignore` gained /docs/apple-poc/.

---

## 2026-08-29 — main promoted to prod; UX a11y backlog fixed (paper-detail h1, 44px tap targets)
Git HEAD: `fd70a9c` (main, deploy-prod triggered) + this commit (develop)
Done: (1) Merged develop → main (`fd70a9c`, merge commit — main carries prior promotion merge commits, so no ff) promoting the full papers rollout + tightened CI smoke + /papers say-it-once fix to prod. (2) Fixed the three pre-existing UX-backlog items from the papers UX pass: paper detail page answering phase had no h1 → `currentAsHeading` on the runner's Breadcrumbs (PaperRunnerClient.tsx:349 — established pattern from 7 other pages; completion screen keeps its own h1, no breadcrumbs, so still exactly one h1 per phase); LockedFeature compact lock row 34px → `py-3.5` = 44px exactly; /exams footer free text links (Revision Ladder, free-response sets) ~24px → `py-3` = 44px.
Verified: tsc clean; eslint clean on touched files (one pre-existing react-hooks warn on PaperRunnerClient Date.now, untouched); npm test 1166/1166 ✓; papers+exams e2e 8/8 Desktop Chrome ✓. UX re-review v3 (fresh shots + DOM measurements, mobile/desktop × light/dark): exactly 1 h1 all phases ✓, compact lock rows measured 44px ✓, footer links measured 44px ✓, no crowding/wrap issues.
Next: Standing queue: E4 Stripe, native InvokedViaFunctionUrl, reserved_concurrent_executions re-enable (quota 1000), keys→SSM, illustrations for the 66 new topics, KS3 year-tag cleanup (bio-reproduction-1, phys-energy-resources-1). Candidate next feature: docs/support-bot-plan.md. Remaining known cosmetic: mobile subtitle mid-phrase wrap on /papers rows.
Notes: UX waiver (conscious): at 375px the paper-runner's new text-2xl h1 sits in the same top band as the fixed account/theme pill, so only ~4 glyphs show — the pill adjacency is pre-existing site-wide chrome (v1 review waived the same on subject pages), the h1 fix is a11y-structural, not visual. Possible small follow-up: mobile top padding on the runner or a shorter breadcrumb label. The /exams hero "Start with a free diagnostic" CTA shares the old ~24px text-link pattern — deliberately left (not in the reported findings).

---

## 2026-08-29 — Practice papers for the 5 new courses (geog/hist/ict/chin/germ — all 13 courses now covered)
Git HEAD: `e5b5e47` + this commit (develop)
Done: 10 new free-response sets, 2 per course, closing the "papers for the 5 new courses" queue item. geog-ks3 (pilot, user-approved style: original stimuli, fictional places/countries) + hist-ks3 committed first (`e5b5e47`); ict-ks3, chin-ks3, germ-ks3 authored via a 3-agent swarm (agents forbidden from touching registry/e2e specs to avoid parallel-write races — parent regenerated + updated counts once). Per set: 8 questions, exactly 20 marks, ≥5 distinct topics, 3 easy/3 medium/2 hard ramp, B1 (M1/A1 on calcs) markscheme points, no literal `$`. Subject formats: ICT = code traces/spreadsheet/HTML/AI-bias scenarios; chin/germ = translation, sentence completion, reading comprehension on original passages, guided writing. e2e counts updated to 13 courses with papers (papers.spec 26 set rows / 13 set-2 previews / 13 teases; exams.spec 26 premium + 13 anon free-response links / 13 lock rows; the 17 mock-paper count untouched).
Verified: generate:registry (26 papers) ✓; validate:content ✓; audit:content 0/0 ✓; npm test 1166/1166 ✓; papers+exams e2e 8/8 Desktop Chrome ✓ (run by parent after final count updates). Parent spot-checks: geog/hist read in full (historical facts verified); ICT trace answers re-derived (14; 1,3; 240; IndexError ✓); German grammar claims checked (halb fünf, dative, Ärztin, Nimm imperative, weil verb-final ✓).
Next: Standing queue: E4 Stripe, native InvokedViaFunctionUrl, reserved_concurrent_executions re-enable (quota 1000), keys→SSM, illustrations for the 66 new topics, KS3 year-tag cleanup (bio-reproduction-1, phys-energy-resources-1). Candidate next feature: docs/support-bot-plan.md. Backlog (pre-existing, from the UX pass): paper detail page has no `<h1>` in the answering phase (PaperRunnerClient.tsx — h1 only on completion); LockedFeature compact lock row ~34px tap height (below 44px floor); free text links on /exams ~24px.
Notes: UX-review pass DONE same day (fresh subagent, 12 shots /papers+/exams+paper-detail × mobile/desktop × light/dark): /exams + detail PASS; /papers should-fix APPLIED — 13 repeated full-size premium cards replaced by ONE page-level pitch + compact lock rows per course (src/app/papers/page.tsx, mirroring /exams; papers.spec: 'See Premium plans' 13→1 + new 13 compact-row assertion; page length −35%); re-capture v2 PASS. UX waivers (conscious, pre-existing): the three backlog items above; mobile subtitle mid-phrase wrap. chin-ks3 q8 (set 2) reuses the 亡羊补牢 topic's own wording for correctness; germ-ks3 set-1 reading passage uses only ich war/wir waren past (the travel topic teaches no perfect tense); ict-ks3 avoided `$`-bearing code (absolute references) entirely rather than using fullwidth ＄.

---

## 2026-08-28 — CI smoke tightened: request-otp probe strict 200|429 + Resend-safe probe address
Git HEAD: `ddbf462` (develop, tree dirty — ci.yml + AGENTS.md uncommitted)
Done: the request-otp smoke probe accepted 502 "while SES sandbox" — stale since the Resend swap, and worse: live probing showed the old `ci-probe@example.com` address gets an HTTP 422 from Resend ("use our testing email address instead of domains like example.com") → the probe has silently 502'd on EVERY deploy since Resend went live — exactly the provider-misconfig failure class the smoke exists to catch, invisible. Both deploy jobs now probe with Resend's magic `delivered@resend.dev` (simulated delivery) and accept only `^(200|429)$` — 200 = accepted by Resend, 429 = durable per-email budget consumed by an earlier probe (still proves the DynamoDB path); 502/500 now fail the deploy. Stale SES-sandbox comment block rewritten in both jobs; AGENTS.md CI bullet updated.
Verified: live probes — dev AND prod return **200** with `delivered@resend.dev` (old address: 502; CloudWatch `/aws/lambda/iblearn-auth` shows the Resend 422 validation_error). ci.yml YAML parses (js-yaml). Workflow-only change — no unit/e2e gates applicable.
Next: push develop → the next deploy-dev smoke runs the tightened probe. Standing queue: E4 Stripe, native InvokedViaFunctionUrl, reserved_concurrent_executions re-enable (quota now 1000), keys→SSM, illustrations for the 66 new topics, KS3 year-tag cleanup (bio-reproduction-1, phys-energy-resources-1). Candidate next feature: docs/support-bot-plan.md.
Notes: the old probe address's OTP rows/budget in octav-rate-limits are orphaned but TTL-cleaned. `docs/architecture-evolution-plan.md` B6 row still says 200/429/502 — left as the historical record of what B6 shipped; AGENTS.md is the living contract.

---

## 2026-08-28 — PWA manifest duplication fixed: dev branding moves to the CDN edge (dev_brand_rewrite)
Git HEAD: `63da6c9` (develop, pushed; main promoted via merge `90d3ef5`)
Done: root cause of the `pwa.spec.ts:18` failure — `DevEnvironmentIndicator` mutated the metadata-managed head links client-side; Next 16 head reconciliation re-inserted its own tag → TWO `link[rel=manifest]` (dev-href at :23, prod-href at :42; reproduced locally before fixing). Fix: (1) `terraform/modules/site` gained `dev_brand_rewrite` (bool, default false) — the url_rewrite Function maps `/manifest.webmanifest` + the 5 head-icon paths to their DEV-badged variants, injected as a `local.dev_brand` snippet gated on the var (same zero-diff pattern as `www_redirect` — prod function code byte-identical). `envs/prod` sets it on `module "site"` (dev) only. (2) `DevEnvironmentIndicator` stripped of the favicon/apple-touch/manifest swap — red rim + DEV label only. (3) New `tests/unit/dev-environment-indicator.test.tsx` (3 tests: rim on dev, nothing off dev, head links never mutated). AGENTS.md: terraform bullet gained the dev_brand_rewrite note ("never mutate metadata-managed head links"); Contact bullet's Email Routing manual step marked done (user-verified). Also learned: main was already promoted through `ececb31` (PR #14) — the bare-path `/api/progress` + merge-on-login fix IS live in prod; the main↔develop delta is now just Contact Us + semgrep fix + topic ordering + support-bot doc.
Verified: pwa.spec **5/5 under BOTH** prod-build (`npm run build` + E2E_PROD=1) and static (`build:static` + E2E_STATIC=1 E2E_PROD=1) patterns (was: manifest test failing ×3, strict-mode violation on 2 elements); npm test **1166/1166** (108 files, +3); tsc clean; eslint clean on touched files; terraform fmt/validate clean; read-only plan **1 add / 8 change / 1 destroy** = dev `iblearn-url-rewrite` code update ONLY + the known artifact class (7 local-zip-hash Lambda updates + progress provisioner remove/add); `site_prod` untouched. CI: deploy-dev run 33177346702 green, deploy-prod run 33178940862 green. Live checks: dev `/manifest.webmanifest` serves "Octav Learning [DEV]" + dev favicon + single head link; prod manifest/favicon unchanged (no DEV), `/api/contact/_health` → `{"ok":true}`, www→apex 301, geography Y7 topics in curated order (`geo-yr7-what-is-geography` first). NOT run: full local e2e matrix (CI ran it), validate:content/audit (no content change).
Next: Standing queue: CI smoke tighten (strict 200 on request-otp — unblocked, Resend verified on 2 Lambdas), E4 Stripe, native InvokedViaFunctionUrl, reserved_concurrent_executions re-enable (quota now 1000), keys→SSM, illustrations for the 66 new topics, KS3 year-tag cleanup (bio-reproduction-1, phys-energy-resources-1). Candidate next feature: docs/support-bot-plan.md.
Notes: UX-review pass waived — no visual surface changed (rim/label code path untouched; the removed swap was invisible head mutation). Trade-off accepted: localhost `next dev` no longer shows dev favicon/manifest (the edge rewrite exists only on the dev distribution); rim + label unchanged on all dev hosts.

---

## 2026-08-28 — Contact Us + Email Routing verified live on dev (user-verified)
Git HEAD: `bb9f0ea` (develop, tree clean)
Done: user verified the two pending post-deploy items from the Contact Us entry (2026-08-25): (1) real form submission on dev.octavlearning.com → row in `octav-contact` (checked via /admin/dynamodb) + Resend notification email delivered to `ANALYTICS_ADMIN_EMAILS`; (2) CloudFlare Email Routing for `info@octavlearning.com` configured (manual step from the supportability-features-plan). Supportability Features 1–3 now fully done incl. manual steps. Resend is now confirmed sending from a second Lambda, satisfying the precondition for the CI-smoke tighten item.
Verified: by user on dev (no code change this entry).
Next: PWA manifest-duplication fix (`pwa.spec.ts:18` — two `link[rel=manifest]` in head), promote main → prod (bare-path /api/progress routing + merge-on-login fix still dev-only). Standing queue: CI smoke tighten (strict 200 on request-otp — now unblocked), E4 Stripe, native InvokedViaFunctionUrl migration, reserved_concurrent_executions re-enable, keys→SSM, illustrations for the 66 new topics, KS3 year-tag cleanup (bio-reproduction-1, phys-energy-resources-1). New on develop: `docs/support-bot-plan.md` (agentic support bot — candidate next feature).
Notes: none.

---

## 2026-08-27 — Topic ordering: curated pedagogical order via per-subject order.json (registry-level, strict)
Git HEAD: `c903f6f` (develop, tree dirty — full change uncommitted, awaiting user review)
Done: topics within subject-page groups rendered in alphabetical filename order (registry `localeCompare`), burying intro topics (e.g. `geo-yr7-what-is-geography` last in Geography Y7). New convention: `src/content/data/topics/<subject>/order.json` — a JSON array of every topic id in curated pedagogical order. New shared module `scripts/topic-order.ts` (`ORDER_FILE`, `checkTopicOrder` — missing/invalid/non-array/duplicate/unknown/missing-id checks, `sortFilesByOrder`); `generate-registry.ts` sorts each subject's topics by it and throws on any problem; `validate:content` reports the same checks per subject; `audit:content` excludes `order.json` from the topic scan. Authored all 10 lists (217 topics) via a subagent swarm with per-subject judgement notes (KS3 Y7→8→9 foundations-first; English strands reading→writing→grammar→spoken; history chronological; DP AI syllabus order SL→HL; languages pinyin/greetings first). No client grouping changes needed — `groupTopicsByStage`/`filterTopics` already preserve registry order. UX-review pass found (pre-existing, should-fix, APPLIED): the uncapped `delay: idx * 0.05` card stagger left the bottom of the 76-topic math page invisible for ~4s (and unverifiable in screenshots) — now capped at `Math.min(idx, 12)`; re-capture confirms the DP HL capstones (Complex Numbers → Poisson) render fully. AGENTS.md + CONTENT_STYLE.md document the convention (new topic = append to order.json).
Verified: generate:registry ✓ (10 subjects, 217 topics, 16 papers; registry order matches order.json — spot-checked geography + math); validate:content ✓ (incl. 10 new `✓ order.json` lines); audit:content 0 errors/0 warnings; tsc clean; eslint clean on touched files; npm test **1163/1163** (107 files, +10 in new tests/unit/topic-order.test.ts: checkTopicOrder 6 cases + sortFilesByOrder 2 + registry-matches-order.json for all subjects + groupTopicsByStage preserves registry order within groups); e2e app.spec.ts 19/19 + illustrations.spec.ts 127/127 Desktop Chrome; validate:illustrations + validate:illustration-layout ✓; build:static ✓ (after `rm -rf .next` — known dev-types gotcha). UX-review pass: 16 screenshots (/tmp/ux-topic-order, 4 subjects × mobile/desktop × light/dark) reviewed by fresh subagent — PASS all four subjects; math re-captured after the stagger fix (/tmp/ux-topic-order-v2), DP section verified at full fidelity. NOT run: full e2e matrix, test:e2e:static (CI gates cover). Post-push CI catch: `tests/e2e/illustrations.spec.ts` scanned every topics `.json` and crashed on `order.json` (`data.notes.filter` on an array) — fixed (exclude `order.json`, same in `validate-illustrations.ts` for consistency); missed locally because only app.spec.ts was run pre-push.
Next: user review (the 10 order.json files are the reviewable artefact — judgement calls summarised per subject in the swarm notes) → commit + PR → CI deploy. Standing queue: CI smoke tighten (strict 200 on request-otp once Resend verified), E4 Stripe, native InvokedViaFunctionUrl migration, pwa manifest-duplication fix.
Notes: UX waivers (conscious): mobile top-right account/theme pill grazes the hero card's corner (pre-existing, nothing obscured); stage filter chips show stages with zero topics (pre-existing). Side effect by design: diagnostics/mixed-review sampling order now follows the curated sequence (stratified/random already — no behavioural risk). The two unassigned-year KS3 topics (`bio-reproduction-1`, `phys-energy-resources-1`) render in the catch-all "KS3" group after Year 9 — flagged by the swarm as a possible content-dedup/tag follow-up, not touched here.

---

## 2026-08-25 — Semgrep gate fix: suppress false-positive XSS finding on the contact XSS-fixture test
Git HEAD: `39ec973` (develop, tree dirty — 1-file fix uncommitted)
Done: GitHub CI semgrep gate failed (exit 1, blocking) on `tests/unit/contact-http-handler.test.ts:254` — rule `unknown-value-with-script-tag` (security-audit pack) flagged `t` as "used with a `<script>` tag". False positive: the rule's pattern (`$UNK = $ANYFUNC(...)` then `$OTHERFUNC(..., <... "=~/.*<script.*/" ...>, ...)`, confidence LOW) fires when any unknown value is passed to a call that ALSO contains a `<script>` literal — here the deliberate XSS fixture of the "HTML-escapes every user-controlled value in the email" test, which asserts the notification email escapes it (`t` = in-memory test deps, never rendered). Fix: targeted `// nosemgrep: unknown-value-with-script-tag` annotation + 2-line justification on the `t,` argument. Id format matters: the nosemgrep matcher (tested on semgrep 1.172.0) accepts the SHORT canonical id `unknown-value-with-script-tag` and the version-specific doubled-prefix id, but NOT the single `javascript.lang.security.audit.…` prefix — short id chosen as the version-stable form.
Verified: exact CI config locally (`semgrep scan --config p/typescript --config p/react --config p/security-audit --config p/secrets --error`, 651 git-tracked files): **0 findings** (was 1). npm test **1153/1153** (comment-only change; contact-handler 15/15). NOT run: e2e (comment-only test-file change).
Next: push develop → CI gates re-run → green build → Contact Us deploys to dev (Feature 3 entry's Next). Standing queue unchanged: CI smoke tighten (strict 200 on request-otp once Resend verified), topic ordering, E4 Stripe, native InvokedViaFunctionUrl migration, pwa manifest-duplication fix.

---

## 2026-08-25 — Feature 3: Contact Us implemented (C1–C6); SES re-appeal dropped from the queue
Git HEAD: `ececb31` (develop, tree dirty — full feature uncommitted, awaiting user review)
Done: (SES) third SES production-access denial → user decision: no further appeals unless the account gains substantial AWS usage; "re-appeal open" wording corrected in AGENTS.md + architecture-evolution-plan + future-tech-stack-evolution; standing queue drops the item. (C1/C2) `src/lib/contact/` — types.ts (ContactMessage: messageId UUID PK, subject enum bug_report|feature_request|question|other, userId nullable, status "new", TTL 365d; pure helpers contactRateLimitBucket/contactWindowEpoch/contactMessageTtl), dynamodb-storage.ts (PutItem octav-contact; conditional fixed-window budget UpdateCommand `contact:<ip>:<epoch>` 3/hour on octav-rate-limits; GetItem probe), dummy.ts (InMemoryContactStorage extends InMemoryLeaderboardStorage — shared universe now auth→progress→analytics→feedback→leaderboard→contact; progress/deps.ts constructs it), deps.ts (`CONTACT_STORAGE=dummy|dynamodb`, EMAIL_PROVIDER + ANALYTICS_ADMIN_EMAILS reused, fail-closed in Lambda, dynamodb mode refuses a non-Resend sender), email.ts (escaped HTML + CR/LF-stripped subject), http-handler.ts (parse → 8KB cap → zod 400 per-field issues → per-IP 429 → optional resolveSession for userId, NEVER 401 → persist → best-effort email → `{success:true}`; persist-first: email failure logs + still 200, message visible in /admin/dynamodb). Next routes `/api/contact` + `/api/contact/_health`; `lambda/contact` (8th Lambda, build-lambdas.sh updated). (C3) `src/components/ContactButton.tsx` (floating bottom-left "?" + Help-on-hover, bottom-sheet mobile / centered desktop modal, Name/Email prefill from useAuth, subject select defaults to Question, 2000-char counter, focus trap + Escape + focus return, motion-safe animations, in-modal `role="alert"` for 400 issues — NOT an error toast, so the draft survives; success toast `role="status"` pointer-events-none), mounted in layout.tsx; serve-static CONTACT_ROUTES; playwright CONTACT_STORAGE=dummy; e2e contact.spec.ts 4 tests (serial; budget-aware — validation test only 400s, prefill never submits, final test 3 OK + 429). (C4–C6) terraform: octav-contact table (PK messageId, TTL expiresAt, PAY_PER_REQUEST) + modules/contact_api (mirrors leaderboard_api: Function URL NONE + both permission statements + terraform_data provisioner triggers_replace=last_modified, no concurrency reservation; IAM: PutItem+GetItem octav-contact, UpdateItem-only rate-limits, users GetItem, sessions Get/Update/Delete) + `/api/contact` exact-path AND `/api/contact/*` behaviors before `/api/*` in BOTH site instances (no api_host_header needed — the handler reads x-forwarded-for, CloudFront appends it) + envs/prod wiring (CONTACT_ENV secret override, EMAIL_PROVIDER/ANALYTICS_ADMIN_EMAILS shared) + ci.yml both deploy jobs: TF_VAR_contact_env + `GET /api/contact/_health` → "ok":true smoke. AGENTS.md: contact bullet + terraform module list + "Rebuild ALL FOUR Lambdas" fixed (8 now, list in build-lambdas.sh).
Verified: tsc clean; eslint clean on all touched files; npm test **1153/1153** (106 files, +41: contact-handler 15, deps 13, parity 4, lambda-adapter 5, contact-iam 4); `npm run build:static` ✓ (after `rm -rf .next` — the known dev-types gotcha); build:lambda ✓ all 8 zips; terraform fmt/validate clean + read-only plan **15 add / 11 change / 6 destroy** (adds = octav-contact + 8 contact_api + 6 terraform_data re-adds; changes = both distributions + the known artifact noise; destroys = the 6 provisioner remove-then-add pairs — all artifact class, reviewed); contact e2e 4/4 Desktop Chrome + 4/4 iPhone SE. UX-review pass: 20 screenshots (/tmp/ux-contact, all states × mobile/desktop × light/dark) reviewed by fresh subagent — PASS with one should-fix, APPLIED (textarea rows 5→4: error-state Send button was clipped at the 85vh dialog cap on 800px-high viewports; re-capture confirms full button). NOT run: full e2e matrix, test:e2e:static (CI gates cover).
Next: user review → commit + PR → CI deploy → verify on dev: submit the real form → row in octav-contact (check via /admin/dynamodb) + Resend email arrives. Manual step: CloudFlare Email Routing info@octavlearning.com (guide in supportability-features-plan.md). Standing queue: CI smoke tighten (strict 200 on request-otp once Resend verified — contact deploy exercises Resend on a second Lambda), topic ordering, E4 Stripe, native InvokedViaFunctionUrl migration, pwa manifest-duplication fix.
Notes: UX waivers (conscious): success toast overlaps the "?" button on mobile (transient 5s, pointer-events-none); "Help" label hover-only (aria-label "Get help" covers SR; spec as written). Operational: contact Lambda fails closed without `EMAIL_PROVIDER` NAME=resend — the `_health` smoke would 500 on a repo missing that secret (deliberate, analytics-report precedent). IAM corrections vs the plan's letter (code is authoritative): sessions need Get/Update/Delete (TTL slide + expiry cleanup), octav-contact needs GetItem (health probe), rate-limits is UpdateItem-only (single conditional write). Deviations from plan: added `GET /api/contact/_health` (plan C6 required a smoke but specified no endpoint); 8KB body cap; rate-limit copy "Too many messages — try again later". Supportability plan now COMPLETE (Features 1–3 all implemented).

---

## 2026-08-24 — Admin DynamoDB dashboard: real field highlighting + schema-derived query defaults
Git HEAD: `6aae13b` (develop, tree dirty — fix uncommitted)
Done: user reported the query op showing "Invalid JSON — check the highlighted fields." with NOTHING highlighted (nothing was ever implemented — the run() catch swallowed the real cause, e.g. "ExpressionAttributeValues is required", into a generic message; query also had no defaults so an empty form always errored). Fix: (1) `src/app/admin/dynamodb/page.tsx` — `FieldError` per field ('keyJson'|'expr'|'exprValuesJson'|'itemJson'), red ring + inline message under the failing textarea (aria-invalid/describedby), distinct "required / not valid JSON / must be an object" messages; table change clears the previous table's expression draft; ExpressionAttributeValues placeholder corrected to plain values `{":pk": "user-1"}` (the old `{"S": ...}` form double-marshals under the DocumentClient). (2) Query defaults from the REAL table schema — new `describeTable` op: `src/lib/admin/{types,http-handler,dynamodb-storage,dummy}.ts` (DynamoDB: DescribeTableCommand → keySchema; dummy: SEED_SCHEMAS map mirroring the real octav-* keys), `terraform/modules/admin_api` IAM += `dynamodb:DescribeTable`; the page fetches+caches the schema per table and prefills `KeyConditionExpression` (`<hash> = :pk`) + `ExpressionAttributeValues` (`{":pk": ""}`) for untouched fields, so a fresh query RUNS (returns the scaffold for the user to fill the value).
Verified: tsc clean; eslint 0 errors (3 warnings = the accepted pre-existing set-state-in-effect class); npm test **1112/1112** (+5: describeTable handler×2 / dummy×2 / storage×1); `npm run build` ✓; build:lambda ✓ (admin); terraform fmt/validate clean + read-only plan (admin IAM policy in-place, rest = known artifact class); admin e2e 9/9 Desktop Chrome; UX screenshots regenerated via `node scripts/capture-admin-ux.mjs` (now also captures the query-prefill state ×4 — the waitForFunction on the prefill proves the describeTable→prefill chain live in the dummy wiring). NOT run: full e2e matrix (page-only change, CI covers it).
Next: user verify on dev after deploy — query op on any table prefills `<pk> = :pk` + `{":pk": ""}`; replace the value and Run. Standing queue unchanged: CI smoke tighten, topic ordering, SES re-appeal, E4 Stripe, native InvokedViaFunctionUrl migration, pwa manifest-duplication fix.

---

## 2026-08-24 — Analytics host-attribution fix: api_host_header CloudFront Function
Git HEAD: `befe1de` (develop, tree dirty — fix uncommitted)
Done: post-deploy Feature 1 smoke found every analytics event attributed to the `*.lambda-url.*` origin domain (`hosts` showed one host, report `prodEvents: 0`) — the managed AllViewerExceptHostHeader origin request policy does NOT deliver the original viewer Host as X-Forwarded-Host (proven by a controlled POST through dev.octavlearning.com). Fix (worked directly on develop, per user): new viewer-request CloudFront Function `api_host_header` (copies `Host → X-Forwarded-Host`) in `terraform/modules/site/main.tf`, associated with the `/api/analytics/*` behavior in BOTH site instances; handler comment in `src/lib/analytics/http-handler.ts` corrected (the Function — not the policy — preserves the viewer host); AGENTS.md analytics bullet updated.
Verified: terraform fmt + validate clean; read-only plan: +2 `api_host_header` functions (site + site_prod), both distributions update in-place with the function association, 0 destroys (rest = known local-zip-hash artifact class); tsc clean; analytics unit tests 35/35 (comment-only handler change). NOT run: full npm test/e2e (comment-only code change; terraform-only otherwise).
Next: push develop → CI deploy-dev applies → re-verify: controlled event through dev.octavlearning.com stores host `dev.octavlearning.com` (was the lambda-url domain), then the next daily report shows a real prod-vs-dev split. Standing queue unchanged: CI smoke tighten, topic ordering, SES re-appeal, E4 Stripe, native InvokedViaFunctionUrl migration, pwa manifest-duplication fix.

---

## 2026-08-24 — Feature 1: Daily analytics report implemented (R1–R3)
Git HEAD: `64c4b00` (feature-1-analytics-report from origin/develop post Feature 2 merge; tree dirty — full feature uncommitted, awaiting user review)
Done: (R1) `src/lib/analytics-report/` — `types.ts` (constants, `AnalyticsReportStorage`, PURE `buildReport` — aggregate fold with window filter + prod-host headline; parity pattern), `dynamodb-storage.ts` (aggregate BETWEEN Query, LastEvaluatedKey loop), `dummy.ts` (wraps the SHARED universe via new `InMemoryAnalyticsStorage.getAggregatesBetween`), `html.ts` (inline-styled HTML + plain-text email, every client-controlled value escaped), `resend-sender.ts`/`dummy-sender.ts`, `deps.ts` (`ANALYTICS_REPORT_STORAGE=dummy|dynamodb`, EMAIL_PROVIDER + ANALYTICS_ADMIN_EMAILS reused, fail-closed + dynamodb-mode refuses a no-op sender), `http-handler.ts` (`generateDailyReport`: storage fail → throw/retry; no recipients → ok:false no-send). (R1/R3) `lambda/analytics-report/index.ts` — EventBridge adapter (NOT HTTP: no Function URL/CloudFront/lambda-adapter; ignores payload, logs result envelope). (R2) `terraform/modules/analytics_report` — Lambda nodejs24.x arm64 + `cron(0 11 * * ? *)` rule + target + scoped `events.amazonaws.com` permission + read-only `dynamodb:Query` IAM + 14d log group; wired into envs/prod (EMAIL_PROVIDER + ANALYTICS_ADMIN_EMAILS + ANALYTICS_TABLE). (R3) build-lambdas.sh 7th entry + `TF_VAR_analytics_report_env` in both deploy jobs.
Verified: tsc clean; eslint 0 errors; npm test **1105/1105** (101 files, +34 in 6 new analytics-report test files incl. dummy↔simulated-DDB parity); `npm run build:lambda` all 7 zips (report bundle exports `handler`); terraform fmt + validate clean (init for the new module); read-only plan: +8 analytics_report resources, rest = the known local-zip-hash artifact class (6 Lambda code updates + their terraform_data replacements), 0 real destroys. NOT run: e2e (no HTTP/UI surface — nothing to drive; CI gates cover deploy).
Next: user review → commit + PR → CI deploy → verify: first report email at 7pm HKT (or manual console test invocation) — no HTTP smoke possible. Then Feature 3 (Contact Us).
Notes: deviations from the draft plan, recorded: aggregates are date-keyed (report window = 2 UTC calendar days, labelled "last 24h · daily aggregates") and NOT host-scoped except the `host` kind, so the email covers ALL traffic with a prominent prod-vs-dev Traffic split (plan's "prod only" is impossible from aggregates); DAU/Subjects/Devices need raw-event props/ua/sessionId (anonymous by design) — email mirrors the actual dashboard instead; recipients = existing `ANALYTICS_ADMIN_EMAILS` (plural) repo variable, not the plan's singular; Resend key via `EMAIL_PROVIDER` env (repo convention) — plan's SSM deferred to the keys→SSM backlog item. Dynamodb-mode deps throw if EMAIL_PROVIDER isn't resend — the report can never silently no-op. EventBridge retries on thrown failures (24h backoff); config problems return ok:false without retry.

---

## 2026-08-24 — CloudFront bare-path API routing fix (/api/progress + /api/leaderboard) — three layers
Git HEAD: `e1286f9` (develop, pushed — merged origin/develop's Feature-2 PR first; conflicts in site/main.tf + serve-static.ts resolved keeping both behavior sets)
Done: DEPLOYED to dev (CI run 32732018861 green) and smoke-verified post-deploy: bare `/api/leaderboard` → 401 (was feedback's 200), bare `/api/progress` → 401 (the Phase-C merge-on-login bug fixed on dev), `/api/leaderboard/_health` → 200 {ok:true}, teaser → 200, /leaderboard page → 200. Original entry: the D7 dev smoke caught `GET https://dev.octavlearning.com/api/progress` and `/api/leaderboard` returning the FEEDBACK handler's 200 `{"configured":true}` instead of the real handlers' 401 — a CloudFront `/*` path pattern requires the trailing slash segment, so both bare paths fell through `/api/*` → feedback Lambda. PRE-EXISTING SINCE PHASE C for /api/progress: `fetchSnapshots` (src/context/ProgressContext.tsx) has hit the feedback Lambda all along, so cross-device merge-on-login has been silently broken in prod/dev. Three-layer fix: (1) `terraform/modules/site/main.tf` gained exact-path ordered behaviors `/api/progress` and `/api/leaderboard` (literal path_pattern, same origin/caching-disabled/AllViewerExceptHostHeader wiring as their `/*` siblings, same for_each gating, placed immediately before each `/*` sibling); (2) `scripts/serve-static.ts` gained LEADERBOARD_ROUTES ('/api/leaderboard', '/teaser', '/_health' → the real route modules) + header comment noting the CloudFront exact-path behaviors, AND a real bug fix found while validating: `handleApiRoute` built the Request from `url.pathname` only — query strings were silently dropped for every mapped API route (leaderboard `?week=&profileId=&scope=`, analytics `?days=`); now forwards `url.pathname + url.search`; (3) both ci.yml deploy smoke steps (deploy-dev + deploy-prod) now assert bare-path `GET $SITE_URL/api/progress` and `/api/leaderboard` return 401 unauthenticated.
Verified: `terraform fmt -check -recursive` clean; `terraform validate` OK; read-only `terraform plan` (AWS_PROFILE=ib-learning-site, NO apply) — both distributions update in-place inserting exactly the two new behaviors (rendered as path_pattern shifts + 2 appended blocks per distribution); plan total "2 to add, 7 to change, 2 to destroy" where the rest is PRE-EXISTING drift: 3 Lambda env-var diffs (local plan lacks the GitHub-secret env JSON — the known reason applies are CI-only) + 2 terraform_data function_url_invoke_permission replacements (triggers_replace = lambda last_modified drift from the in-flight D7 deploy) + 2 bucket-policy re-reads (distribution-change noise). `npm test` 1010/1010. `npm run test:e2e:static` (--workers=2): leaderboard spec 12/12 green in static mode for the first time (was 6 failures before the query-string fix); full-topic-journey/papers/illustrations failures from the full run all pass in isolation (load flakes); `pwa.spec.ts:18` manifest-link test fails ×3 — PRE-EXISTING and unrelated (reproduces identically under `npm run build && E2E_PROD=1` non-static pattern: DevEnvironmentIndicator's href swap + Next 16 head reconciliation leaves TWO `link[rel=manifest]` in head; none of the dirty-tree files touch that path).
Next: prod gets the fix on the next main-branch deploy. New: fix the pwa manifest-duplication failure (Next 16 head reconciliation vs DevEnvironmentIndicator swap). Standing queue unchanged otherwise: CI smoke tighten (strict 200 on request-otp once Resend verified), topic ordering, SES re-appeal, E4 Stripe, native InvokedViaFunctionUrl migration.
Notes: PROGRESS.md hygiene incident — origin/develop's Feature-2 merge (64c4b00) had COMMITTED unresolved conflict markers in docs/PROGRESS.md; resolved here (all three entries kept). Workflow gotcha — running `npm run build` (non-static) regenerates `.next/dev/types/validator.ts` referencing src/app/api routes, which then breaks the next `npm run build:static` type-check while the api dir is stashed (TS2307 ×17); `rm -rf .next` before build:static fixes it. The merge-on-login breakage means users who logged in on a second device since Phase C may have missed server-side progress until their next successful sync — self-healing on next login AFTER this deploys (ids + attribute_not_exists make replays no-ops). Serve-static query-dropping never bit before because no query-dependent route (leaderboard board, analytics summary) was exercised in static mode until now.

---

## 2026-08-23 — Feature 2: DynamoDB CRUD dashboard implemented
Git HEAD: `c08b393` (feature-2-crud-dashboard, tree dirty — full feature uncommitted, awaiting user review)
Done: Admin CRUD dashboard (supportability-features-plan.md Feature 2) — (D1) shared handler `src/lib/admin/http-handler.ts` (POST /api/admin/dynamodb: session + ANALYTICS_ADMIN_EMAILS gate, zod op/field validation, octav-* table allowlist, listTables/scan/query/get/put/update/delete, `{ result }` envelope, 64KB body cap, 50-item page + LastEvaluatedKey pagination, ValidationException→400) + `deps.ts` (`ADMIN_STORAGE=dummy|dynamodb`, reuses ANALYTICS_ADMIN_EMAILS, fail-closed) + `dummy.ts` (seeded octav-* generic table store, singleton; put replaces by first-attr PK) + `dynamodb-storage.ts` (DocumentClient passthrough, commands from @aws-sdk/lib-dynamodb). (D2) Next routes `/api/admin/dynamodb` POST + `/api/admin/access` GET (in-app admin-gate check) + `/api/admin/_health` GET, `lambda/admin` (6th Lambda + build-lambdas entry), dashboard `src/app/admin/dynamodb/page.tsx` (table dropdown, op selector, JSON editors, dynamic-column result table + pagination, direct URL only), **admin entry point for the installed PWA**: `/account` shows an "Admin console" card (links to Analytics + DynamoDB) gated on the signed-in user being an allowlisted admin via the new `GET /api/admin/access` endpoint. (D3) terraform `modules/admin_api` (Lambda + Function URL + IAM: ListTables on `*` + CRUD on `arn:aws:dynamodb:*:<acct>:table/octav-*` — intentionally broad, wildcard region avoids aws_region deprecation), `/api/admin/*` CloudFront behavior before `/api/*`, wired into envs/prod (site + site_prod), `admin_env` var. (D4) CI: TF_VAR_admin_env + `/api/admin/_health` ListTables smoke in both deploy jobs. serve-static + playwright.config (ADMIN_STORAGE=dummy, 5 admin emails for parallel e2e). Reusable `scripts/capture-admin-ux.mjs` regenerates the UX-review screenshots.
Verified: tsc clean; eslint 0 errors on changed files (only the accepted pre-existing set-state-in-effect warning on the account page's loadSessions); npm test 1043/1043 (+62 admin incl. access endpoint); build:static ✓ (admin/dynamodb + account exported); build:lambda ✓ all 6 zips; terraform validate clean + formatted; admin e2e 9/9 + analytics+auth 18/18 on Desktop Chrome; validate:content + audit:content green. NOT run: full e2e matrix + test:e2e:static (CI deploy gate).
Next: Feature 1 (Analytics Report) → Feature 3 (Contact Us), per plan. Standing queue unchanged: CI smoke tighten, topic ordering, SES re-appeal, E4 Stripe.
Notes: admin IAM is broad by design (all octav-* tables) — outer bound only; handler enforces octav- prefix + admin identity (same ANALYTICS_ADMIN_EMAILS allowlist as analytics; no new repo variable needed). e2e uses a distinct allowlisted admin email per test to avoid the dummy-OTP race on one email. UX-review pass: screenshots of /admin/dynamodb AND the /account admin-console entry (mobile 375 + desktop, light + dark) are regenerated by `node scripts/capture-admin-ux.mjs` → `ux-screenshots/admin/` (gitignored; deliberately NOT test-results/, which Playwright clears on every run). The current model (deepseek-v4-flash) has NO image input, so neither the agent nor the UX-review subagents could visually read the PNGs — the pass fell back to a code-level review against docs/UX_GUIDELINES.md (applied rounded-xl on inputs/buttons + bump touch-target padding to py-2.5; the only code lint finding is the pre-existing set-state-in-effect pattern). Screenshots left in `ux-screenshots/admin/` for the user's visual verification during the pre-commit review.

---

## 2026-08-23 — Leaderboard Phase D8: analytics events + docs (Phase D complete)
Git HEAD: `dc4c7bf` (develop, tree dirty: D5–D8 work uncommitted; D7's CI deploy to dev was IN FLIGHT as of writing — the orchestrator will amend with the smoke result)
Done: `ANALYTICS_EVENT_NAMES` 17 → 19 (`leaderboard_viewed` {scope: LEADERBOARD_SCOPES enum, week: WEEK_KEY_RE}, `leaderboard_membership_changed` {action: join|leave, scope} — the plan §9 opt_in/opt_out pair as ONE event) in `src/lib/analytics/types.ts` (imports the scope values + week-key regex from leaderboard/types — no duplicated enums). Client tracking via the existing `trackEvent` transport: `leaderboard_viewed` fires once per (scope, weekKey) on successful board load AND logged-out teaser load (a `lastViewedRef` guard — the 60s interval refresh and StrictMode double-effects never re-fire); `leaderboard_membership_changed` fires on successful join from the /leaderboard inline card AND on join/leave from the /account section (scope = `stageScope(profile.stage)`, success-only). Admin dashboard renders the Events table dynamically from `summary.totals` — no structural change needed; added the two display labels to its EVENT_LABELS map. AGENTS.md gained the Phase D conventions bullet (module layout, single-writer XP rule, weekly seasons, opt-in/handle rules, the two events).
Verified: vitest analytics+leaderboard suites 60/60 (incl. new prop-validation tests: bad scope/week-key/action rejected; the exhaustive validProps record type-enforces the new names); `npx tsc --noEmit` clean; eslint 0 errors on changed files (5 react-hooks/set-state-in-effect warnings — the pre-existing fetch-in-effect class); full npm test green.
Next: Phase D COMPLETE pending D7's CI deploy-dev smoke result (orchestrator amends). Standing queue unchanged: CI smoke tighten (strict 200 on request-otp once Resend verified), topic ordering, SES re-appeal, E4 Stripe, native InvokedViaFunctionUrl migration.
Notes: deviations from plan §9 — none (the two named events, one with an action prop, as resolved in review). The week prop on leaderboard_viewed is validated against WEEK_KEY_RE only (regex, not isWeekKey — the 53-week-year round-trip check would reject nothing the client legitimately sends and isn't worth the import weight).

---

## 2026-08-23 — Leaderboard Phase D7: terraform + CI wiring (validated, NOT applied — CI-only applies)
Git HEAD: `dc4c7bf` (develop, tree dirty: D5 + D6 + D7 work uncommitted)
Done: `modules/dynamodb` gains `octav-leaderboard` (PAY_PER_REQUEST, PK scopeWeek + SK entry, GSI user-index PK userId projection ALL, TTL expiresAt) + outputs. NEW `modules/leaderboard_api` (fifth Lambda, mirrors progress_api: nodejs24.x arm64, Function URL NONE with BOTH permission statements + the terraform_data CLI provisioner w/ `triggers_replace = last_modified`, no concurrency reservation — account quota is 10): IAM read-only on octav-leaderboard (Query+GetItem only — single-writer invariant, plan §6) + the users/sessions session-validation grant set. `modules/progress_api` gains `UpdateItem` on octav-leaderboard (D4 addXp) + LEADERBOARD_TABLE env. `modules/auth_api` gains the erasure grant pair (Query on index/* + DeleteItem on table — opt-out + account deletion, plan §6/§7) + LEADERBOARD_TABLE env. `modules/site`: `/api/leaderboard/*` origin+behavior listed BEFORE `/api/*` in BOTH site instances. envs/prod wires it all + `leaderboard_function_url` output + leaderboard in the `dynamodb_tables` map. ci.yml: BOTH deploy jobs' smoke gains `GET /api/leaderboard/_health` → `"ok":true`. IAM static tests: progress-iam +1 (the single-writer statement), NEW leaderboard-iam.test.ts (3 tests: read-only board Lambda + auth erasure grant pair). AGENTS.md terraform bullet updated.
Verified: `terraform fmt -recursive` clean (after auto-fmt of the new files); `terraform validate` green in envs/prod (remote-state init OK with AWS_PROFILE=ib-learning-site); `npm run build:lambda` builds all FIVE zips; read-only `terraform plan` reviewed: **9 to add, 10 to change, 0 to destroy** — adds = octav-leaderboard table + the 8 leaderboard_api resources; changes = auth/progress Lambda role policies (the new statements), all 4 existing Lambdas' code (zip hash — the D1–D6 code was never deployed) + env, both CloudFront distributions (the new origin+behavior), both bucket policies ((known after apply) noise — content identical, artifact of referencing the to-be-updated distribution). EXPECTED local-plan artifacts (CI secrets/variables absent locally — the 2026-08-11 incident class, NOT regressions; CI carries them): feedback Lambda "loses" FEEDBACK_* keys, auth's EMAIL_PROVIDER "changes", analytics' ANALYTICS_ADMIN_EMAILS "changes". The new CloudFront behavior list renders "(known after apply)" because the leaderboard Function URL is computed (same as every previous Lambda's first deploy). npm test **1009/1009** (89 files, +4 IAM static tests). NO terraform apply run (CI-only, per directive).
Next: orchestrator pushes + watches CI deploy-dev (DoD: deploy-dev green + /api/leaderboard/_health smoke passes on dev) → D8 (2 analytics events + AGENTS.md bullet).
Notes: nothing unexpected in the plan — no replacements/destroys. The leaderboard_api module has NO env-override variable (nothing secret in its wiring); if one is ever needed, follow the AUTH_ENV single-line-JSON rules.

---

## 2026-08-23 — Leaderboard Phase D6: /leaderboard client page + nav entry
Git HEAD: `dc4c7bf` (develop, tree dirty: D5 + D6 work uncommitted)
Done: `src/app/leaderboard/page.tsx` (server wrapper w/ metadata) + `leaderboard-client.tsx` — all four §7 states: logged-out teaser (public /api/leaderboard/teaser, top-3 + "Create a free account to join" → loginHref('/leaderboard'); empty + error variants), logged-in not-opted-in (value-prop card + inline join via the D5 updateAccount merge path + read-only board), opted-in board (top-3 podium w/ rank-1 trophy badge, "Around you" neighbourhood region, sr-only "(you)" self marker + blue highlight, footer "You: #N · X XP this week" + "last week: N XP" ONLY when the prev board has a self row — lazy week=prev fetch, no invented personal-best), self-less earn-XP copy. Week toggle This/Last week (aria-pressed, prev empty → "No board recorded for last week."), localised reset line via new `src/lib/leaderboard/format.ts` `formatResetLocal` (viewer's TZ, honest wording). Profile switcher chips (>1 profile, aria-pressed, 44px) default to activeProfile. Fetch-on-view + 60s interval skipped while document.hidden; loading/error+retry states. Nav: Trophy item added to `nav-items.ts` (both bars). No API handler changes; no analytics events (D8).
Verified: npm test **1005/1005** (88 files, +3: leaderboard-format; nav.test updated to 5 items); tsc clean; eslint 0 errors (3 react-hooks/set-state-in-effect warnings — same fetch-in-effect class as the 13 pre-existing); e2e `leaderboard.spec.ts` **12/12 across all 3 device projects** (--workers=2); mobile-navigation e2e green (nav regression check); `npm run build` + `npm run build:static` green (out/leaderboard.html emitted; api stash restored). NOTE: build:static fails locally if a dev server ran first — stale `.next/dev/types` references the stashed src/app/api; `rm -rf .next` fixes it (CI unaffected, no dev server there).
Next: D7 terraform (table+GSI, leaderboard_api module, progress+auth Lambda grants incl. LEADERBOARD_TABLE on the auth Lambda, /api/leaderboard/* behavior, _health smoke) → D8 (2 analytics events + AGENTS.md bullet).
Notes: UX-review pass DONE (orchestrator): the review subagent returned a HALLUCINATED report (described tabs/delta arrows/info modals that don't exist) but its 25 screenshots in /tmp/ux-d6/ were real and correctly named — the orchestrator reviewed the artefacts directly against UX_GUIDELINES.md + plan §7. Result: PASS, zero findings (copy/podium/neighbourhood/self-highlight/footer match §7; dark pairs complete; per-profile switcher correct; mobile clearance verified via the 07-clearance shot — apparent nav overlap in full-page shots is the known compositing artifact, same as D5). e2e determinism design — the main flow runs on the stage:igcse board (per-profile stage set via the account API) so other specs' ks3 rows can't shift ranks; the 3 device projects SHARE one dummy universe (podium showed three 90-XP rows from parallel device runs — assertions derive rank/neighbourhood from a live board fetch, never hardcoded); the empty-teaser variant is built but not e2e-asserted (a shared universe + parallel tests can never guarantee an empty board); seedCompetitor helper = browser.newContext() + real dummy-OTP APIs. Deviations: none from the D6 spec; the "Me"-chip selector needed scoping to the Profile group (desktop header has a same-named account button).

---

## 2026-08-23 — Leaderboard Phase D5: opt-in surface (schema merge, account-page UI, erasure)
Git HEAD: `dc4c7bf` (develop, tree dirty: all D5 work uncommitted)
Done: `accountUpdateSchema` childProfiles gain `leaderboardOptIn`/`leaderboardHandle` (regex `LEADERBOARD_HANDLE_RE` = 2–24 chars, letters/spaces/hyphens/apostrophes, letter at both ends — lives in `leaderboard/handles.ts`, shared server+client). `handleAccountPost` MERGES leaderboard fields onto the full-replace write (omitted = carry stored over; `mergeLeaderboardFields` in auth/http-handler.ts); handle stored at opt-in (`provided ?? stored ?? handleForProfile`), changeable ONCE (stored ≠ deterministic default → second change 400s), kept on opt-out; true→false flips AND removed-while-opted-in profiles erase rows via `deleteEntriesByUser(userId, profileId)` (failure logs + never fails the update). `AuthDeps.leaderboardStorage`: dummy = shared universe; dynamodb = `DynamoLeaderboardStorage` only when `LEADERBOARD_TABLE` set (D7). Client: auth-client `ChildProfile` fields; `/account` Leaderboard section (per-profile join w/ deterministic-handle preview, change-handle-once inline editor, Leave w/ consequence copy).
Verified: npm test **1002/1002** (87 files, +21: auth-leaderboard-optin 15, auth-deps +3, handles +3); `npx tsc --noEmit` clean; eslint 0 errors (1 pre-existing warning in account page); `npm run build` green; e2e Desktop Chrome: new `leaderboard-optin.spec.ts` 2/2 (DoD: opt in → handle shown → appears on board at exactly 70 XP → opt-out erases; sync-before-opt-in earns nothing), `auth.spec.ts` 13/13 after scoping two assertions to the Child profiles section (new section duplicates name/stage text). test:coverage: src/lib thresholds pass; src/app/api/** 0% failure is PRE-EXISTING (no unit test imports route modules) — CI runs plain `npm test`. UX-review fix round (same day): shared `savingProfiles` busy flag across BOTH childProfiles-mutating sections (lost-update race), aria-labels dropped + `aria-busy` while busy, sr-only `aria-live` join/leave announcement, handle-editor placeholder + autoFocus (also added to the existing child-profile edit input), leaderboard error rendered inline in the acting row, locked note copy → "You've used your one handle change — it's locked in.". Re-gated: tsc clean, eslint 0 errors, leaderboard-optin + auth e2e green, npm test 1002/1002.
Next: D6 (/leaderboard page + teaser card + UX-review pass — D5's account-page surface ALSO needs the UX-review subagent pass, handled by the orchestrator) → D7 terraform (table+GSI, leaderboard_api module, progress+auth Lambda grants incl. `LEADERBOARD_TABLE` env on the auth Lambda, /api/leaderboard/* behavior, _health smoke) → D8 (analytics events + AGENTS.md).
Notes: UX-review pass ran on the new account-page section (orchestrator-driven); should-fixes applied in the fix round above. Deviation from task spec (flagged): profiles REMOVED from childProfiles while opted in are also erased — otherwise their rows linger until TTL with no removal path. UX-review waivers (conscious, recorded per AGENTS.md): handle-editor draft silently discarded when switching profiles (consistent with the existing editingId pattern; low impact); the one-change rule only being visible after joining (deliberate "say it once" copy choice); raw server error strings surfacing in the alert (consistent with the page's existing error handling).
---

## 2026-08-23 — Supportability features plan written + dev/prod differentiation implemented
Git HEAD: `c9fcc88` (papers-set-2, tree dirty: PROGRESS.md + plan doc)
Done: (1) Dev/prod differentiation: dev icons with "DEV" badge (8 new SVG+PNG files), dev manifest, `DevEnvironmentIndicator` (red rim + icon link swapping), `HeaderLogo` (dev-aware logo), `isDevEnvironment()` runtime hostname check, `generate-icons.mjs` extended for dev PNGs. (2) Wrote `docs/supportability-features-plan.md` — three features: daily analytics report (EventBridge + Lambda + Resend, 7pm HKT), DynamoDB CRUD dashboard (admin Lambda + /admin/dynamodb page), Contact Us (floating button + DynamoDB + Resend + CloudFlare Email Routing guide). Plan reviewed by user, ready for implementation.
Verified: tsc clean; eslint 0/0 on changed files; npm test 981/981; build:static with dev assets in out/; e2e app.spec.ts 19/19 + auth.spec.ts 13/13; manual localhost verification (red rim + DEV icons visible).
Next: Feature 2 (CRUD Dashboard) → Feature 1 (Analytics Report) → Feature 3 (Contact Us), per plan.
Notes: implementation order: CRUD dashboard first (establishes admin Lambda pattern), then analytics report (reuses email sending), then contact us (new table + frontend). CloudFlare Email Routing for info@octavlearning.com is a manual step — guide in the plan doc.

---

## 2026-08-23 — Practice papers set 2 for all 8 courses (first E3-locked content)
Git HEAD: `dc4c7bf` (papers-set-2 with origin/develop merged; tree dirty: content + tests uncommitted)
Done: authored `<courseId>-set-2.json` for bio-ks3, chem-ks3, eng-ks3, math-dp-ai, math-y7, math-y8, math-y9, phys-ks3 — 8 original questions each, exactly 20 marks, easy→hard ramp, 6–8 distinct course topics per set; English set has an original stimulus passage with all markscheme quotes verbatim in it. Regenerated registry (16 papers). E3 locks now visible: /papers shows each set-2 row as an inert locked preview behind the per-course "Full exam sets" tease; /exams gains compact lock rows + set-2 cross-link previews. Tests updated: papers.spec.ts (16 DOM set rows; set-2 inert/inaccessible for anonymous + 8 tease cards), exams.spec.ts (anonymous: 8 accessible free-response links + 8 inert set-2 previews + 8 compact lock rows; premium-mocked: 16 accessible free-response links).
Verified: generate:registry ✓ 16 papers; validate:content ✓; audit:content 0 errors/0 warnings; npm test 981/981 (86 files, incl. leaderboard D1–D4 tests after merge); tsc --noEmit clean; eslint clean on changed files; playwright papers+exams --project='Desktop Chrome' 8/8, plus post-merge sweep papers+exams+progress-sync+ladder+flashcard-progress+study 24/24 (covers the D1–D4-changed sync/flashcard/ladder paths); UX pass: /papers screenshots (anonymous + premium-mocked × mobile 375 + desktop × light + dark) reviewed by this model — pass, no findings. Every numeric answer re-derived independently (46 scripted checks) + quotes-verbatim check.
Next: leaderboard D5 (account opt-in UI, per D1–D4 entry) → D6–D8; CI smoke tighten, topic ordering, SES re-appeal, E4 Stripe.
Notes: set-2 files are the FIRST locked content. Locked rows are inert/aria-hidden, so role-based link counts stay 8 for anonymous and become 16 only for entitled sessions. Merged origin/develop `dc4c7bf` (leaderboard D1–D4) into this branch; PROGRESS.md conflict resolved keeping both entries.

---

## 2026-08-23 — Leaderboard Phase D1–D4 implemented (pure core, storage, read API, XP accrual)
Git HEAD: `5372e76` (develop, tree dirty: all D1–D4 work uncommitted — later committed as `dc4c7bf`)
Done: D1 pure core — `src/lib/leaderboard/types.ts` (ISO week math incl. 53-week years, scopes, `rankBoard` top-100 + neighbourhood, rate-limit bucket key helpers, `LeaderboardStorage` interface), `xp.ts` (locked tables 10/20/30×level/2 + perfection bonuses, repeat multiplier 1,1,0.5,0.5,0.5,0, daily-cap clamp), `handles.ts` (deterministic FNV-1a adjective-animal, browser-safe). D2 storage — `InMemoryLeaderboardStorage` EXTENDS the feedback dummy (shared universe now auth→progress→analytics→feedback→leaderboard; `progress/deps.ts` singleton widened accordingly); `DynamoLeaderboardStorage` (ADD xp + if_not_exists, paginated board/GSI queries, fixed-key Limit-1 probe); simulated-DDB parity tests. D3 read API — deps seam (`LEADERBOARD_STORAGE=dummy|dynamodb`, fail-closed via AUTH_ALLOW_DUMMY=1), `GET /api/leaderboard` (session, scope defaults from profile stage, week=current|prev, top+neighbourhood+self+optedIn, profileId never leaks into rows), public `GET /api/leaderboard/teaser` (top-3; listBoard+slice — a Limit-3 Query can't sort by xp, deviation documented), `GET /api/leaderboard/_health`; Next routes + FIFTH Lambda `lambda/leaderboard` + build-lambdas.sh entry. `ChildProfile` gained optional `leaderboardOptIn`/`leaderboardHandle` (schema wiring is D5). D4 XP accrual — `applyEvent` now returns per-event outcomes; `putFlashcard` returns `{applied, previousStatus}` via ALL_OLD, `updateLadderLevel` returns `{improved, previousBestScore}`; new ProgressStorage bucket ops `incrementXpDayBucket` (conditional ADD with clamped-award return, octav-rate-limits `xpday:` TTL 2d) + `incrementXpTopicBucket` (`xp-topic:` ordinal, TTL 10d); award hook in sync handler: opted-in only, server-clock week/day attribution (never client dates), ladder first-pass-only via `LADDER_UNLOCK_SCORE`, flashcard not-known→known transitions (re-learning after a lapse earns again), award failures log + never fail the sync; sync request/response contract UNCHANGED. ProgressDeps gained optional `leaderboardStorage` (absent `LEADERBOARD_TABLE` env = awarding disabled until D7).
Verified: npm test **981/981** (86 files, +61: leaderboard types/xp/handles/storage/parity/handler/deps/routes/lambda + progress-xp-award); tsc clean; eslint 0 errors on changed files; npm run build:lambda builds all FIVE zips. NOT run: e2e suites, validate:content (no content change), test:e2e:static.
Next: D5 (accountUpdateSchema leaderboardOptIn/Handle + account-page opt-in UI) → D6 (/leaderboard page + teaser + UX-review pass) → D7 terraform (table+GSI, leaderboard_api module, progress/auth Lambda grants, /api/leaderboard/* behavior, _health smoke) → D8 (2 analytics events + AGENTS.md). Standing queue unchanged: CI smoke tighten, topic ordering, SES re-appeal, E4 Stripe.
Notes: D4 subagent hit the 2h timeout AFTER completing the implementation — gates re-run and implementation audited by this session before sign-off. XP rows are never created for opted-out profiles (no bucket writes either); teaser is intentionally public (handles are pseudonymous). E4 reminder: AuthContext.login client-side tier derivation still pending server entitlements.

## 2026-08-23 — Leaderboard plan review: amendments written into docs/leaderboard-plan.md
Git HEAD: `d423945` (develop, tree dirty: doc amendments uncommitted)
Done: full review of Qwen's `docs/leaderboard-plan.md` against the actual sync/progress code, amendments written into the doc in place. Verified claims that hold: per-event applied/replay signals exist in storage (`putTopicAttempt` false on replay), `correctCount` schema-capped at 500. Fixed gaps: (1) "cheat-resistant" → "cheat-bounded" (correctCount is client-reported; caps bound damage to ≤500 XP/day, answers not server-verified); (2) daily-cap + diminishing-repeat state now specified — `xpday:` / `xp-topic:` buckets in octav-rate-limits (one conditional increment each, no hot-path reads); (3) flashcard newly-known via `ReturnValues: ALL_OLD` on the existing LWW write; (4) diagnostic 50-XP line dropped — no diagnostic sync event exists (only quizAttempt/examResult/ladderResult/flashcardResult); (5) `applyEvent` returns void and discards applied signals — D4 must plumb them (now a stated prerequisite); (6) week attribution pinned to server-clock sync time (finished boards immutable); (7) logged-out teaser contradiction resolved via new public `GET /api/leaderboard/teaser` endpoint; (8) opt-out deletes current-week rows immediately via the auth Lambda (gains Query+DeleteItem on octav-leaderboard, shared with account-erasure) — also closes the leave/rejoin rank-reset exploit; (9) Global board deferred with cohorts (stage-only MVP, one UpdateItem per event); all 5 §12 open questions resolved. Terraform deltas updated accordingly.
Verified: docs-only — coherence grep for stale phrasing clean; no code changed, no gates run.
Next: user sign-off on the amended plan → D1 (pure core: types/xp/handles + unit tests). Standing queue unchanged: CI smoke tighten, topic ordering, SES re-appeal, E4 Stripe.
Notes: if boards ever carry rewards, revisit server-side answer verification (the "bounded not prevented" caveat in §3.2).

---

## 2026-08-23 — CI lint-warning fixes + Phase E dev smoke verification
Git HEAD: `96f2716` (develop, pushed)
Done: silenced the 3 CI build-and-test warnings — dropped the unused `FlashcardProgress` type import in `src/lib/home-next-action.ts` (leftover from the landing redesign), added the repo's standard `eslint-disable-next-line @next/next/no-img-element` markers to the two deliberate plain-`<img>` header logos in `src/app/layout.tsx`. Then verified the Phase E deploy on dev end to end: feedback Lambda env carries `FEEDBACK_STORAGE=dynamodb` + all three table names with the DeepSeek provider config preserved (LastModified post-push, so CI applied it); IAM role policy = users GetItem / sessions Get+Update+Delete / rate-limits Get+Update exactly as terraformed. Dev smoke: `GET /api/feedback` → 200 `{configured:true}`; `POST /api/feedback` valid payload, no cookie → **401 `login_required`** (E2 gate live); invalid payload → 400 before the gate (ordering correct); `GET /api/auth/me` → 401; `/pricing`, `/login`, `/login?next=`, `/exams` all 200; pricing page shows the coming-soon line.
Verified: eslint + tsc clean on the two fixed files; AWS checks via `AWS_PROFILE=ib-learning-site`; curl probes above.
Next: Standing queue: Phase D leaderboard, CI smoke tighten, topic ordering, SES re-appeal, E4 Stripe.
Notes: user verified the logged-in path on dev the same day (real OTP sign-in): "Mark with AI" worked end-to-end and the counter decremented — UI shows "29 marks left this month" and `GET /api/feedback` returned `{"configured":true,"remaining":29,"resetAt":"2026-09-01T00:00:00.000Z"}`. Phase E2 is fully verified on dev (401 gate, durable DynamoDB counter, provider call).

---

## 2026-08-23 — Leaderboard (Phase D) design doc — what/how + Duolingo recipe
Git HEAD: `ded271a` (develop, tree dirty: new doc uncommitted)
Done: wrote `docs/leaderboard-plan.md` — the Phase D design (supersedes architecture-evolution-plan §4 sketch). Research pass on Duolingo leagues + leaderboard literature (weekly small-cohort XP contests, relative-vs-absolute board evidence, demotivation/anxiety findings) distilled into §2; design locked around: weekly XP ranked server-side from ACCEPTED sync writes only (cheat-resistant, idempotent — no new write endpoint), stage-scope default board + top-100 + caller neighbourhood view, opt-in per child profile with deterministic adjective-animal handles, daily 500 XP cap + diminishing repeats, free-with-login never-premium (policy), minors' privacy table (COPPA/GDPR-K opt-in, erasure GSI). Infra: new `octav-leaderboard` table (PK scopeWeek / SK profileId + user-index GSI), fifth read-only leaderboard Lambda, XP accrual hook in progress `applyEvent`. Build sequence D1–D8 with done-criteria; leagues/cohorts/subjects boards explicitly deferred behind a density gate (~120 weekly opt-ins per stage); 2 new analytics events defined.
Verified: docs-only — no gates run (no code changed).
Next: user review of the plan's open questions (§12: XP weights, daily cap, global board in MVP, last-week retention) → then D1. Standing queue unchanged: CI smoke tighten, topic ordering, SES re-appeal, E4 Stripe.
Notes: key delta vs the old §4 sketch — no EventBridge reset job (week key derived at read/write + TTL), leaderboard Lambda is READ-only (writes ride the existing sync path's idempotency), per-subject/course boards deferred (density), and promotion/demotion leagues deferred until cohort density exists.

---

## 2026-08-23 — /login return-URL (?next=) + fullwidth-＄ currency fix (garbled \$ content)
Git HEAD: `008b46b` (develop, tree dirty: this change uncommitted)
Done: (1) Return-URL: new `src/lib/safe-redirect.ts` (`sanitizeReturnPath` open-redirect guard: same-site paths only, rejects `//`, `\`, control chars, /login; `loginHref` builder). `/login` reads `?next=` and redirects there after verify + when already signed in (client moved to `src/app/login/login-client.tsx` behind `<Suspense>` for static export). Prompts now carry the return path: header `AccountButton` (usePathname), PaperRunnerClient AI-marking sign-in prompt, `/admin/analytics` both prompts. (2) Content: KaTeX `\$` currency garbles via renderInlineMath's `$...$` splitter (mis-paired delimiters math-ify prose); replaced with fullwidth ＄ across 9 math topics (money-finance full rewrite; equations, yr8-sequences, negative-numbers, explog, dp-sequences, descriptive-statistics, probability, ratio-myp). New `escaped_dollar` audit warning (`findEscapedDollarIssues`) + unit tests; AGENTS.md convention updated (currency = ＄ even in math).
Verified: validate:content ✓; audit:content 0/0 (217 topics, new rule live); npm test 850/850 (+13 safe-redirect, +5 audit); tsc clean; eslint 0 errors on changed files (3 pre-existing warnings elsewhere); build:static ✓ 794 pages; e2e Desktop scoped: auth 12/12 (4 new return-URL tests), ai-marking-quota 5/5 (prompt href + round-trip), ladder/papers/exams/study 15/15; full 3-device (workers=2) 521 passed / 6 failed — all pre-existing full-topic-journey/illustration animation flakes (math journey covering every edited topic passes 4/4 in isolation). UX pass: /login mobile+desktop × light+dark + money quiz/study screenshots reviewed by this model — pass, no findings.
Next: push develop → deploy-dev. Standing queue: CI smoke tighten, topic ordering, SES re-appeal, E4 Stripe.
Notes: local full e2e melts at default workers (CPU count) — CI pins workers=1; use --workers=2 locally. `\$` now banned by audit:content. Applied to the main repo via patch after a full diff review — ONE content regression caught and fixed: the n2 "Profit and Loss" note's Loss formula was flipped to `Selling Price − Cost Price` in the money-finance rewrite (correct: `Cost Price − Selling Price`); every other change was a pure `\$`→＄ substitution. Main-repo re-verification: validate:content ✓, audit:content 0/0, tsc clean, eslint 0 errors, npm test 850/850, scoped e2e (auth + ai-marking-quota, Desktop Chrome) 18/18.

---

## 2026-08-22 — Entitlements E3 (premium tease UI) + UX-review fixes — Phase E0–E3 complete
Git HEAD: `5a78ed0` (develop, tree dirty: Phase E0–E3 uncommitted)
Done: Phase E3 of `docs/entitlement-implementation-plan.md` (E4 Stripe remains deferred). Free/premium split in new `src/lib/entitlements/exam-access.ts` (`paperSetNumber`/`isFreePaperSet`/`isFreeLadderLevel`/`splitPaperSetsByAccess`): first paper set per course free (lowest `-set-<n>`; only set 1 exists today), ladder levels 1–2 free, timed mock mode + sets 2+ + levels 3–5 = `exam-sets-full` premium tease via `LockedFeature` (UX-only per policy, no server gating; `!loaded` renders unlocked — no flash-of-lock). Gated: `/papers` (per-course locked-set group), `/exams` (mock lists), ExamRunnerClient, LadderOverview/Runner. Fresh-context UX-review pass (32 screenshots, mobile 375 + desktop × light/dark × anon/signed-in) found and fixed: (1) 13 identical tease cards on /exams → ONE page-level tease + new `compact` LockedFeature mode (small `Premium · <title>` lock row) per course; (2) tease card escaping the container (full-bleed) on runner pages → contained in the quiz's `max-w-lg` column; (3) live countdown ticking behind the locked exam preview → locked runner no longer mounts QuizGame, renders static h1/meta + new `LockedQuizPreview` (2 greyed sample questions); (4) ladder locked-level status message illegible inside the ghosted preview → live full-opacity status line naming BOTH gates (premium AND score), overview rows 3–5 now say `Premium · unlock with ≥60%…`; (5) PaperRunnerClient AI-row buttons `py-2.5`→`py-3` (44px floor); (6) /pricing gained breadcrumbs + "not taking payments yet" line. AGENTS.md gained the Entitlements conventions bullet. UX waivers recorded: mobile top-right pill overlapping breadcrumbs (pre-existing chrome); LockedFeature unlocked-until-me()-resolves hydration swap (deliberate, documented in the component); /papers locked-set grouping unverifiable (no set-2 content yet).
Verified: npm test **832/832** (75 files; +exam-access 9, exam-gating 12, locked-feature compact); tsc clean; eslint 0 errors (4 pre-existing warnings); e2e scoped (exams/ladder/papers) 14/14 + full suite `npm run test:e2e` **630 passed / 41 skipped / 1 flaky** — iPhone SE app.spec subject-card colour assertion, passes in isolation, pre-existing flake unrelated to Phase E; build:lambda all 4 zips; terraform fmt/validate clean (E2). NOT run: test:e2e:static, validate/audit (no content change).
Next: push develop → deploy-dev applies the feedback Lambda IAM + env (E2 = its first DynamoDB access) — then smoke-verify "Mark with AI" on dev (401 logged out, quota decrement logged in). E4 Stripe when monetization starts (promotes the §2.9 Feature/Entitlement tables; switch AuthContext.login to server-provided entitlements). Consider `/login?next=` return-URL (the sign-in prompt drops users at `/`). Standing queue: CI smoke tighten, topic ordering, SES re-appeal.
Notes: premium in e2e = `tests/e2e/premium-session.ts` (Playwright route interception mocks `/api/auth/me` with a premium payload — dummy accounts are always "free"); quota is charged on the ATTEMPT (a 502 provider failure consumes one mark); admin tier grant = manual edit of the user row's `tier` attribute until E4. Pre-existing content quirk spotted (not from this work): a ladder math stem renders "$2.45"/"$3.85" garbled via InlineMath — needs the fullwidth-＄ content fix.

---

## 2026-08-22 — Entitlements E2 (AI-marking login gate + 30/month durable quota)
Git HEAD: `5a78ed0` (develop, tree dirty)
Done: Phase E2 of `docs/entitlement-implementation-plan.md`. Server: new deps seam `src/lib/feedback/deps.ts` (`FEEDBACK_STORAGE=dummy|dynamodb`, clock, testMode/dummyMode; fail-closed in Lambda via AUTH_ALLOW_DUMMY=1); `DynamoFeedbackStorage` (new `src/lib/feedback/dynamodb-storage.ts` — delegates session validation to DynamoSessionStorage, quota = ONE conditional UpdateCommand on bucket `aimark:<userId>:<YYYY-MM>` in octav-rate-limits, TTL 40d, GetCommand for the read); dummy `InMemoryFeedbackStorage` extends the analytics dummy so the SHARED universe now spans auth→progress→analytics→feedback (progress/deps constructs it). Handler: POST order = parse → per-IP → **401 `login_required`** (shared resolveSession) → provider-wiring 501 (before quota so unconfigured never burns marks) → **429 `quota_exceeded`+`resetAt`** (limit via `aiMarkQuotaForTier`, BEFORE any LLM call) → provider. GET keeps anonymous `{configured}` and adds `{remaining, resetAt}` with a session. Test-mode injections `_testAiMarkUsed`/`_testTier` (FEEDBACK_TEST_MODE=1 + dummy storage only, `_testCode` precedent). lambda/feedback switched to the shared lambda-adapter (cookies-array Set-Cookie). Client: PaperRunnerClient AI row = sign-in prompt (logged out) / button + "N marks left this month" (logged in, non-premium) / premium tease → /pricing (quota spent); self-marking untouched in every state. Terraform: feedback_api gained users GetItem + sessions Get/Update/Delete + rate-limits Get/Update and base env wiring (FEEDBACK_STORAGE=dynamodb + AUTH_*_TABLE names); envs/prod wires the ARNs — FEEDBACK_ENV secret now only carries provider config.
Verified: npm test 810/810 (73 files — +29: feedback handler 401/429/order/month-roll/injection, DDB command shapes, dummy↔simulated-DDB quota parity, deps fail-closed, aiMarkQuotaForTier; paper-runner test mocks auth/entitlements contexts); tsc clean; eslint 0 errors (2 pre-existing react-hooks warnings in PaperRunnerClient); build:lambda all 4 zips; terraform fmt/validate clean; read-only plan: feedback IAM policy + feedback Lambda env ONLY (rest = known local-zip-hash/provisioner artifacts). e2e: ai-feedback.spec + new ai-marking-quota.spec 9/9 Desktop Chrome (logged-out prompt, decrement 30→29, exhausted tease, premium `_testTier` pass); pwa.spec 5/5 under the prod-build pattern (the offline test now signs in first — the button requires a session since E2). UX screenshot sweep (/tmp/ux-e2, 4 combos × 3 states): pass; one fix made (pricing CTA py-2→py-3 for the 44px target); waiver: mobile top-right pill overlapping breadcrumbs is pre-existing chrome. NOT run: full 3-device e2e suite, test:e2e:static.
Next: E3 — premium tease UI for exam sets (LockedFeature wrap, UX-only). Then deploy: push develop → deploy-dev applies the feedback Lambda + IAM (E2 is the first DynamoDB access for that function). Standing queue unchanged: CI smoke tighten, topic ordering, SES re-appeal, native invoked_via_function_url migration.
Notes: quota is charged on the ATTEMPT (before the LLM call) — a 502 provider failure still consumes one mark; revisit if real users complain. Premium users see no remaining-counter (effectively unlimited). Login page has no return-URL support — the sign-in prompt links to /login and the user navigates back manually (consider a `?next=` param at E3/E4). Admin tier grant remains a manual DDB edit until E4. Per-month window keys are derived from the deps clock; DDB TTL is cleanup only.

---

## 2026-08-22 — Entitlements E0+E1 (tier model, me() entitlements, EntitlementsContext, LockedFeature)
Git HEAD: `5a78ed0` (develop, tree dirty)
Done: Phase E0+E1 of `docs/entitlement-implementation-plan.md`. New `src/lib/entitlements/features.ts` (Tier, FeatureId = ai-marking/ai-marking-unlimited/exam-sets-full, TIER_FEATURES, featuresForTier, AI_MARK_FREE_MONTHLY_QUOTA=30, AI_MARK_PREMIUM_MONTHLY_CAP=1000). `UserRecord.tier` ("free" default on registration in newUserFor; `PublicUser` gains tier); `withTierDefault()` in auth/types.ts reads a missing/unknown tier back as "free" — applied in DynamoSessionStorage.getUserById (covers auth+progress+analytics Lambdas), DynamoAuthStorage.getUserByEmail/updateUser, and the InMemory dummy (no migration needed). `handleMe` payload gains `entitlements` (server = single source of truth); verify-otp/account responses unchanged (plan: me() only). Client: auth-client `me()` now returns `{user, entitlements} | null` (AuthUser gains tier); AuthContext stores `entitlements` (login derives via shared featuresForTier — verify-otp carries no list); new `src/context/EntitlementsContext.tsx` (`has(featureId)`, settles with authLoaded, wired in layout between Auth and Progress providers); new `src/components/LockedFeature.tsx` (inert+aria-hidden preview, benefit copy, /pricing link; renders unlocked while !loaded); stub `src/app/pricing/page.tsx` (Free/Premium split per policy, static-export safe).
Verified: `npm test` 781/781 (70 files) incl. new entitlements-features/entitlements-context/locked-feature tests + tier tests in auth-http-handler/auth-dynamodb-storage/auth-dummy (dummy↔DDB parity for tier); `npx tsc --noEmit` clean; eslint on changed files 0 errors (6 pre-existing-pattern warnings); `npm run build:lambda` built all 4 zips. NOT run: e2e, next build, validate/audit (no content change).
Next: E2 — AI-marking login gate + 30/month durable quota (feedback deps seam, octav-rate-limits `aimark:<userId>:<YYYY-MM>` bucket, terraform grants for the feedback Lambda, PaperRunnerClient gate); E3 tease UI can then wrap exam sets in LockedFeature.
Notes: E2 needs a way to simulate premium/quota state in e2e — no tier-setting injection exists yet (fresh dummy accounts are always "free"; unit tests inject entitlements by mocking auth-client's me()). Admin tier grant for now = manual DDB edit of the user row's `tier` attribute. E4 must switch AuthContext.login to server-provided entitlements (currently tier-derived client-side) when the static map is replaced by the Feature/Entitlement tables.

---

## 2026-08-22 — Entitlement policy + implementation plan (docs only)
Git HEAD: `5a78ed0` (develop, tree dirty: 2 new docs, AGENTS.md)
Done: agreed the three-tier gating policy with the user and drafted it into `docs/entitlement-policy.md` — Tier 0 anonymous: all notes/flashcards/quizzes + diagnostics (SEO funnel); Tier 1 free-with-login: sync/profiles, mixed review, results history, leaderboard (Phase D), AI marking capped at **30 marks/calendar-month per account** (bucket `aimark:<userId>:<YYYY-MM>` in octav-rate-limits); Tier 2 premium: unlimited AI marking + full exam/ladder/mock tier. Enforcement principle: gate SERVICES (server re-checks session), not content (static bundle is readable regardless). Implementation plan in `docs/entitlement-implementation-plan.md`: E0 tier field + static `tier → featureId[]` map (no DynamoDB tables until Stripe) → E1 `me()` entitlements + `EntitlementsContext` + `LockedFeature` → E2 AI-marking login gate + durable quota (feedback Lambda gains its first DynamoDB grants: users/sessions read + rate-limits update; quota checked BEFORE the LLM call; 401 login_required / 429 quota_exceeded) → E3 premium tease UI for exam sets (UX-only, accepted risk) → E4 Stripe (promotes the §2.9 Feature/Entitlement tables). AGENTS.md roadmap line updated.
Verified: docs-only — no gates run. Plan grounded in reads of `src/lib/feedback/http-handler.ts`, `lambda/feedback/index.ts`, auth session/me shape, and the `incrementProgressSyncCount` pattern.
Next: E0+E1 (one small PR) when picked up; Phase D leaderboard can interleave. Standing queue unchanged: CI smoke tighten, topic ordering, SES re-appeal.
Notes: user confirmed the analytics + OTP verifications are DONE on both dev and prod (clears the A8/Resend Next items). Free AI quota set by user at 30/month per login id (not per child profile — family shares the account quota).

---

## 2026-08-22 — StudyNoteBody: headerless pipe tables skip the empty `<thead>`
Git HEAD: `a1f46db` (develop, tree dirty: component + test uncommitted)
Done: UX-review finding 1 from the pipe-table work (2026-08-21 entry below) — headerless grids authored with an empty header row (`| | | | |`, e.g. the pinyin initials table) rendered a phantom grey band. `StudyNoteBody.tsx` now skips `<thead>` when every header cell is empty. +1 test (`tests/unit/study-note-body.test.tsx`, "headerless tables" describe). Work was stashed locally, then merged on top of `origin/develop` (a1f46db, 10 commits: analytics Phase A complete, Resend email swap, progress sync rate limit, WAF decision).
Verified: pre-stash run — npm test **734/734** (733 + 1), tsc/eslint changed files, validate:content green; UX-review pass (14 Playwright screenshots, `/tmp/ux-screenshots-tables/`): pass-with-waivers — German numbers table uses a data row as header (content-authoring pattern, not a renderer bug); KaTeX cells can wrap mid-expression at 375px (acceptable). Post-merge: `study-note-body.test.tsx` 11/11, `tsc --noEmit` clean.
Next: commit + push the headerless fix with the next develop push. Standing queue per entries above: CI smoke tighten 200|429|502→200|429, topic ordering, SES re-appeal outcome.
Notes: the upstream 2026-08-21 pipe-table entry describes the same base change (733 tests); this entry is the delta on top (734).

---

## 2026-08-22 — Decision: skip AWS WAF for now (app-layer limiters remain)
Git HEAD: `ad0ed80` (develop)
Done: evaluated AWS WAF for both CloudFront distributions — ONE shared us-east-1 Web ACL covers dev+prod (association is free; cost is per-ACL). Tiers costed from the AWS pricing page: C ~$6/mo (rate-based rule only), A ~$7/mo (rate + AWS-managed IP reputation list), B ~$28–30/mo (+ AWSManagedRulesCommonRuleSet, ~21 rules). **User decision: skip WAF for now** — no extra cost; the existing durable app-layer limiters (auth per-email, analytics per-IP, progress per-user) + zod validation + per-IP ingest budgets remain the protection. Implementable on request (terraform: `modules/waf` + `web_acl_id` on the site module + both module calls; in-place distro updates, no recreation).
Verified: decision only — no gates run.
Next: standing queue minus WAF: CI smoke tighten 200|429|502→200|429, topic ordering, SES re-appeal outcome.
Notes: WAF is defense-in-depth, not a limiter replacement; revisit if attack/bot traffic shows up (Tier A is the recommended entry point).

---

## 2026-08-22 — Durable per-user rate limit on POST /api/progress/sync
Git HEAD: `8742e8f` (develop, tree dirty)
Done: added a durable fixed-window per-user sync budget (**120 syncs / 10 min**, bucket `progress-sync:<userId>:<epoch>` in `octav-rate-limits`) to the sync write path. `ProgressStorage.incrementProgressSyncCount` added to DDB (one conditional UpdateCommand, TTL = window end — the auth/analytics limiter pattern) and the dummy (mirror with the SHARED injectable clock: `InMemoryAuthStorage`'s clock made `protected` so the whole auth→progress→analytics universe chain uses one clock). Handler: 429 after payload/profileId validation, BEFORE any write (client already treats 429 as transient → backoff+retry, no data loss). Terraform: `progress_api` gains `rate_limits_table_arn` + `dynamodb:UpdateItem` grant; `envs/prod` wires `AUTH_RATE_LIMITS_TABLE`. No new secret, no CI change.
Verified: npm test **751/751** (+6: 2 DDB command shapes, 2 dummy, 1 parity across a window roll, 1 handler 429-no-write; deps missing-table case), tsc clean, eslint clean, `build:lambda` all 4 zips, terraform fmt/validate clean, read-only plan: progress IAM policy + progress Lambda env changes only (plus the known auth/analytics/feedback secret-env artifacts + 3 provisioner re-runs — all expected; 3 add / 5 change / 3 destroy).
Next: push develop → deploy-dev applies (progress Lambda + IAM gain the rate-limits wiring). Standing queue: WAF on both distros, CI smoke tighten 200|429|502→200|429, topic ordering, SES re-appeal.
Notes: constants `PROGRESS_SYNC_LIMIT_PER_WINDOW`/`PROGRESS_SYNC_WINDOW_SECONDS` in `src/lib/progress/types.ts`; GET /api/progress intentionally not rate-limited (authenticated read of own data).

---

## 2026-08-22 — Analytics A8: docs check-off
Git HEAD: `3e5deba` (develop, tree dirty)
Done: Phase A marked complete in the docs. `docs/architecture-evolution-plan.md` §7 Phase A checklist rows A0–A8 now ✅ with verification evidence (test counts, e2e results, plan summary, deploy date); `docs/phase-a-analytics-plan.md` status header → "✅ Complete (2026-08-22)"; AGENTS.md analytics bullet gains the dummy-able note + the `X-Forwarded-Host` host-split note. All gates (build:lambda 4 zips, npm test 745/745, tsc/eslint/build, e2e 613 passed, terraform fmt/validate/plan) were verified in the A5/A6/A7 + host-fix sessions — this change is docs-only.
Verified: docs-only — no gates re-run (markdown edits only).
Next: (1) promote `main` when ready → prod analytics + dashboard; watch the dev/prod "Traffic split" after real traffic. (2) standing queue: WAF on both distros, durable `/api/progress/sync` rate limit, CI smoke tighten 200|429|502→200|429, topic ordering, SES re-appeal outcome.
Notes: analytics is now fully shipped (A0–A8) on dev.

---

## 2026-08-22 — Fix analytics host attribution (dev/prod traffic split)
Git HEAD: `cc07ce5` (develop, tree dirty)
Done: `src/lib/analytics/http-handler.ts` now stores the ORIGINAL viewer host from the `X-Forwarded-Host` header instead of `requestUrl.hostname`. CloudFront's `/api/*` origin request policy (managed `AllViewerExceptHostHeader`, `b689b0a8-…`) rewrites `Host` to the Function URL origin domain — the old code would have stored the SAME analytics-Lambda domain for both `dev.octavlearning.com` and `octavlearning.com`, collapsing the dashboard's "Traffic split" (`hosts` aggregate) into one row. Fallback unchanged for direct Function URL hits / the dev Next route. Regression test added (`analytics-http-handler.test.ts` — x-forwarded-host wins).
Verified: npm test **745/745** (+1), tsc clean, eslint clean, `npm run build:lambda` (analytics zip rebuilt).
Next: unchanged (A8 finish, ANALYTICS_ADMIN_EMAILS repo variable, WAF/progress rate-limit queue).
Notes: x-forwarded-host is CloudFront-added (viewer Host) and only used for analytics attribution — spoofing it pollutes the split, not security.

---

## 2026-08-22 — Analytics A5/A6 + A7 e2e: dashboard, terraform deploy, analytics e2e
Git HEAD: `cdb6e00` (develop, tree dirty: A5/A6/A7 uncommitted)
Done: finished Phase A — A5: `src/app/admin/analytics/page.tsx` dashboard (static client page, no chart lib — Tailwind CSS bars; 7/30/90 toggle; page_view daily chart + sign-ins stat + events table + top pages/referrers + dev/prod hosts split; 401/403/error states; single h1 via Breadcrumbs currentAsHeading). A6: terraform — `octav-analytics-events` table (PK k/SK s, TTL) + outputs; new `terraform/modules/analytics_api` (iblearn-analytics Lambda + Function URL + least-privilege IAM: events Put/Update/Query, rate-limits Update, users Get, sessions Get/Update/Delete; provisioner convention; reserved_concurrency null); site module `analytics_origin_domain` var + origin + `/api/analytics/*` behavior BEFORE `/api/*` (both distros); envs/prod `analytics_env`/`analytics_admin_emails` vars + module + both site calls; ci.yml `TF_VAR_analytics_env` + `TF_VAR_analytics_admin_emails` + `/api/analytics/_health` smoke in BOTH deploy jobs. A7 e2e: `tests/e2e/analytics.spec.ts` (page_view fires on navigation; quiz flow fires quiz_started/quiz_completed via `/api/analytics/event` interception; dashboard logged-out prompt / non-admin 403 / admin renders) + playwright config pins `ANALYTICS_STORAGE=dummy`, `ANALYTICS_ADMIN_EMAILS=admin@example.com`, `PROGRESS_STORAGE=dummy`. AGENTS.md updated (analytics handler-contract bullet; FOUR lambdas).
Verified: npm test **744/744**; tsc clean; eslint clean (1 set-state-in-effect warning on the dashboard fetch effect — same class as pre-existing); `npm run build` green (807 pages incl /admin/analytics); terraform fmt/validate clean; read-only plan **9 add / 6 change / 0 destroy** (analytics table + module + both CloudFront behavior updates; auth/feedback env diffs = known artifacts); `npm run build:lambda` 4 zips; e2e analytics spec **15/15** (3 devices); FULL e2e suite: **613 passed / 41 skipped / 0 failed** (3 devices, 6.5m).
Next: (1) commit/push develop → deploy-dev applies analytics infra; **user action: set the `ANALYTICS_ADMIN_EMAILS` repo VARIABLE** (and optional `ANALYTICS_ENV` secret); verify dashboard on dev. (2) A8: check off plan rows + docs. (3) A7 remaining unit tests (analytics-types/dummy/dynamodb-storage/parity) if gaps remain. (4) standing queue: WAF, progress rate-limit, smoke tightening (200|429), topic ordering.
Notes: events only ingest in prod AFTER the A6 deploy; dashboard data is empty until then. `ANALYTICS_ADMIN_EMAILS` is a repo VARIABLE (allowlist, not a credential). Fixed during A5: an accidental duplicate `<h1>` (page h1 + Breadcrumbs currentAsHeading) caught by the e2e.

---

## 2026-08-22 — Analytics A4: instrument the event taxonomy
Git HEAD: `5295453` (develop, tree dirty: A4 instrumentation uncommitted)
Done: wired the 17-event analytics taxonomy (`src/lib/analytics/types.ts`) into every call site (plan §A4). `quiz_started`/`quiz_completed` in `QuizPageClient` (source `topic_page`, incl. duration), `MixedReviewClient` (`mixed_review`), `LadderRunnerClient` (`ladder`); `flashcard_session_started/completed` in `FlashcardsPageClient`; `diagnostic_started/completed` (topicCount + weakAreaCount <70%) in `DiagnosticRunnerClient`; `exam_started/completed` (incl. `timedOut` — added the flag to `QuizGame.onComplete`) in `ExamRunnerClient` + `PaperRunnerClient`; `paper_marked_with_ai` (per-question) in `PaperRunnerClient`; `auth_otp_requested` (email domain only)/`auth_login_completed` (role) in `login/page.tsx`; `auth_logout` in `AccountButton`; `pwa_installed` (`appinstalled`) in `ServiceWorkerRegistration`; `pwa_offline_banner_shown` in `OfflineBanner`; `search_performed` (debounced) in `SubjectPageClient`; `cta_clicked` via new `src/components/CtaLink.tsx` (used by Hero, home dashboard cards, exams→diagnostics cross-link). `tests/unit/quiz-game.test.tsx` updated for the new `timedOut` arg.
Verified: npm test **744/744**, `npx tsc --noEmit` clean, eslint clean, `npm run build` green (CtaLink client-in-server usage fine).
Next: A5 admin dashboard (`/admin/analytics`), A6 terraform (table+Lambda+`/api/analytics/*` behavior) so events are actually ingested in prod, A7 analytics tests/e2e. NOTE: events are no-ops (404, silently dropped) until A6 lands.
Notes: diagnostic fires its dedicated `diagnostic_*` events, not `quiz_*`, to avoid double counting (the `diagnostic` quiz-source enum value stays available). Ladder/mixed-review use synthetic ids (`subjectId:'ladder'`, `MIXED_REVIEW_*`) in quiz events.

---

## 2026-08-22 — Account: edit child-profile stage (rename → edit)
Git HEAD: `fb27c28` (develop, tree dirty: account-page change uncommitted)
Done: the child-profile "Rename" flow only edited the name, so stage could not be changed. `src/app/account/page.tsx` now edits name **and** stage: the edit row gains a stage `<select>` (KS3/IGCSE/IB DP), the flow is relabelled "Rename"→"Edit" (`startEdit`/`saveEdit`, `editName`/`editStage`), and `saveEdit` passes `stage` through `updateAccount` (full-replace `childProfiles`). `tests/e2e/auth.spec.ts` updated: the "profile picker and account settings" test now changes Alex's stage to `dp` and asserts the "IB DP" badge appears.
Verified: npm test **744/744**, tsc clean, eslint clean (1 pre-existing `react-hooks/set-state-in-effect` warning on the untouched `loadSessions` effect), e2e `auth.spec.ts` **9/9** (Desktop Chrome). Full 3-device e2e matrix deferred to CI.
Next: push develop → deploy-dev → verify profile stage edit on dev → then the standing Resend OTP check (Gmail/Hotmail) + promote main; tighten CI smoke 200|429|502→200|429; SES re-appeal outcome.
Notes: the server schema (`accountUpdateSchema`) already accepted `stage` — only the UI was missing the control; no backend change. UX-review visual pass waived (this model can't read images); the edit row is responsive (flex-1 + w-full, no fixed widths).

---

## 2026-08-22 — Fix child-profile save 500 ("Internal error") + analytics test time-bomb
Git HEAD: `496988a` (develop, tree dirty: fixes uncommitted)
Done: fixed a genuine DynamoDB defect found live on dev — saving a child profile (and any account update: rename/remove/display-name) 500'd with "Internal error". Root cause (CloudWatch `/aws/lambda/iblearn-auth`): `DynamoAuthStorage.updateUser` put `:userId` in `ExpressionAttributeValues` but never referenced it in the UpdateExpression (userId is the Key), and DynamoDB rejects unused expression values ("Value provided in ExpressionAttributeValues unused in expressions"). Removed the unused `:userId`; corrected `auth-dynamodb-storage.test.ts` which had *asserted* the buggy shape, and added a regression guard (every `:placeholder` in values must be referenced by Update/Condition expressions). Also fixed a pre-existing time-bombed `analytics-http-handler.test.ts` summary test (seeded 2026-08-15/16 dates vs the real clock) by pinning an injectable clock — it had started failing at the 2026-08-22 date rollover and would have blocked CI.
Verified: npm test **744/744**, tsc clean, eslint clean (both changed test files + storage), `npm run build:lambda` (auth zip rebuilt with the fix). e2e not re-run (server-side change, no UI delta).
Next: push develop → deploy-dev → re-test child-profile add/rename/remove on dev (should now 200) → then the standing Resend verification (OTP on dev Gmail/Hotmail) + promote main. Then tighten CI smoke 200|429|502→200|429; SES re-appeal outcome.
Notes: the dummy `InMemoryAuthStorage.updateUser` just sets a map, so it never mirrored this DynamoDB-only failure — hence the unit-suite gap; the parity test style (dummy↔DDB) does NOT cover unused ExpressionAttributeValues, only real DynamoDB / the new placeholder-reference guard does.

---

## 2026-08-21 — Email provider swap: SES → Resend (post-denial)
Git HEAD: `084004b` (develop, tree dirty: Resend swap uncommitted)
Done: SES production access was denied twice, so OTP delivery is provider-swapped to **Resend** (option b, PROGRESS.md 2026-08-18). Code: new `src/lib/auth/resend-sender.ts` (`ResendEmailSender`, one `POST api.resend.com/emails`, injected `fetch` — no new dependency); templates extracted to `src/lib/auth/otp-email.ts` (shared with `ses-sender.ts`); `src/lib/auth/deps.ts` parses `EMAIL_PROVIDER` `{"NAME":"resend|ses|dummy","API_KEY":"..."}` (precedence over `AUTH_EMAIL`, fail-closed on malformed JSON/unknown NAME). Plumbing: terraform `email_provider` var + `EMAIL_PROVIDER` Lambda env (`terraform/envs/prod/main.tf`); CI `TF_VAR_email_provider: secrets.EMAIL_PROVIDER` in both deploy jobs. Docs updated: AGENTS.md (deploy/CI/CD/accounts bullets), architecture-evolution-plan §6.5/B3/Q7, future-tech-stack-evolution. SES sandbox + `terraform/modules/ses` kept dormant; re-appeal submitted.
Verified: npm test **744/744** (+11: 3 resend-sender, 8 EMAIL_PROVIDER deps), tsc clean, eslint clean, terraform fmt/validate clean, read-only plan shows only the auth Lambda env update + provisioner re-run (+ known FEEDBACK_ENV artifact), `npm run build:lambda` all 4 zips. Resend domain verified + 2 test emails delivered (user, Gmail + second address).
Next: (1) commit/push develop → deploy-dev applies `EMAIL_PROVIDER` → verify OTP to Gmail+Hotmail on dev → promote main. (2) tighten CI smoke 200/429/502 → strict 200/429 once Resend verified. (3) track SES re-appeal outcome (flip secret to `{"NAME":"ses"}` or `{}` to fall back). (4) prior queue: topic ordering, Phase A A4.
Notes: `EMAIL_PROVIDER` secret convention = single-line JSON straight quotes (AGENTS.md). From-address reuses `SES_FROM_ADDRESS` (`noreply@octavlearning.com`). No local terraform apply (CI-only). Resend free tier 3,000/mo covers OTP volume.

---

## 2026-08-21 — StudyNoteBody: Markdown pipe tables render as real `<table>`
Git HEAD: `9bad944` (develop, tree dirty: component + tests + .gitignore uncommitted)
Done: closed the 2026-08-20 finding — `src/components/StudyNoteBody.tsx` now detects a pipe-table block (header `| a | b |` + separator `^\|[\s:|-]+\|$` + body rows) and renders a real `<table>` (`<thead><th>` / `<tbody><td>`), consumed in one pass via `splitTableRow`/`isTableSeparator` helpers. Cells go through `renderInlineMath` (bold + inline KaTeX preserved); ragged rows are padded/truncated to the header width; a `|` line with no separator falls through to the paragraph branch. Styling: `overflow-x-auto` wrapper, `w-full border-collapse text-sm`, `border-gray-200 dark:border-gray-700`, header `bg-gray-50 dark:bg-gray-800 font-semibold`, body `text-gray-700 dark:text-gray-300 align-top`. Added 5 tests to `tests/unit/study-note-body.test.tsx`; added `/ux-screenshots/` to `.gitignore`. No content changes.
Verified: npm test **733/733** (728 + 5 new), `npx tsc --noEmit` clean, eslint clean on both changed files, validate:content green. Content-wide smoke (temporary test, removed): all 136 tables (german 69 / chinese 60 / math 7) render as `<table>` with no raw `|`/`---`. Programmatic UX assertions (Playwright, 3 study pages × mobile/desktop × light/dark): no horizontal page overflow at 375px, `overflow-x-auto` present, 14px cells, distinct header bg in both themes, KaTeX+bold intact in cells.
Next: (1) push to develop → deploy-dev applies the SES IAM fix, then verify request-otp. (2) SES appeal vs provider-swap decision (pre-launch blocker). (3) prior queue: topic ordering within groups, Phase A A4 instrumentation.
Notes: standing UX-review *visual* pass deferred — this model (`deepseek-v4-pro`) does not accept image input, so the 12 screenshots could not be inspected; objective UX criteria were verified programmatically instead (recorded as a waiver). Tables live only in note bodies; `questions[].stem` tables (different component) remain out of scope.

---

## 2026-08-20 — DEV fixes: SES IAM scope (OTP send failure) + `**bold**` rendering with audit gate
Git HEAD: `622dc07` (develop, tree dirty: this change uncommitted)
Done: fixed both issues from the 2026-08-19 "DEV issues recorded" entry. (1) **OTP send failure**: root cause was the auth Lambda's IAM policy scoping `ses:SendEmail` to the FROM domain identity ARN — SES sandbox ALSO authorizes against the recipient identity ARN, so every send AccessDenied'd. `terraform/modules/auth_api/main.tf` now uses `resources = ["*"]` + `StringEquals ses:FromAddress = noreply@octavlearning.com` condition (sender least-privilege kept); the `ses_identity_arn` module var was replaced by `ses_from_address` (envs/prod call site updated). Unverified recipients (the Hotmail case) still 502 in sandbox — now with the true `MessageRejected` in logs — until SES production access; appeal/provider-swap decision deferred (user call). CI smoke probe left at 200/429/502 per the 2026-08-18 decision. (2) **`**` rendering**: `renderInlineMath` (`src/components/InlineMath.tsx`) now renders `**bold**` as `<strong className="font-semibold text-gray-900 dark:text-gray-100">` in non-math segments — one change covers notes, flashcards, quiz, papers, descriptions. New `audit:content` check `unbalanced_bold` (`findBoldIssues`): flags unpaired/empty(`****`)/math-spanning markers across all topic text fields + paper fields; `**` inside `$...$` is not flagged (math stripped first). Docs: new "Bold" section in `docs/CONTENT_STYLE.md`.
Verified: audit:content 0/0 (existing 34 files / 2,334 `**` all valid), validate:content, npm test **728/728** (+13: 7 findBoldIssues, 2 audit wiring, 4 renderer), tsc, eslint changed files clean, e2e Desktop Chrome **205 passed / 8 skipped**, terraform fmt/validate clean + plan **0 add / 2 change / 0 destroy** (auth IAM policy only; the feedback-Lambda env diff is the known local-plan FEEDBACK_ENV artifact). UX-review pass: 12 screenshots (german/math/chinese study × mobile/desktop × light/dark) — verdict pass; waiver: finding 6 below.
Next: (1) ~~push + post-deploy verify~~ DONE same day: pushed `9bad944`, CI run 32374334969 success, deploy-dev applied; request-otp to verified `yong.ouyang@gmail.com` → 200 + delivered, verify-otp → 200 + session cookie, /api/auth/me → 200 (full login round trip confirmed on DEV; expired code correctly 400s); hotmail → 502 with `MessageRejected: Email address is not verified` in CloudWatch (AccessDenied gone — IAM fix confirmed live). (2) SES appeal vs provider-swap decision still open (pre-launch blocker — the ONLY remaining cause of OTP 502s for unverified recipients). (3) NEW finding (pre-existing, UX pass): markdown pipe tables in German/Chinese vocab notes render as raw `| --- |` text — StudyNoteBody has no table support; follow-up needed (render tables or restyle content). Then prior queue (topic ordering, Phase A A4).
Notes: no local terraform apply (CI-only rule); deploy requires the git push, which needs user confirmation. UX nit recorded: bold inside emoji marker lines has no visual delta (marker lines are already semibold) — harmless, authors shouldn't rely on it there.
Git HEAD: `622dc07` (develop, tree clean)
Done: documentation-only entry — logged two issues observed on https://dev.octavlearning.com for tomorrow's session:
1. **Sign-in code send fails for a Hotmail address** — login page shows "Could not send your code. Please try again." (`src/app/login/page.tsx:45`, from the 502 at `src/lib/auth/http-handler.ts:243`). CloudWatch `/aws/lambda/iblearn-auth` shows: `OTP email failed: not authorized to perform 'ses:SendEmail' on resource 'arn:aws:ses:ap-southeast-1:305655353474:identity/gzkerry@hotmail.com'` (same signature for the hourly `ci-probe@example.com` smoke probes today). Terraform scopes `ses:SendEmail` to the FROM domain identity only (`ses_identity_arn` var, `terraform/modules/auth_api`); in SES sandbox, sends are also authorized against the recipient identity ARN, so this fails with AccessDenied before any delivery attempt. Two layered causes: (a) IAM resource scope too narrow; (b) SES sandbox itself still blocks unverified recipients (production access DENIED 2026-08-18). Note the CI smoke tolerating 502 masks this failure mode.
2. **Literal `**` visible in topic notes** — `**bold**` markdown (used to wrap pinyin etc.) is not rendered: `StudyNoteBody.tsx`/`InlineMath.tsx` support lists, math, indentation, emoji markers — no bold. 2,334 `**` occurrences across 34 topic files, ALL in note bodies (none in flashcards/questions/markschemes): chinese 10 files, german 13, history 7, math 3 (math-algebra-1, math-dp-ai-graph-theory, math-dp-ai-voronoi-diagrams), ict 1 (ict-yr7-python-basics). Not caught by validate:content/audit:content.
Verified: docs-only — no gates run. Diagnosis grounded in CloudWatch logs + terraform + renderer source reads.
Next: (1) fix auth email path — decide IAM scope widening vs SES appeal/provider swap, and test a verified-recipient send to see if IAM scope breaks those too; (2) fix `**` rendering — either teach StudyNoteBody bold (check flashcard/question renderers too) or strip `**` from content + add an audit:content rule. Then resume prior queue (topic ordering, Phase A A4).
Notes: no code changed this session.

---

## 2026-08-19 — KS3 English gap fill: 9 new topics from the English Y7–9 reference
Git HEAD: `66bfc94` (develop, tree dirty: english topics + docs uncommitted)
Done: reviewed the external English Y7–9 reference PDF (confidential, unnamed in repo — it was missing from the one-pager used in the previous session). Wrote `docs/ks3-english-curriculum-notes.md`: reference course shape (language+literature spine: novel study, short stories, poetry, drama, Shakespeare yearly, presentations; Cambridge Lower Secondary objectives), a full gap table, and the enrichment plan. Added **9 topics** (english 25 → 34): eng-yr7-identity-autobiography (writing), eng-yr7-short-story (reading), eng-yr7-graphic-novels (reading), eng-yr8-short-story-writing (writing), eng-yr8-modern-drama (reading), eng-yr9-descriptive-writing (writing), eng-yr9-close-reading (reading), eng-yr9-letters-interviews (writing), eng-yr9-war-poetry (reading). All strand-tagged, NO year tags — deliberate: a year tag moves a topic out of its strand group (topic-groups.ts), and English stays strand-grouped; year mapping lives in the doc. War poetry quotes public-domain lines only (Horace, Owen d.1918, McCrae 1915); everything else original.
Verified: generate:registry (217 topics), validate:content, audit:content 0/0, npm test **715/715** (content-registry english count updated), tsc. No UX pass — content-only change, no app/component surfaces touched. e2e not re-run (no UI changes since last green run).
Next: (1) topic ordering within groups (registry order buries intro topics) still open; (2) practice papers for the 5 new courses if wanted; (3) illustrations for new topics; (4) optional: split Shakespeare by genre (comedy vs tragedy). Then Phase A — A4 instrumentation call sites.
Notes: identity-poem worked example is original (no published poem quoted — "Where I'm From" is copyrighted, structure referenced only). Reading-record awards concept noted as out of scope for topic JSONs (habit, not content).

---

## 2026-08-19 — KS3 curriculum alignment: 5 new subjects (66 topics), gap fills, science year tags
Git HEAD: `2d22bc0` (develop, tree dirty: full change uncommitted)
Done: cross-checked KS3 content against an external Y7–9 curriculum reference (confidential — must never be named in the repo; pre-existing mentions in docs/ scrubbed this session). **New subjects** (topic dirs under src/content/data/topics/, all ks3 + year-tagged): geography 10, history 11, ict 12, chinese 20 (14 foundations + 6 literature), german 13 — 66 topics at 7 notes/12 flashcards/15 questions. **Gap fills**: math-yr7-number-bases, math-yr9-scatter-graphs, chem-ion-tests-1, bio-nutrition-1, phys-simple-machines-1. **Year tags** added to all 36 KS3 science topics (bio-reproduction-1 and phys-energy-resources-1 intentionally untagged — span years). **Plumbing**: subjects.json + SubjectId union + zod enum extended; NEW `src/lib/subject-emoji.ts` replaces the 3 duplicated emoji ternaries (page.tsx, progress, SubjectPageClient); generate-registry.ts now emits `Partial<Record<SubjectId,…>>` so subjects.json can run ahead of topic dirs; 5 course entries in courses.ts (geog/hist/ict/chin/germ-ks3; NO paper sets yet — papers page tolerates this). Tests updated: content-registry (counts/10 subjects), content-schema, diagnostics/exams course counts (8→13), app.spec + diagnostics/exams e2e counts.
Verified: generate:registry (10 subjects, 208 topics, 8 papers), validate:content, audit:content (0/0 — fixed stray `$` in ict-yr7-spreadsheets by rewording + fullwidth ＄ in 2 absolute-reference questions; InlineMath would have mangled them), npm test **715/715**, tsc, eslint, validate:illustrations ×2, e2e full suite (592 passed; 6 failures were hardcoded course counts in diagnostics/exams specs — fixed, those specs re-ran 21/21 green). UX-review pass: 28 screenshots (7 pages × mobile/desktop × light/dark) — no blockers; waivers: mobile top-right pill overlapping subject header + hero CTA mid-word wrap are PRE-EXISTING shared chrome; topic order within year groups = registry order (intro topics not first) — follow-up decision; fixed its one content finding (hist-yr7-medieval-china retitled "Imperial China: Dynasties, Inventions & Daily Life").
Next: (1) decide topic ordering within year groups (registry/filename order vs curated); (2) practice papers for the 5 new courses if wanted; (3) illustrations for new topics (none yet — optional field); (4) consider quiz UX for pinyin tone audio (out of scope today). Then Phase A — A4 instrumentation call sites.
Notes: swarm authoring hit the quota limit mid-run (45/66 files landed before 403s); old agent IDs could NOT be resumed next session ("instance does not exist") — re-issued the remaining 21 files as fresh batch agents. Chinese/German topics use vocab-table notes + 汉字/pinyin or German/English flashcards; ICT forbids LaTeX and literal `$` in content (use words or fullwidth ＄ for cell references).

---

## 2026-08-18 — AWS updates: concurrency quota approved (1000); SES production access DENIED
Git HEAD: `2d22bc0` (develop, tree clean)
Done: logged two AWS account updates and assessed impact. (1) Service Quotas L-B99A9384 (ap-east-1 concurrent executions) approved 10 → **1000** — unblocks `reserved_concurrent_executions` on the auth/progress/feedback Lambdas (deferred 2026-08-16; module variables already exist, default null). (2) SES production access (ap-southeast-1) **DENIED** — the pre-launch blocker stands: sandbox mode means OTP emails only reach SES-verified addresses, so public signup/login, progress sync, export/delete-account, and the Phase A admin dashboard (session-gated) all stay dark. Anonymous site, local progress, and AI marking are unaffected.
Verified: docs-only entry — no gates run. Assessment grounded in `src/lib/auth/ses-sender.ts` (SES is the ONLY email path; auth is email-OTP-only, no fallback) and the `EmailSender` one-method interface seam (`src/lib/auth/types.ts:146`).
Next: decide SES path — (a) appeal with a fuller use-case (OTP flow, sample email, bounce/complaint story; denial is per-region), (b) swap provider via a new `EmailSender` impl + deps branch + secret (~half day, removes the AWS-approval dependency), (c) defer accounts and launch anonymous-only. Also: set `reserved_concurrent_executions` (e.g. 10) in the next terraform-touching session. Then continue Phase A — A4 instrumentation call sites.
Notes: the CI smoke note "tighten request-otp probe to strict 200 once SES production access is granted" is now moot — keep the 200/429/502-accepting probe; don't "fix" it later.

---

## 2026-08-17 — Phase A A3: client analytics library + page-view tracker
Git HEAD: `1fc99bc` (develop, tree dirty: A3 client + tests)
Done: A3 per docs/phase-a-analytics-plan.md — `src/lib/analytics.ts` (trackEvent/trackPageView; sendBeacon → fetch keepalive fallback when absent/returns false; silent catch, never throws into app code; no-op on `navigator.doNotTrack === '1'`; per-tab session id = `crypto.randomUUID()` in sessionStorage `octav_analytics_session`, lazy on first event, in-memory fallback when storage throws; raw url/referrer, server normalizes; SSR-safe — window/navigator only touched inside functions). `src/components/AnalyticsTracker.tsx` ('use client', renders null; page_view on mount + every usePathname change; skips /admin/*), mounted in `src/app/layout.tsx` beside ServiceWorkerRegistration. Tests: `tests/unit/analytics-client.test.ts` (12 — beacon happy path asserting the envelope passes the SERVER `analyticsEventSchema`, fetch fallback ×2, DNT no-op, lazy/stable/randomUUID session id, storage-throws fallback, beacon-throw + fetch-reject silent catch, no-window SSR import) and `tests/unit/analytics-tracker.test.tsx` (5 — mount fire, pathname-change refire, no refire on same path, /admin skip, renders nothing; next/navigation mocked per the nav.test.tsx pattern).
Verified: npm test **710/710** (66 files, +17); `npx tsc --noEmit` clean; eslint on changed files **0 errors** (2 pre-existing `<img>` warnings in layout.tsx, untouched lines); `npm run build` green; `npm run build:static` green after `rm -rf .next` (out/ produced, api stash restored). Coverage: src/lib/analytics.ts **100%/100%**, AnalyticsTracker.tsx **100%/100%** — the only test:coverage threshold errors remain the pre-existing components/** + app/api/** gaps (CI gate is plain npm test).
Next: A4 — instrument the taxonomy (quiz/flashcard/diagnostic/exam/AI-marking/CTA/search/auth/PWA call sites).
Notes: NO UX-review screenshot pass — AnalyticsTracker renders nothing (no user-visible surface). Gotcha: `next build` then `build:static` against the SAME `.next` fails type-check on stale `.next/dev/types/validator.ts` referencing the stashed api routes — wipe `.next` between the two (pre-existing interplay, not A3).

---

## 2026-08-17 — Phase A A2: analytics routes + lambda/analytics + 4th zip + serve-static
Git HEAD: `9a8352d` (develop, tree dirty: A2 wiring)
Done: wired the A1 module into both request paths (docs/phase-a-analytics-plan.md A2) — thin delegation only, no handler logic. `src/app/api/analytics/event/route.ts` (POST → handleAnalyticsEvent), `summary/route.ts` (GET → handleAnalyticsSummary), `_health/route.ts` (GET → handleAnalyticsHealth). `lambda/analytics/index.ts` — ROUTES map over lambda/shared/lambda-adapter.ts, mirrors lambda/progress/index.ts exactly (404/405/500 plumbing). `scripts/build-lambdas.sh` — 4th `build_one "analytics"`. `scripts/serve-static.ts` — ANALYTICS_ROUTES map in the delegation lookup. `tests/unit/analytics-routes.test.ts` — default-dummy-deps smoke: event 204/400, summary 401, _health 200 {ok:true}.
Verified: `npm run build:lambda` → FOUR zips (feedback/auth/progress/analytics); npm test **693/693** (64 files, +4); `npx tsc --noEmit` clean; eslint on changed files 0 errors. Smoke: `next dev` — POST event **204**, summary **401**; serve-static (CloudFront topology) — event **204**, `_health` **{"ok":true}**, summary **401**. NOTE: `/api/analytics/_health` 404s under `next dev` — `_health` is an App-Router private-folder segment; the pre-existing `/api/progress/_health` behaves identically, so the route module is exercised via serve-static/the Lambda, not dev routing.
Next: A3 — client library (`src/lib/analytics.ts` trackEvent/trackPageView, sendBeacon, DNT no-op) + AnalyticsTracker mounted in layout.
Notes: `node_modules` was missing `@aws-sdk/*` (tsc failed repo-wide before any edit) — fixed with `npm install` (0 vulnerabilities; no manifest change). Lambda IAM/env wiring is A6 (terraform); analytics Lambda not run against AWS locally.

---

## 2026-08-16 — Phase A A1: shared analytics module (src/lib/analytics/) + unit tests
Git HEAD: `ffa0907` (develop, tree dirty: A1 module + tests)
Done: A1 per docs/phase-a-analytics-plan.md — the server-side analytics module, mirroring the progress stack shape. `src/lib/analytics/types.ts` (17-name §5.3 taxonomy enum; per-name zod props schemas — bounded strings ≤120, sane-capped counts, auth_otp_requested carries emailDomain only and rejects '@'; envelope {name, props, url, referrer, sessionId, clientTs} with the same now+24h clientTs guard as progress; raw/aggregate item types; summary shape; shared PURE `buildSummary` + key helpers so dummy and DynamoDB fold identically). `dummy.ts` — InMemoryAnalyticsStorage EXTENDS the progress dummy (one shared in-memory universe serves auth+progress+analytics; `src/lib/progress/deps.ts` now constructs the shared universe as the analytics class — one-line change), raw append + 4-kind aggregate increments mirroring the ADD upsert, fixed-window ingest budget with injectable clock. `dynamodb-storage.ts` — recordEvent = 1 Put (k="ev", date#ts#uuid SK, ua ≤80, TTL now+90d) + 4 Update ADD-upserts (k="agg", date#kind#key, event/page/referrer/host, TTL now+400d); incrementAnalyticsEventCount = auth-style fixed-window bucket `analytics:<ip>:<epoch>` on octav-rate-limits; getSummary = ONE Query k="agg" s BETWEEN `<oldest>#` and `<today>#~` looping LastEvaluatedKey. `http-handler.ts` — POST event (4KB body guard, generic-400 on invalid, 429 after 120/10min per last-XFF-IP, server-side normalization url→path-only / referrer→host-only-or-direct / host from request / ua truncated, 204); GET summary (days 7|30|90 default 30, resolveSession 401, ANALYTICS_ADMIN_EMAILS case-insensitive allowlist 403, sliding cookie refresh); GET _health (Limit-1 probe). `deps.ts` — ANALYTICS_STORAGE dummy|dynamodb, shared-universe dummy default, fail-closed in Lambda without AUTH_ALLOW_DUMMY=1, dynamodb wiring via DynamoSessionStorage + ANALYTICS_TABLE/AUTH_RATE_LIMITS_TABLE.
Verified: npm test **689/689** (63 files; +55 analytics: types edges, dummy aggregates+window rollover, adapter command shapes incl. BETWEEN/paging, dummy↔simulated-DDB parity for summaries AND budget sequences, handler 400/429/204/401/403/200 + normalization, deps guards); npx tsc clean; eslint on all changed files **0 errors 0 warnings** (full lint 0 errors / 18 pre-existing warnings); vitest --coverage: src/lib/analytics **100% lines / 93.45% branches** (gate 90/85 — the coverage command's only errors are the pre-existing components/** and app/api/** gaps, e2e-covered by design; CI runs plain npm test).
Next: A2 — Next routes + lambda/analytics + 4th zip + serve-static delegation (fresh prompt).
Notes: no Next routes / lambda entry / client / terraform (A2/A3/A6). zod v4 discriminatedUnion can't express a 17-member dynamic tuple, so props validation is an envelope schema + superRefine (same outcome). The shared-universe construction moved to the analytics subclass — progress deps' type unchanged.

---

## 2026-08-16 — Phase A analytics: direction locked (custom Lambda + DynamoDB), docs reconciled (A0)
Git HEAD: `2a7573e` (develop, tree dirty: A0 docs only)
Done: Phase A analytics re-decided 2026-08-16 as a CUSTOM Lambda + DynamoDB build (docs/phase-a-analytics-plan.md, phases A0–A8). A0 docs reconciliation: architecture-evolution-plan.md §5.2 rewritten (Umami is Next.js + Prisma and requires PostgreSQL/MySQL — real Umami = App Runner/ECS + RDS ~$25–45/mo; custom collect API + event table = ~$0–1/mo on the existing Lambda Function URL pattern, reusing the progress stack shape), §5.6 diagram + Umami-Cloud alternative replaced with the custom stack (event POST → `/api/analytics/*` behavior → Lambda → octav-analytics-events raw + daily aggregates; summary GET admin-allowlisted; /admin/analytics static page), §5.4 privacy rows updated (cookieless per-tab sessionStorage id + DNT honored; raw events TTL 90d / daily aggregates TTL 400d), §5.5 attribution corrected to anonymous-only (supersedes the Umami identify flow), §7 Phase A table re-scoped to plan phases A0–A8 (nothing checked), §6 table/module-tree/CI-secrets rows, §8 R9 and §9 Q2 updated. future-tech-stack-evolution.md §4 Step 3 row → custom design. Locked decisions: custom build; full §5.3 taxonomy; anonymous-only attribution; in-app /admin/analytics dashboard.
Verified: docs-only — no gates run (no code/terraform/tests touched); re-grepped both docs for stray Umami framing.
Next: A1 shared analytics module (`src/lib/analytics/`) via a fresh prompt.
Notes: review follow-up (same changeset, Kimi session) closed the 3 residuals DeepSeek flagged/left: future-tech-stack-evolution.md §2.2 (Plausible recommendation → custom build), §9 Q6 (pre-login custom-event gating → resolved: anonymous-only attribution removes the COPPA concern), §5.4 COPPA row (aligned to anonymous-only). §5.5 was corrected by DeepSeek beyond the enumerated prompt scope (Umami identify flow → anonymous-only) — verified correct per locked decision 3.

---

## 2026-08-16 — deploy-dev fix: reserved Lambda concurrency impossible with account quota 10
Git HEAD: `26c4e70` (develop, tree clean before this entry)
Done: deploy-dev failed on the first develop push carrying Phase B/C — `PutFunctionConcurrency` 400 "decreases account's UnreservedConcurrentExecution below its minimum value of [10]" on BOTH `iblearn-auth` and `iblearn-progress`. Root cause: the account's ap-east-1 concurrent-executions quota (Service Quotas L-B99A9384) is **10 total** (reduced new-account quota), and AWS requires ≥10 to stay unreserved — so ANY `reserved_concurrent_executions` is impossible right now (verified: quota value 10.0, adjustable; all 4 functions have no reservation — auth's `= 10` from Phase B round-1 H3 had never actually applied). Fix: `reserved_concurrent_executions` is now a module variable (default null = unmanaged) in `terraform/modules/auth_api` + `terraform/modules/progress_api`, with the quota rationale in the variable description; re-enable (e.g. 10) only after a Service Quotas increase. AGENTS.md terraform bullet updated to match.
Verified: `terraform fmt -check -recursive` clean, `terraform validate` clean (envs/prod, -backend=false init). No unit test pins the attribute (grep). vitest/e2e NOT run — terraform-only change; CI build-and-test covers the full gates on push.
Next: push → deploy-dev should pass the apply (the partially-created progress Lambda + octav-rate-limits table from the failed run are fine — next apply continues). **Optional: request quota increase L-B99A9384 10 → 100+ (user decision — outward-facing AWS request) then set the module variables.** Standing unchanged: SES production access (pre-launch blocker); leaderboard (Phase D); native invoked_via_function_url migration.
Notes: the reserved-concurrency brute-force/cost cap (Phase B H3) is therefore NOT active in AWS — the durable DynamoDB fixed-window rate limiter is the real throttle meanwhile. Also this session earlier: docs-sync commit `26c4e70` (PROGRESS.md merge-corruption repair + architecture/tech-stack staleness updates) — see that commit message.

---

## 2026-08-16 — Phase C PR CI fix: offline e2e race on slow runners
Git HEAD: `2621f34` (feature/progress-sync, tree clean)
Done: PR e2e failed in CI only — "offline quiz attempt flushes when back online" (`hasLocalTopicAttempt` false on all 3 retries; 204 passed). Root cause: the quiz's SSR answer buttons appear BEFORE the client /me round-trip resolves on slow runners, so `setOffline(true)` killed the in-flight /me → auth fell back to logged-out (review H4) → the attempt landed in the anonymous `iblearn_progress` blob instead of `octav_progress:<uid>:<pid>`. Reproduced locally with a 1.5s `page.route` delay on /api/auth/me (fails without the fix, passes with). Fix: wait for the signed-in "Me" header button (renders only once the session resolved) before going offline — tests/e2e/progress-sync.spec.ts, no app-code change (me-failure→logged-out is by design).
Verified: progress e2e 5/5 (Desktop Chrome); race reproduced + fixed under the route delay; full local CI-mode run (CI=1, 1 worker, full Desktop Chrome suite) 205 passed / 8 skipped.
Next: PR feature/progress-sync → develop (CI re-runs on 2621f34). Standing: SES production access (ap-southeast-1) pre-launch blocker; leaderboard (Phase D); native invoked_via_function_url migration (state surgery).
Notes: pre-existing latent issue surfaced in CI logs (not a gate): mixed-review hydration mismatch — `Math.random()` question pick in `src/lib/mixed-review.ts:56` diverges between SSR and client (server questions flash-swap on hydration). Warning-only, tests pass; fix separately.

## 2026-08-16 — Phase C round 3: partial-migration recovery + schema hardening (3 must-fix + 5 should-fix)
Git HEAD: `6f58871` (feature/progress-sync, tree dirty: Phase C uncommitted)
Done: **Must-fix** — (1) partial multi-chunk migration is now recoverable: chose option (b) — `migrateAnonymousData` is NO LONGER gated on `!profileHasProgress` (that gate made a chunk-1-applied/chunk-2-failed upload permanently orphan the remaining events in the uncleared blob). Rationale: the device claim + id-persistence are the real gates, and the retry re-uploads everything under the SAME ids so applied chunks replay as no-ops; the `migrationCompletedAt` marker still lands on the last chunk and blob-clear/claim ordering is preserved. Side benefit: a second DEVICE's legacy blob now also imports (the old gate skipped it whenever the profile already had progress). `profileHasProgress` deleted. (2) `accountUpdateSchema.profileId` now requires `/^[A-Za-z0-9_-]+$/` (round-1 L7 completed — a stored bad id made that profile permanently unsyncable). (3) `clientMeta.lastStudyDate` gets the same now+24h guard as event dates (a far-future value max-merges IRREVERSIBLY); batch-atomic 400, nothing written. **Should-fix** — (4) purge comment corrected (queue-only flashcard/ladder events ARE lost; attempts/exams re-derive). (5) AGENTS.md "clamped"→"rejected". (6) known issue recorded below. (7) `removeFirstMatching` now takes the FLUSH-CAPTURED identity — a logout→login-as-different-user inside one chunk's round-trip no longer removes the wrong identity's entries. (8) real find: the AUTH adapter's `listProgressByUser` (export/delete-account in the live auth Lambda) was still a single unpaginated Query — now loops LastEvaluatedKey like the progress adapter; progress-iam.test.ts also pins the sessions Get/Update/Delete statement.
Verified: npm test **634/634** (57 files; every round-3 fix has a named test verified to FAIL with the fix reverted: "PARTIALLY-APPLIED", "unsyncable ids", "far-future lastStudyDate", "FLUSH-CAPTURED", "LastEvaluatedKey"), npx tsc clean, lint **0 errors / 18 warnings**, build:lambda 3 zips, validate:content ✅, terraform fmt -check + validate clean (no plan changes — no .tf touched except tests), progress e2e **5/5** + auth e2e **9/9** (Desktop Chrome).
Next: PR feature/progress-sync → develop (CI deploys progress Lambda + behavior + smoke). Standing: SES production access (ap-southeast-1) pre-launch blocker; leaderboard (Phase D); native invoked_via_function_url migration (state surgery).
Notes: **Known issue (round 3)**: a device clock >24h fast poisons the locally-stored dates of newly recorded events → every future re-upload of those events 400s → the chunk is silently dropped on every login (permanently unsyncable events, invisible; the local device itself is unaffected). No code fix this round. **Item-2 compatibility**: no prod migration expected — a profileId created under the old schema was never syncable anyway, and such a user's account edits now 400 until they recreate profiles (self-DoS class, none expected in practice).

## 2026-08-16 — Phase C round 2: verification fixes (11 items, each with a failing-without-it test)
Git HEAD: `6f58871` (feature/progress-sync, tree dirty: Phase C uncommitted)
Done: round-2 verification pass — 6 must-fix + 5 should-fix, each with a test that fails without it. (1) sync-manager flush CHUNKED ≤100/batch; 400 terminal per chunk (drop, never loop — also found+fixed an offset-never-advanced infinite loop in the 400 branch); transient mid-sequence stops with the remaining chunks queued. (2) purge gated on authLoaded; the reload e2e exposed a deeper race — a superseded me() settled `loaded` with user still null (StrictMode double-mount) → AuthContext settles `loaded` only from the current generation and clearLocalSession settles it itself. (3) merge re-uploads id-bearing local-only attempts/exams (self-healing is now real). (4) assignMissingAttemptIds is PURE; migration persists ids to the ANON blob (retry reuses the same ids) via saveAnonymousData — the namespaced store is never overwritten with anon content. (5) at-most-once per device: anon blob cleared + `octav_anon_claimed`; a second account imports nothing (e2e). (6) listProgressByUser loops LastEvaluatedKey (GET/export/delete complete; parity sim now pages every 2 items). (7) progress IAM users statement → GetItem only (static IAM test). (8) 5 lint warnings fixed (23→18). (9) `_health` Limit-1 + growth known-issue rewritten. (10) server hardening: clock skew ≤ now+24h, id charset `[A-Za-z0-9_-]`, totalStars ≤ 1e6. (11) no flash-of-zero: local data renders immediately, else the loaded flag holds until the merge settles.
Verified: npm test **627/627** (57 files), npx tsc clean, lint **0 errors / 18 warnings**, npm run build:lambda (3 zips), terraform fmt -check + validate clean + plan **11 add / 7 change / 2 destroy** (plan only, no apply), validate:content ✅, progress e2e **5/5** (Desktop Chrome), auth e2e **17 passed / 10 skipped**.
Next: PR feature/progress-sync → develop (CI deploys progress Lambda + behavior + smoke). Standing: SES production access (ap-southeast-1) pre-launch blocker; leaderboard (Phase D); native invoked_via_function_url migration (state surgery).
Notes: decisions — offline reload (me() fails) still counts as logged-out per review H4: the queue purge loses queue-only flashcard/ladder events (attempts/exams self-heal via merge re-upload); accepted. Per-path trace (a)–(k) from the round-1 entry holds with two upgrades: (d) multi-tab → re-upload of id-bearing local-only events; (b) flush → chunked. The round-1 "Next" known-issues list was corrected in place (pagination removed — fixed; growth reworded; clobber reworded).

## 2026-08-15 — Phase C: progress sync (C1–C6 all done, offline-first)
Git HEAD: `6f58871` (feature/progress-sync, tree dirty: Phase C uncommitted)
Done: Progress sync per architecture-evolution-plan.md Phase C (rows checked off in the plan doc). **C1** terraform/modules/progress_api (modeled on auth_api: index/* IAM on octav-progress + users Get/Query + sessions Get/Update/Delete grants, triggers_replace provisioner, reserved_concurrency 10, 14-day logs), `/api/progress/*` CloudFront behavior in both site modules (before `/api/*`), env wiring (PROGRESS_STORAGE=dynamodb + 3 AUTH_*_TABLE names, NO new secret), ci.yml TF_VAR_progress_env + `_health` smoke (200-only probe) in both deploys; build-lambdas builds three zips; serve-static delegates /api/progress*. **C2** src/lib/progress/{types,dummy,dynamodb-storage,http-handler,deps} + routes + lambda/progress: GET /api/progress (per-profile snapshots, 50-attempt read cap), POST /api/progress/sync (zod budgets: ≤100 events, ≤200 questionResults, single-profile batches, profileId validated against the session user's childProfiles = IDOR-guarded, batch validated before any write), GET /api/progress/_health (unauthenticated Limit-1 Query probe). Session identity via the FACTORED shared src/lib/auth/session.ts resolveSession (auth handler refactored onto it — 515 auth tests stay green); session storage for the progress Lambda is the new DynamoSessionStorage (users+sessions only — no otp/rate-limits table names). **C3** src/lib/sync-manager.ts (LS queue `octav_sync_queue`, identity-stamped events, 30s debounce, online/visibility flush, 30/60/300s backoff, silent failures, 401 purge); SW already bypasses /api (existing pwa-sw test). **C4** src/lib/progress-merge.ts + ProgressContext integration: login → GET+merge → save → flush. **C5** first-login bulk migration with the server-side `migrationCompletedAt` META marker (exactly-once) + markMigrationComplete sync flag; anonymous `iblearn_progress` unchanged. **C6** smoke probe exercises the real IAM failure class.
Verified: npm test **612/612** (56 files; 97 progress-related tests incl. IDOR, idempotent replay, dummy↔DynamoDB parity harness, marker once-only, merge rules, sync-manager queue, namespace routing, adapter routing), npx tsc clean, lint **0 errors / 23 warnings** (pre-existing kinds + new setState-in-effect instances in the client effects), npm run build green (519 pages), build:lambda three zips, terraform fmt/validate clean + plan **11 add / 7 change / 2 destroy** (plan only, no apply), progress e2e spec **3/3** (Desktop Chrome; offline→online flush, first-login migration no-dup, cross-device merge). Full e2e not run beyond the progress spec (task directive).
Next: PR feature/progress-sync → develop (CI deploys progress Lambda + behavior + smoke). Standing: SES production access (ap-southeast-1) pre-launch blocker; leaderboard (Phase D); native invoked_via_function_url migration (state surgery). Known issues (round-2 corrected): octav-progress grows one item per attempt (unbounded write-side storage; the READ side stays capped at 50 per topic — trimming/compaction deferred); multi-tab queue writes can clobber (attempts/exams re-derive on login-merge — self-healing is now REAL via id-bearing re-upload; queue-only flashcard/ladder events can still be lost — accepted); client lastStudyDate stays date-only (schema accepts both).
Notes: **Design decisions**: per-profile namespacing (SKs carry profileId — two siblings, one account, two devices; local key `octav_progress:<userId>:<profileId>`; logged-out uses `iblearn_progress` unchanged). **Conflict rule**: attempts/exams union by attemptId (server per-attempt items with attribute_not_exists — atomic idempotent); ladder per-level max (conditional); flashcards LWW by lastReviewed (monotonic condition); META per-field max via ONE conditional update PER FIELD (a whole-record SET regressed unimproved fields — fixed during review of the parity harness). Logout: local profile caches stay on device, active store reverts to anonymous, queue purged (no cross-account leak — tested). **Per-path trace**: (a) online logged-in: LS sync write → hook enqueues (identity-stamped) → debounce/online flush → conditional writes → acked entries removed; (b) offline: LS primary, queue grows, SW never caches /api, flush on the online event (e2e-proven); (c) flaky: per-attempt idempotency + whole-batch validation + backoff retries; (d) multi-tab: same LS queue — last-writer clobber is self-healed by merge-on-login re-deriving local-only events; (e) multi-device: union/ladder-max/flashcard-LWW merge on each login (e2e-proven); (f) logged-out: byte-for-byte today (no API calls, anonymous store); (g) expired session mid-sync: sync 401 → purge queue, AuthContext already clears the user (its 401 hook) → logged-out UX; (h) first login: anonymous blob → ids assigned → bulk sync + marker (e2e-proven, no duplicates); (i) delete-account: auth handler's deleteProgressByUser erases all per-attempt items (tested: seed via storage → delete → empty); export includes raw progress items (tested); (j) two profiles concurrently: independent SK namespaces + per-profile META; (k) different account on same device: namespaced keys make cross-account reads impossible + queue purge on identity change (tested).

## 2026-08-15 — Phase B review-fix pass: 2 Critical + 4 High + 7 Medium all fixed (+ round-2/3/4 follow-ups)
Git HEAD: `e4a1c2b` (feature/accounts-auth, tree clean — round-1–4 fixes committed here; base `b17b3a7`)
Done: code-review fixes across the Phase B auth stack. **Critical**: C1 auth Lambda IAM now grants GSI `index/*` ARNs on all 4 tables (DynamoDB authorizes index queries against `<table-arn>/index/<name>` — prod login was 500ing) + CI smoke POSTs `/api/auth/request-otp` expecting 200/429/502 (429 = durable per-email budget consumed by an earlier probe — still proves the DynamoDB path; strict 200 once SES production access lands); C2 SES-sandbox pre-launch blocker documented (AGENTS.md ⚠ + plan §6.5 ap-southeast-1 correction). **High**: H1 clientIp keys on the LAST X-Forwarded-For entry (CloudFront appends the real IP; first entry is spoofable) + round 2: the Lambda adapter ALWAYS appends `requestContext.sourceIp` to XFF so direct Function-URL hits can't rotate the limiter key; H2 OTP attempt lockout is an atomic `SET attempts = attempts + 1` with `ConditionExpression attempts < :max` (`incrementOtpAttempts` returns new count; conditional failure = lockout) + verify-otp per-email (20) / per-IP (60) budgets; H3 request-otp per-EMAIL limit moved to a durable DynamoDB counter (new `octav-rate-limits` table, PK `bucket`, TTL) + `reserved_concurrent_executions = 10` — **round 2 corrected the round-1 design: fixed-window buckets with the window EPOCH in the key (`otp-request:<email>:<epoch>`), so the counter resets atomically in a single UpdateCommand when the window rolls (round 1's `expiresAt`-gated condition only unblocked on best-effort TTL deletion, ~48h lag → users locked out for days); the dummy now mirrors the same fixed-window semantics with an injectable clock, and a simulated-DDB parity test proves identical allow/deny sequences**; H4 AuthContext refresh() catches (errors = logged-out, `loaded` always settles even when superseded) + generation counter bumped by refresh/login AND clearLocalSession/logout so stale me() results can't override login or logout. **Medium**: M1 dummy wiring fails closed inside AWS Lambda unless `AUTH_ALLOW_DUMMY=1` + OTP codes never logged; M2 sessions keyed by sha256(cookie-token) at rest, export strips session ids; M3 first-account creation serialized by a conditional uniqueness marker (`claimEmailForUserCreation`) with GSI re-query retries (loser → 503 after 5 polls) — **round 2 fixed the marker poisoning: the marker occupies the OTP-table slot with NO codeHash, so getOtp (dummy + DynamoDB) returns null for non-code items → uniform 400, never the Buffer.from(undefined) 500; the dummy stores claims AS OTP-table entries now (deleteOtp clears them) so delete-account → re-signup works identically to DynamoDB**; M4 Lambda adapter: body only for body-able methods, try/catch → JSON 500 — **round 2: Set-Cookie values go out via the HTTP API v2 `cookies` array (exported `toLambdaResult` helper; a ", "-joined headers value would break a future second cookie), serve-static ports the same method body-gating via `scripts/request-body-gating.ts`**; M5 client: 401 on any authenticated call clears user via `setOnUnauthorized`, logout clears local state even on failure, 30s resend cooldown, `maxLength={40}` on name inputs; M6 add-permission provisioner is remove-then-add idempotent — **round 2 fixed the broken trigger: `triggers_replace = <lambda>.last_modified` (NOT `input` — create-time local-exec provisioners never run on in-place updates); plan shows both terraform_data resources "must be replaced" with `+ triggers_replace` forcing replacement, so a Lambda recreated under the same name re-runs the provisioner** (auth + feedback modules); M7 every auth response gets `Cache-Control: no-store` and the sliding session refresh re-issues the cookie (no day-30 hard logout). Lows done: limiter maps evict idle keys, cookie parser handles `, ` joins, export revoke deferred, delete/refresh split, Escape returns focus, dead terraform data sources removed, test-mode per-IP budgets relaxed to 10k, delete-account progress-erasure spy test added.
Verified (final, rounds 1–4): npm test **515/515** (47 files), npx tsc --noEmit clean, npm run lint **0 errors / 18 warnings** (pre-existing kinds), npm run build:lambda OK, terraform fmt -check + validate clean, terraform plan **3 add / 3 change / 2 destroy** (rate-limits table + auth IAM/Lambda updates + the two terraform_data triggers_replace replacements; plan only — no apply). e2e NOT run (review-fix sessions' directive).
Next: commit/push these fixes to feature/accounts-auth → PR to develop → CI deploy (creates rate-limits table + updates auth Lambda/behaviors). Then: SES production access (ap-southeast-1) — still the pre-launch blocker; re-apply if case 178672296800802 stays denied. Then Phase C (progress sync). **Tracked migration (round 4): switch both lambda modules (auth_api + feedback_api) from the add-permission CLI provisioner to the native `invoked_via_function_url` attribute — provider 6.58.0 auto-adds the InvokeFunction+InvokedViaFunctionUrl statement for NONE-auth Function URLs; existing out-of-band statements need state surgery first.** Waived/known (Low, not fixed): session/progress Query pagination (>1MB export truncation), getAuthDeps per-request SDK client construction, www POST cookie split, mobile-account e2e coverage, per-element raster contrast needs an image-capable model pass.
Notes: storage interface grew 3 methods (`incrementOtpAttempts`, `incrementOtpRequestCount`, `claimEmailForUserCreation`) — Phase C progress sync must implement them too if it reuses AuthStorage. `lambda/*/dist/` bundles must be rebuilt before CI apply (`npm run build:lambda`). AGENTS.md updated (two-zip build:lambda, AUTH_ENV single-line warning, /api/auth/* deploy bullet + smoke 200/429/502, SES blocker, provisioner convention — provider 6.x CAN express `invoked_via_function_url` natively, verified against the 6.58.0 schema; CLI provisioner retained). **Round 3:** (1) XFF fix — round 2's always-append broke the CloudFront path (edge egress IP became the limiter key). New topology-aware rule in `lambda/auth/index.ts` `resolveForwardedFor`: no XFF → sourceIp; last entry == sourceIp → keep; sourceIp ∈ published CloudFront ranges (ip-ranges.json, CLOUDFRONT + CLOUDFRONT_ORIGIN_FACING, loaded async at cold start, NODE_ENV=test skips) → trust last entry (viewer IP); sourceIp NOT in ranges → append sourceIp; ranges not installed yet → trust last entry (primary-path safe; direct-hit residual is bounded by the round-4 5-minute retry loop, not permanent). x-amz-cf-id is NEVER consulted (forgeable). Per-topology behavior: (a) browser→CloudFront→Lambda: edge ∈ ranges → key on viewer IP ✓ no false 429s, session.ip = viewer; (b) direct Function URL hit: append sourceIp → spoofs + forged x-amz-cf-id neutralized; (c) Next dev routes: handler unchanged (XFF absent → 'local'); (d) serve-static: XFF = socket address, unchanged. (2) verify-otp null attempt path (missing/marker) now 429s WITHOUT `deleteOtp` — a concurrent wrong guess can no longer destroy an in-flight signup's claim marker. (3) METHODS_WITH_BODY comments corrected: the helper serves serve-static only; adapter keeps an inline mirror (sync note both ways). (4) Stale comments fixed: dynamodb module bucket example → `otp-request:<email>:<epoch>`; both lambda modules + AGENTS.md reworded (provider 6.x verified). Tests added: CloudFront-shaped event (varying edge sourceIps, one viewer → 429 proves viewer-keying), forged x-amz-cf-id adversarial, marker-preservation spy, CIDR matcher (v4/v6 edges, malformed). Verified round 3: npm test **504/504** (47 files), tsc clean, lint 0 errors/18 warnings, build:lambda OK, terraform fmt/validate clean, plan 3 add/3 change/2 destroy (no apply). e2e not run (task directive). **Round 4 (non-blocking follow-ups):** (1) ranges loader now RETRIES — `ensureCloudFrontIpCheckerLoaded` re-fetches every 5 min while the checker is uninstalled (single in-flight guard, injectable clock, never blocks a request); a failed cold-start load is no longer permanent. (2) CIDR parsers tightened: multiple `::`, unexpanded short v6, non-decimal v4 parts (`0x1`/`1e2`/`1..2`/`+1`), and trailing `/extra` are rejected; v4-in-v6 rejected (ip-ranges.json uses pure forms); edge tests added for /0 /32 /128, leading/trailing `::`, uppercase hex, empty groups. (3) `resolveForwardedFor` exported + its branches pinned directly (null-checker trust, last==sourceIp no-append, CF-trust, direct-append, no-chain). (4) native `invoked_via_function_url` migration TRACKED in Next (below). (5) loader skip is precise (`NODE_ENV==='test' && !AWS_LAMBDA_FUNCTION_NAME`) AND deps.ts now refuses `NODE_ENV=test` inside a Lambda without `AUTH_ALLOW_DUMMY=1` (with tests). Verified round 4: npm test **515/515** (47 files; +11 tests), tsc clean, lint 0 errors/18 warnings, build:lambda OK, terraform fmt/validate clean (no apply). e2e not run (task directive).

## 2026-08-15 — Accounts Phase 0 live-check + SES production access status (recovery entry for the unlogged 2026-08-14 session)
Git HEAD: `7e787a9` (develop, tree clean before this entry)
Done: (recovery — the 2026-08-14 session closed without logging) Accounts Phase 0 merged on develop: `terraform/modules/dynamodb` (octav-users/sessions/otp-codes/progress, on-demand, GSI/TTL per architecture-evolution-plan.md §2.3/§3.2) + `terraform/modules/ses` (octavlearning.com domain identity + DKIM, from_address var), composed in envs/prod; DYNAMODB_TABLE_PREFIX (var) + SES_FROM_ADDRESS (secret) wired through ci.yml with defaults (`8f19675`). SES region fix: ap-east-1 has no SES endpoint → ap-southeast-1 provider alias (`7e787a9`). Live AWS state this session: all 4 tables exist ✅; identity VerificationStatus SUCCESS ✅, DKIM SUCCESS (3 CNAMEs added in CloudFlare) ✅, MAIL FROM bounce.octavlearning.com SUCCESS ✅; `yong.ouyang@gmail.com` verified as EMAIL_ADDRESS identity (sandbox send target).
Verified: terraform state list shows module.dynamodb (4 tables) + module.ses (identity+DKIM) ✅ — CI apply landed. **Not verified: nothing new built this session (status-check only).**
Next: **SES production access was DENIED, not pending** — ReviewDetails.Status=DENIED, case 178672296800802 (user: review in SES console → Account dashboard, re-apply with stronger use-case). Sandbox can still send to verified addresses, so B2 (Auth Lambda: request-otp/verify-otp/logout/me per §2.4) is NOT blocked — next code task. Then B4/B5 client work. Standing: branch protection on `main` (user), SSM for DeepSeek key, nav patch, Phase 3 daily-use polish, Phase 4 a11y audit.
Notes: support API unavailable on Basic plan — denial reason only visible in console/email. Plan §6.5 step 3 region fixed to ap-southeast-1 this session. B2 spec: 6-digit OTP, 10-min TTL, max 5 attempts, 3 req/10min/email+IP, HttpOnly Secure SameSite=Lax `octav_session` cookie, opaque session ids, ULID user ids, no JWT.

---

## 2026-08-14 — Accounts/architecture decisions locked (docs reconciled)

Git HEAD: `f802a6a` (branch `develop`, tree dirty: 3 docs modified — awaiting user commit go-ahead)
Done: discussed future tech-stack evolution for account registration/management; locked 4 decisions — (1) UI/server split = Option A: static export + Lambda Function URLs behind `/api/*` (reconciles the contradiction between `future-tech-stack-evolution.md` §2.1 "B or C" and `architecture-evolution-plan.md` Constraint 1 "Option A"); (2) auth = custom email-OTP (§2.1a), Clerk fallback only if social login/passkeys become requirements; (3) account model = parent → child profiles (solo student = parent with one profile); (4) first milestone = accounts + progress sync (architecture-plan Phases B+C). Updated `future-tech-stack-evolution.md` (§2.1, §2.1a, §2.8, §4, §5 decisions 1–3+6) and `architecture-evolution-plan.md` (status → approved, Q1 resolved). Entitlements (§2.9) deferred to subscription design.
Verified: n/a — docs only.
Next: turn architecture-plan Phases 0/B/C into a concrete implementation plan (terraform: DynamoDB tables + SES + auth/progress Lambdas; new secrets via GitHub, CI-only applies). **SES production-access request + DKIM/SPF/DMARC in CloudFlare has multi-day lead — start in Phase 0.** Standing: branch protection on `main` (user); SSM for DeepSeek key (fold into Phase 0 secrets work); §8 launch checks; nav feature via `phase1-nav-restructure.patch` + UX-review pass; Phase 4 math/physics remainder.
Notes: serverful Next.js (Option B) stays a documented later path, triggered only by premium-content gating (question JSON ships in the static bundle) or SSR needs. Option A's earlier Lambda@Edge framing was rejected — API-layer Lambdas, no page-level gating.

---

## 2026-08-14 — future-tech-stack-evolution.md refreshed + entitlements/auth design discussion

Git HEAD: `f802a6a` (branch `develop`, tree dirty: docs/future-tech-stack-evolution.md modified + this entry — awaiting user commit go-ahead)
Done: updated the tech-stack evolution doc for everything since 2026-08-08 — snapshot table (DeepSeek live, nodejs24.x, octavlearning.com PROD + dev.octavlearning.com DEV, 350 vitest, e2e+security as deploy gates, variations engine), §2.5 AI feedback (DeepSeek live; remaining = caching + per-user quotas), §2.6/2.7 (variations engine covers much of "fresh practice" without LLM), NEW §2.9 feature toggles & entitlements (two axes: rollout toggle vs entitlement; DynamoDB Feature/Entitlement model; `/api/me` + EntitlementsContext + LockedFeature UI; server-side enforcement caveat — static export ships all question JSON), migration path + decisions updated (auth decision now includes custom email-OTP, §2.1a; AI-provider decision resolved).
Verified: n/a — docs only.
Next: user reactions to §2.1a (custom auth) and §2.9 (entitlements) → decide before migration Step 1. Phase 4 math/physics remainder queued. Standing unchanged.
Notes: key open design point for subscriptions — premium *content* (question JSON) currently ships in the static bundle; premium *features* (AI marking, sync) are server-gateable today. Decide at subscription design time.

---

## 2026-08-13 — Phase 2: hero + Why Octav Learning + hydration crossfade + metadata (+ returning-user redesign)

Git HEAD: `1724cc5` (branch `feature/ui-ux-daily-fluency`, tree dirty: Phase 2 uncommitted)
Done: home page now splits first-time vs returning. **First-time** (no activity): full hero (eyebrow "KS3 · IGCSE · IB DP", h1 "Master secondary school — from KS3 to IB.", subhead "Everything you need from first lesson to final exam — free, on any device.", CTAs "Start with a free diagnostic" + "5 min · no sign-up" and "Browse subjects") → "Why Octav Learning" (3 steps: Diagnose/Practise/Perform, value-prop bodies, Compass/Repeat/Award icons) → subjects. **Returning** (`loaded && lastStudyDate !== null`): ultra-compact greeting (1-line h1 "Welcome back — N flashcards due / N topics to strengthen.") + smart deep-link (`getNextAction` in new `src/lib/home-next-action.ts`: due flashcards → `/flashcards?filter=due`, else weak → `/mixed-review?mode=weak`, else → `/exams`) → dashboard cards → subjects. "Why Octav Learning" hidden for returning. Fixed the "Continue practising" anchor bug (native `#hash` only scrolls once) — replaced with a real deep-link, and "Browse subjects" uses `scrollIntoView`. Removed logo-as-h1 wordmark + stats line + "Not sure where to start?" card. Heading hierarchy: h1 → h2(Why Octav Learning) → h3(steps) → h2(Your practice, sr-only) → h3(cards) → h2(Subjects) → h3. Metadata: title template `%s · Octav Learning`, KS3/IGCSE/DP description, openGraph + twitter. Hero refactored to props (`isReturning`, `nextAction`).
Verified: lint 0 errors ✅, vitest 37 files 354/354 ✅ (+4 getNextAction tests), build ✅, e2e app+diagnostics Desktop Chrome 22/22 ✅, first-time/returning assertions (iPhone SE + Desktop) 6/6 ✅, metadata confirmed in served HTML ✅. **UX-review subagent pass**: 3 HIGH (hard-cut crossfade → added exit; feature-enumerating subhead → benefit statement; CTA sub-label contrast `text-blue-200`→`text-blue-50`) + 2 MEDIUM + 4 LOW all fixed. Waived: CLS height delta (full vs compact) inherent to approach A; "Math" matches subjects.json; h1 swaps post-hydration for returning users.
Next: Phase 3 — daily-use polish (AnimatePresence exits on dashboard cards, reduced-motion gating, loading skeletons, Lucide subject icons replacing emoji). Phase 4 — a11y audit (keyboard nav, screen reader pass, parents page). Still standing: branch protection on `main`, SSM for DeepSeek key.
Notes: "returning user" = has prior study activity (lastStudyDate), NOT auth — future registration keeps this signal (new account w/ no activity → onboarding). `phase1-nav-restructure.patch` untracked stale artifact — delete. JSON parse errors in early e2e runs were stale `.next` cache.

---

## 2026-08-13 — Variations Phase 4 chem batch: all 12 chem topics now expanded

Git HEAD: `afb336a` (branch `develop`, tree dirty: 9 chem topic JSONs + plan doc + this entry — committed at session end)
Done: Phase 4 item 1 — the remaining 9 chem topics group-expanded on `develop` (user directive: no feature branch), one coder subagent per topic, Phase-3 pattern: `chem-changes-1` (13 groups, 28q), `chem-earth-1` (13/27), `chem-metals-1` (12/27), `chem-mixtures-1` (13+1 ungrouped/29), `chem-organic-1` (13/29), `chem-periodic-1` (13/29 + 2 templates: chem-electron-config + chem-ion-formation), `chem-rates-1` (13/28), `chem-states-1` (13/28), `chem-working-scientifically-1` (14/29). Existing q1–q15 ids/stems untouched everywhere (only `variantOf` added). No new generators forced — only chem-periodic-1 had skills matching the existing six. **Independent verification swarm** (3 fresh agents, read-only) re-derived all 119 new answers: 0 factual errors, 2 minor findings fixed by parent: chem-states-1-q20 "sealed balloon"→"sealed syringe" (Boyle's-law framing), chem-mixtures-1-q17 ungrouped (terminology recall ≠ technique-choice skill; explicit 1-member groups trip the audit — ungrouped singletons don't). Plan doc updated (Phase 4 chem ✅).
Verified: validate:content ✅, audit:content 0/0 ✅, vitest 350/350 ✅, lint 0 errors (16 pre-existing warnings) ✅, quiz/journey e2e 39 passed / 3 skipped ✅.
Next: Phase 4 continues — math + physics remainder (authored groups; generators exist), then bio/english (authored only). Standing: branch protection on `main` (user); SSM for DeepSeek key; §8 launch checks; nav feature via `phase1-nav-restructure.patch` + UX-review pass.
Notes: judgment calls logged per topic in the subagent reports — eyeball-worthy: chem-rates-1 merged tangent-method into rate-calculation group; chem-organic-1 is 7 easy groups (recall-heavy, mirrors chem-acids-1); chem-working-scientifically-1 at 14 groups (genuinely 14 skills). Mid-flight sibling writes caused transient audit warnings during the parallel run — final tree is 0/0; don't trust audit output captured while a swarm is writing.

---

## 2026-08-13 — dev.octavlearning.com LIVE (round 2: alias + routing CNAME)

Git HEAD: `f444d33` (origin/develop after PR #3 merge), tree dirty: AGENTS.md + PROGRESS.md modified (this session's doc updates), untracked as before
Done: resumed from round-1 pause — pulled develop (had to remove a stale `.git/index.lock` from the crashed 23:48 session; no git process was running), cert `e66435b3` confirmed ISSUED. PR #3 (`feature/dev-subdomain-alias`, commit `434cf2a`) merged by user: `module.site` gains `domain_names = ["dev.octavlearning.com"]` + `acm_certificate_arn = aws_acm_certificate.dev.arn`, `https://dev.octavlearning.com` added to `site_origins` (feedback CORS) — terraform/envs/prod/main.tf. CI deploy `f444d33` green; alias attached to `E1BMVEW6YOKNUY` (background poller watched it land). User added routing CNAME `dev` → `d2c1g77zfmjpm3.cloudfront.net` (gray cloud). AGENTS.md deploy bullet updated: DEV = dev.octavlearning.com (cloudfront.net URL still works alongside).
Verified (all ✅): CI run green; apex 200 + title "Octav Learning"; TLS CN=dev.octavlearning.com (Amazon RSA 2048 M04, exp 2027-02-25); deep link /subjects/math 200; sw.js no-cache; old cloudfront.net URL 200; `/api/feedback` `{configured:true}` from the new origin with correct `access-control-allow-origin`.
Next: standing items unchanged — branch protection on `main` (user); SSM for DeepSeek key; §8 launch checks; nav feature returns via `phase1-nav-restructure.patch` on its own branch + UX-review pass. Phase 4 variation batches OR landing ship list when content work resumes.
Notes: PWA installs/progress on the cloudfront.net URL don't migrate to the new origin (same as prod cutover — impact nil). Commit of AGENTS.md + PROGRESS.md pending user go-ahead.

---

## 2026-08-13 — dev.octavlearning.com round 1 done: cert PENDING→(expected ISSUED overnight)

Git HEAD: `c93a7ad` (origin/develop; **local develop is behind — pull on resume**), tree clean apart from untracked `.agents/`, `skills-lock.json`, `phase1-nav-restructure.patch`
Done: dev-subdomain plan agreed (dedicated ACM cert, NOT a SAN on the prod cert — a SAN change replaces the prod cert and pulls PROD into the change cone). PR #2 (`feature/dev-subdomain`, commit `376dfc9`) merged: `aws_acm_certificate.dev` (us-east-1, DNS validation) + `acm_dev_validation_records` output in `terraform/envs/prod/main.tf`; CI deploy applied it, cert created `e66435b3-c2bc-4ea3-bdd6-84c96cb95f41`. User added the CloudFlare validation CNAME — first attempt didn't resolve (name/content mangled, likely the missing `jkddzztszm` middle label in the target); second attempt verified correct via dig on authoritative NS: `_a2a7a3c43a1f62756612b3cd3f621727.dev` → `_a85e9594741f7698f12210270743678b.jkddzztszm.acm-validations.aws.` (gray cloud). Cert was PENDING_VALIDATION at pause time, DNS correct — ACM re-check cadence, expected ISSUED within the hour.
Verified: terraform fmt/validate ✅ (local, no apply); PR #2 CI green (user confirmed); DNS resolution of the validation record ✅.
Next (resume here): (1) `git pull` on develop; (2) check cert ISSUED (`aws acm list-certificates --region us-east-1`); (3) implement PR 2: `module.site` gains `domain_names = ["dev.octavlearning.com"]` + `acm_certificate_arn = aws_acm_certificate.dev.arn`, add `https://dev.octavlearning.com` to `site_origins` (feedback CORS) — branch `feature/dev-subdomain-alias`, push, PR link for user (gh CLI NOT installed); (4) after PR 2 deploys: user adds routing CNAME `dev` → `d2c1g77zfmjpm3.cloudfront.net` (gray cloud); (5) verify per plan (200 + title, TLS CN, deep link, /api/feedback configured from new origin, sw.js no-cache, cloudfront.net URL still works); (6) update AGENTS.md deploy bullet (DEV = dev.octavlearning.com). Standing: user D4 review of chem diffs is moot (Phase 3 committed `35a3207`); branch protection on `main` (user); SSM for DeepSeek key; §8 launch checks; nav feature returns via `phase1-nav-restructure.patch` on its own branch + UX-review pass.
Notes: 10-min cert watcher cron was running during the session — DELETED at pause (no auto PR-2 overnight); re-check manually on resume. CloudFlare gotcha for future records: the ACM validation target has THREE labels before `.acm-validations.aws.` — dropping the middle one silently breaks validation.

---

## 2026-08-12 — Phase 1 navigation restructure + UX-review pass complete

Git HEAD: `35a3207` (branch `feature/ui-ux-daily-fluency`, tree dirty: Phase 1 changes uncommitted)
Done: nav restructured 3→4 destinations (Learn/Review/Exams/Progress; Exams icon `BookCheck`). ThemeToggle removed from mobile bottom nav (`Nav.tsx`) → floating button at `fixed top-4 right-4 z-40`, solid `bg-white dark:bg-gray-900 rounded-xl`, `ThemeToggle size="lg"` (44px target; new size prop, desktop header keeps `md`/36px). "Not sure where to start?" gated on `userProgress.lastStudyDate === null` (true first-timer — covers flashcard/exam/ladder-only users, not just quiz attempts). Added "All caught up!" green card (`Test yourself under timed conditions` CTA) for returning users with zero weak topics. Exams page Diagnostics banner (`<h2>` "Diagnose before you practise." + benefit-named CTA) → Diagnostics now reachable from home/progress/exams. Copy fixes: "Practise all weak areas" (British verb), benefit-named CTAs ("Start with a free diagnostic").
Verified: lint 0 errors ✅, vitest 36/36 files 350/350 ✅, build ✅, e2e Desktop Chrome 28/28 (app+exams+diagnostics+theme+mobile-nav) ✅, e2e theme+mobile-nav iPhone SE/iPad Pro 9 passed ✅. **UX-review subagent pass** (fresh context, findings): 1 HIGH (toggle 36px < 44px floor → fixed via size prop), 3 MEDIUM (first-timer gate misclassified flashcard-only users → fixed via lastStudyDate; exams heading `<p>`→`<h2>`; benefit-named CTAs), 2 LOW (solid bg + rounded-xl toggle). **Theme-toggle overlap measured programmatically**: toggle bbox x=258–304 vs logo right=199 (59px gap), breadcrumbs/headings left-aligned → no visual collision at 320px viewport; only full-width empty block h1s geometrically overlap. `tests/e2e/diagnostics.spec.ts` copy refs updated to match British spelling + new CTA.
Next: Phase 2 — hero + landing experience (hero, Why Octav pillars, hydration crossfade approach A, metadata fix). Phase 3 — daily-use polish (AnimatePresence exits, reduced-motion, skeletons, sticky continue bar, Lucide subject icons). Phase 4 — a11y audit.
Notes: waived (conscious): inline CTA links (~20px hit area) are a pre-existing pattern, not introduced here — revisit in Phase 3 when cards get AnimatePresence. Pre-existing debt carried to Phase 2: home `<h1>` still wraps the logo image (anti-pattern table). ThemeToggle now takes a `size` prop — the mobile wrapper is the only `fixed` element, keep it that way.

---

## 2026-08-12 — DeepSeek nav reverted; develop tree = Phase 3 only, all gates green

Git HEAD: `2a87ff7` (branch `develop`, tree dirty: Phase 3 + test-hardening changes only)
Done: user had DeepSeek export its nav work to `phase1-nav-restructure.patch` (kept, untracked — includes my ?filter=due + heading fixes since it snapshotted after them). Switched `feature/ui-ux-daily-fluency` back to `develop` (feature branch left behind, no unique commits). Reverted DeepSeek's 6 files (`exams/page.tsx`, `layout.tsx`, `page.tsx`, `Nav.tsx`, `nav-items.ts`, `nav.test.tsx`) to develop state and removed its PROGRESS.md entry (it had been pasted ABOVE the `# IBLearn Progress Log` title). Audited the remaining diff — confirmed 100% ours: Phase 3 (3 chem JSONs, generators index/utils + 6 new chem-*.ts, generators.test.ts, variations-plan doc), my e2e hardening (app.spec.ts, quiz-difficulty.spec.ts main-scoping), PROGRESS.md. Untracked non-ours left alone: `.agents/`, `skills-lock.json`, the patch.
Verified: validate:content ✅, audit:content 0/0 ✅, validate:illustrations + layout ✅, vitest 350/350 ✅, lint 0 errors (16 pre-existing warnings) ✅, build ✅, full e2e **576 passed / 0 failed** / 21 skipped (prod-gated PWA) ✅.
Next: user D4-reviews the three chem topic diffs → commit Phase 3 on develop. Nav feature returns later via the patch (needs its own branch + the UX-review pass, watch the floating theme-toggle overlap). Then Phase 4 batches OR rest of landing ship list. Still standing: branch protection on `main` (user), SSM for DeepSeek key, §8 launch checks.
Notes: DeepSeek's reverted nav test changes meant nav.test.tsx is back to expecting the in-nav ThemeToggle — 350/350 confirms the original pairing is consistent.

---

## 2026-08-12 — Mixed-tree verification (Phase 3 + DeepSeek nav) + 4 test fixes

Git HEAD: `2a87ff7` (branch `feature/ui-ux-daily-fluency` [created by user's parallel DeepSeek session, based at develop tip], tree dirty: Phase 3 + nav-restructure changes uncommitted together)
Done: user merged two sessions' work into one tree; ran the full gate suite over the mix. DeepSeek's nav restructure = 4-slot nav (Learn/Review/**Exams**/Progress, `nav-items.ts`), theme toggle out of mobile bottom nav → floating `md:hidden` pill top-right in `layout.tsx`, home cards gated on `loaded` (first-timer vs all-caught-up split — handles the hydration flicker correctly), Exams↔Diagnostics cross-links, nav tests updated. Fixed 4 issues found by e2e: (1) DeepSeek dropped `?filter=due` from home due-deck links — **real regression** (link says "2 due" but opened the full deck), restored `page.tsx:80`; (2) DeepSeek reworded the due-card heading, breaking the e2e text contract — reverted to "N flashcards due for review" (`page.tsx:74`); (3) `quiz-difficulty.spec.ts` `getByText('1/3')` tripped strict mode on iPhone SE — **pre-existing on clean develop** (bisected via stash), root cause: React streaming Suspense leaves a hidden page copy in `<div hidden id="S:0">` under `<body>` — scoped both counter assertions to `main`; (4) `app.spec.ts:153` same flake class (client-side nav overlap sees study+quiz h2s) — scoped quiz-heading assertion to `main`.
Verified: validate:content ✅, audit:content 0/0 ✅, validate:illustrations + layout ✅, vitest 350/350 ✅, lint 0 errors ✅, build ✅, full e2e run 1: 572 passed/4 failed (all 4 diagnosed above); targeted reruns of all 4: green; full e2e run 2 after fixes: 575 passed + 1 flake (app.spec:153, passes on rerun, then hardened); full e2e run 3 (final): **576 passed, 0 failed** ✅.
Next: user D4-reviews the three chem topic diffs + DeepSeek's nav change → decide commit split (Phase 3 vs nav feature) on `feature/ui-ux-daily-fluency`. Then Phase 4 batches OR rest of landing ship list. Still standing: branch protection on `main` (user), SSM for DeepSeek key, §8 launch checks. Watch item: floating mobile theme toggle may overlap page content — check in the UX-review pass when the branch's surfaces get screenshotted.
Notes: e2e strict-mode lesson — any `getByText`/`getByRole` on a client-navigated page should be scoped to `main` (hidden `S:0` Suspense duplicates are a Next 16 / React streaming behavior). Turbopack refuses a `node_modules` symlink pointing outside the project root (worktree testing needs a real install). `.agents/` + `skills-lock.json` untracked (session tooling).

---

## 2026-08-12 — Variations Phase 3: 6 chem generators + 3 chem topics group-expanded

Git HEAD: `2a87ff7` (branch `develop`, tree dirty: Phase 3 changes uncommitted — awaiting user D4 content review)
Done: Phase 3 items 1+2 (partial). **Six table-driven chem generators** in `src/content/generators/` (draw/build split, registered; subagent-built, parent hand-verified one instance each): `chem-electron-config` (Z=1–20, both directions, medium), `chem-ion-formation` (charge + ion-config modes, medium), `chem-isotope-ram` (weighted mean, hard), `chem-half-life` (remaining + elapsed modes, hard), `chem-ph-ratio` (10^ΔpH acidic + alkaline, hard), `chem-compound-naming` (ionic criss-cross + covalent prefixes, medium). New shared helpers in `utils.ts`: `uniqueDistractors` (string analogue; throws if table can't supply 3 unique — loud > duplicates), `aufbauShells`, unicode super/subscript helpers. **Group expansion** (one subagent per topic, existing question ids untouched): `chem-atomic-1` 15→24 q, 11 groups, 4 templates; `chem-bonding-1` 15→29 q, 13 groups, 1 template; `chem-acids-1` 15→27 q, 13 groups, 1 template. Templates join groups of matching difficulty (validator-enforced). Electron-config strings normalized to no-space `2,8,1` house form in chem-atomic-1. `docs/question-variations-plan.md` updated (item 1 ✅; remaining 9 chem topics → Phase 4 queue).
Verified: validate:content ✅, audit:content 0/0 ✅, vitest 350/350 (61 generator tests incl. KaTeX strict sweep + 200-seed param-space sweeps) ✅, lint 0 errors ✅, build ✅, e2e quiz/journey specs 13 passed ✅, template materialization script (correct answers + reseed redraws) ✅, prod-build smoke — 3 chem quiz pages + subject page 200 ✅.
Next: user D4-reviews the three topic diffs → commit. Then Phase 4 batches (remaining 9 chem topics group expansion, then math/physics remainder) OR landing ship list (nav fix → hero/pillars/metadata; decide hydration-flicker first). Still standing: branch protection on `main` (user), SSM for DeepSeek key, §8 launch checks on prod domain. Backlog: group-mastery UI surface.
Notes: `.agents/` + `skills-lock.json` untracked (session tooling artifacts — not ours to commit). Deviation accepted: generator ion-config stems say "the ion it forms" (no −ide anion-name field in the params schema). The audit's ≥3-easy/≥3-hard per-group minimums drove group counts to 11–13/topic (above the ~10 hint) — fine.

---

## 2026-08-12 — UX_GUIDELINES.md created + standing UX-review pass mandated

Git HEAD: `2e3abf1` (branch `develop`, tree dirty: AGENTS.md + PROGRESS.md modified, `docs/UX_GUIDELINES.md` untracked [this session]; user's untracked GLM docs + `.gitignore` change still pending commit)
Done: created `docs/UX_GUIDELINES.md` per the agreed shape from the landing review session — design tokens (`.card`, subject `accentColor` hexes from `subjects.json`, semantic colour coding, container widths, hero scale), mobile/desktop chrome asymmetry (no mobile header; bottom nav; nav slots are for destinations not settings — theme-toggle slot flagged as known violation), a11y checklist (single text h1, AA both themes, 44px targets, reduced-motion debt, ProgressContext hydration constraint), copy voice (British spelling, student-first, ~20-word subheads, benefit-named CTAs, say-it-once rule), anti-patterns, and the UX-review pass procedure (Playwright screenshots mobile+desktop × light+dark → fresh-context review subagent → fix-or-waive). Added the matching AGENTS.md Conventions bullet mandating the pass for `src/app/**`/`src/components/**` changes. All facts verified against the code (globals.css, layout.tsx, Nav.tsx, nav-items.ts, subjects.json).
Verified: n/a — docs only, no code changes.
Next: (1) implement the landing ship list: nav fix (simplified 4-slot mobile form) → hero + pillars + h1/h2 + metadata; decide the hydration-flicker approach up front — its UX-review pass is the first real exercise of the new rule; (2) commit the two GLM UX docs + user's `.gitignore` change + this session's files (ask user first). Still standing from cutover: branch protection on `main`, SSM for DeepSeek key, §8 launch checks on prod domain (iOS install, Lighthouse). Backlog: variations Phase 3/4, group-mastery UI.
Notes: `docs/architecture-evolution-plan.md` also untracked (user's, predates this session). The guidelines deliberately encode only settled facts — landing ship-list items land in the doc as they're implemented, not before.

---

## 2026-08-12 — Landing UX review assessed: verdict + next steps agreed

Git HEAD: `2e3abf1` (branch `develop`, tree dirty: `docs/landing-page-copy-proposal.md` + `docs/landing-page-ux-review.md` untracked [user's GLM-5.2 artifacts], `.gitignore` modified [user's]; PROGRESS entry committing later)
Done: reviewed GLM-5.2's `docs/landing-page-ux-review.md` + `docs/landing-page-copy-proposal.md` claim-by-claim against the code — review is factually solid (logo-as-h1 `page.tsx:22-25`, underselling stats line `:26`, "Not sure where to start?" card gated on `weakTopics.length === 0` `:87` so users WITH weak topics lose the only home path to diagnostics, stale "IB exams" metadata `layout.tsx:29`, mobile has no top header + theme toggle eats a bottom-nav slot). Verdict: **adopt the ship list** — nav IA fix first (surface Diagnostics/Exams), then hero (20-word subhead, stage-tag eyebrow not the full motto, "Start with a free diagnostic" + "5 min · no sign-up" sub-label), pillar redistribution (notes → "Practise" pillar), single h1 + "Why Octav" h2, metadata fix. Two additions of mine: (1) **hero gating flickers** — ProgressContext loads in useEffect so first paint is always the first-time variant; returning users would see the full hero swap out on every visit — decide handling before implementing; (2) skip the "More" overflow menu (new component) — simpler mobile fix is 4 nav slots (Learn/Review/Exams/Progress) + theme. User also wants a **standing UX-expert agent**: agreed shape = `docs/UX_GUIDELINES.md` (tokens, a11y checklist, copy voice, mobile/desktop chrome asymmetry) + an AGENTS.md bullet mandating a UX-review subagent pass (with Playwright screenshots, the render:illustrations pattern) for UI-surface changes.
Verified: n/a — analysis only, no code changes.
Next: (1) create `docs/UX_GUIDELINES.md` + AGENTS.md bullet (do this FIRST — it governs the implementation); (2) implement the ship list: nav fix (simplified 4-slot mobile form) → hero + pillars + h1/h2 + metadata; decide the hydration-flicker approach up front; (3) commit the two GLM UX docs + user's `.gitignore` change (ask user first). Still standing from cutover: branch protection on `main`, SSM for DeepSeek key, §8 launch checks on prod domain (iOS install, Lighthouse). Backlog: variations Phase 3/4, group-mastery UI.
Notes: `docs/landing-poc/` mockups are gitignored POC artifacts. UX review cited `nav-items.ts` at wrong path — it's `src/components/nav-items.ts`.

---

## 2026-08-11 — Domain cutover DONE: octavlearning.com live (DEV/PROD split)

Git HEAD: `ebc2ecf` (develop) / `c02459c` (main, PR #1 merge); tree dirty: docs follow-ups committing below
Done: full 7-step cutover per `docs/custom-domain-cutover-plan.md`. ACM cert (us-east-1, apex+www) ISSUED via CloudFlare gray-cloud validation CNAMEs (keep forever — renewal re-checks); PROD bucket `iblearn-prod-site-305655353474` + distribution `EYC8IOH4L9SXT` (`d1s55irh5569t1.cloudfront.net`) with aliases + ACM cert + www→apex 301 in the rewrite Function (snippet injected via a local — `%{if}` heredoc directives leak leading whitespace; DEV function stays byte-identical, zero diffs); CORS = dev+apex+www (`site_origin` var → `site_origins` list); routing CNAMEs live; CI split `deploy-dev` (develop) / `deploy-prod` (main), shared `deploy` concurrency group + one tfstate; OIDC trust widened to develop+main; PR #1 develop→main = first prod release. **Incident**: local targeted apply of `site_prod` pulled the feedback Lambda into the dependency cone and wiped `FEEDBACK_ENV` ("Mark with AI" → unconfigured in prod); restored by pushing code + letting CI deploy (the DeepSeek key exists ONLY in the GitHub secret). New rule in AGENTS.md: **no local terraform apply, CI-only**, until the key moves to SSM Parameter Store. Second gap found: deploy role lacked `iam:UpdateAssumeRolePolicy` (can't edit its own trust; PowerUserAccess excludes IAM) — fixed with a one-off targeted `-target=module.ci` local apply (no Lambda in that cone) + code.
Verified: plan §7 suite all green — apex 200 (title "Octav Learning"), www 301 with path+query preserved, `/api/feedback` configured:true on BOTH origins, deep link 200, sw.js no-cache, manifest 200, TLS CN=octavlearning.com (Amazon, exp 2027-02); develop + main CI runs green (deploy-prod incl. www-301 smoke).
Next: branch protection on `main` (user, GitHub UI); SSM Parameter Store for the DeepSeek key (unblocks local applies); §8 launch checks on the prod domain (iOS install, Lighthouse). Backlog: variations Phase 3 (chemistry generators), Phase 4 rollout, group-mastery UI surface; MFA/billing alarm.
Notes: `deploy_only` dispatch — the branch picked at dispatch time selects the env (no env picker, user decision 2026-08-11). Old cloudfront URL is internal DEV now — PWA installs/progress there don't migrate (impact nil). Local `terraform plan/validate/fmt` remain fine; only apply is CI-gated.

---

## 2026-08-11 — Domain cutover plan: DEV/PROD split decided, plan rewritten

Git HEAD: `bc725da` (branch `develop`, tree dirty: `docs/custom-domain-cutover-plan.md` **untracked** — rewritten plan, not yet committed)
Done: reviewed GLM-5.2's `docs/custom-domain-cutover-plan.md` — foundations OK (ACM us-east-1, gray-cloud DNS, two-apply sequencing) but 4 defects found (broken cross-module cert ref; aliases would attach while cert PENDING; `request.querystring` is an object → `[object Object]` in www redirect; CORS trim would break AI marking on dev URL). User decisions: **two distributions** (existing = DEV on develop, unchanged; NEW bucket+distribution = PROD on octavlearning.com), **`main` branch** with auto-deploy on push after all gates (develop → main via PR), **shared feedback Lambda** (CORS = dev + apex + www origins). Plan rewritten in place with full terraform/CI/CloudFlare details and a 7-step execution sequence.
Verified: n/a — planning only, no code changes.
Next: implement the cutover — (1) create `main` from green develop; (2) cert-only PR + apply → hand user 2 validation CNAMEs (CloudFlare dashboard, gray cloud); (3) prod site-instance PR + apply → user adds 2 routing CNAMEs pointing at the NEW distribution domain; (4) CI split PR (deploy-dev unchanged / deploy-prod on main; deploy_only gains env picker); (5) merge develop→main = first prod release; (6) verify per plan §7; (7) branch protection on main. Variations backlog: Phase 3 (chemistry generators), Phase 4 rollout, group-mastery UI surface.
Notes: routing CNAMEs target the NEW distribution's domain (terraform output `site_prod_distribution_domain`), NOT d2c1g77zfmjpm3. Keep ACM validation CNAMEs in CloudFlare forever (auto-renewal re-checks).

---

## 2026-08-10 — Rebrand: IBLearn → Octav Learning (icons + name + wordmark)

Git HEAD: `24a8395` (branch `develop`, tree dirty: awaiting user review before commit)
Done: user registered **octavlearning.com** (CloudFlare registrar, 1-yr auto-renew) and supplied a new icon set (`public/icons/icon-*.svg` from another session). Decisions confirmed: FULL rebrand, www→apex redirect, brand-then-domain sequencing. Brand implemented (coder subagent, parent-verified): `public/icons/icon.svg` replaced with the Octav mark in FULL-BLEED form (rx removed — maskable crops would show transparent corners) and the 4 PWA PNGs regenerated; maskable safe zone verified under circle + squircle crops. Name sweep: layout (title, nav wordmark with light/dark SVG swap, footer), home h1 wordmark, manifest (`Octav Learning` / short `Octav`), offline/terms/UpdateToast, `metadataBase` set to https://octavlearning.com, SVG favicon wired + stale old-brand `src/app/favicon.ico` regenerated (it was overriding the SVG). e2e app/pwa specs updated. Intentionally unchanged: `iblearn_progress` storage key, `CACHE_VERSION`, `iblearn-*` AWS names + terraform Project tags. Domain cutover specced (NOT implemented): aws-deployment-plan.md §7 rewritten for CloudFlare DNS (ACM us-east-1 apex+www, manual validation CNAMEs, gray-cloud, www→apex 301 in the CloudFront Function, site_origin + SITE_URL follow-ups, per-origin PWA storage caveat); revised-implementation-plan.md gained §10 "Brand & domain".
Verified: vitest 325/325 ✅, lint 0 errors ✅, build ✅, e2e app.spec 19/19 ✅ + pwa prod-build 5/5 ✅, home + subject screenshots light/dark eyeballed ✅, maskable crops eyeballed ✅.
Next: user reviews rebrand → commit. Then domain cutover per §7 (needs CloudFlare dashboard steps from user: validation CNAMEs + DNS records). Then variations Phase 3 (chemistry generators) or Phase 4 rollout.
Notes: render-illustrations.mjs can't handle these icon SVGs (nested `<svg>` in the wordmarks) — screenshot them directly with Playwright instead. (Follow-up in the same session: README.md fully rewritten — was stale: IBLearn title, Vercel URL, Next.js 14, MYP levels; stray `icons/icon-favicon-app-icon.png` confirmed unreferenced and deleted.)

---

## 2026-08-10 — Variations Phase 2: parameterized template engine + 12 pilot generators

Git HEAD: `6f723bc` (branch `develop`, tree dirty: awaiting user review before commit)
Done: Phase 2 of docs/question-variations-plan.md (delegated to one coder subagent, parent-verified). Engine: `createRng` (mulberry32) extracted in quiz-utils (shuffle outputs unchanged); generator contract in `src/content/generators/` (types + utils + registry; every generator has exported pure `draw`/`build` for testability); `src/lib/generators.ts` `materializeTemplates(topic, seed)` — one seeded instance per template per session, id `tpl:<index>:<generatorId>`, choices shuffled, joins a variant group via the template's `variantOf`; mastery `templatePlaceholders` so generated outcomes count toward groups; `checkTemplates` in validate-content (registry existence, paramsSchema, difficulty must match target group, 20-seed invariant sweep). QuizPageClient materializes templates into the pool before sampling. 12 generators: math-linear-equation, math-percent-of-amount, math-fraction-arithmetic; phys-v-ir, phys-resistance-series/parallel, phys-charge-current, phys-energy-kwh, phys-fuse-rating, phys-kinetic-energy, phys-efficiency, phys-power — distractors computed from common-error rules. Wired into 5 topics: math-yr7-equations, math-yr7-percentages, math-fractions-1 (first grouped topic with NO authored groups — 15 singletons + 1 generated per session), phys-electricity-1 (6 templates), phys-energy-1 (3). Parent fixes/verification: rounded phys-efficiency inverted-ratio distractor (was "8.333333%"); hand-verified one instance per generator (all answers + error-based distractors correct); prod-build smoke — fractions serves 16, electricity 12, legacy topic 15, New Question Set redraws template values. False alarm debugged: leftover `next-server` from the Phase 0 smoke held port 3000 (`pkill -f "next start"` misses it — process renames itself; use `kill $(lsof -tnP -iTCP:3000 -sTCP:LISTEN)`), making a stale dev server hang all quiz pages at "Loading quiz…".
Verified: validate:content ✅, audit:content 0/0 ✅, vitest 325/325 (51 new: generators, engine, checkTemplates) ✅, lint 0 errors ✅, build ✅, e2e quiz specs 13 passed ✅, KaTeX strict-render sweep of generated strings ✅ (by subagent), prod smoke ✅.
Next: user reviews Phase 2 (try the wired topics) → commit. Then: group-mastery UI surface decision; rollout of variant batches to remaining math/physics topics (Phase 4); Phase 3 chemistry combinatorial generators (electron config, ion formation, isotope mass, half-life, naming).
Notes: generator distractor rules are the authoring surface — when adding generators, copy the draw/build split so unit tests can recompute answers independently. Templates with no matching authored group form their own solo group (validated). `no-explicit-any` forced the registry to `QuestionGenerator<unknown>` (method bivariance makes it assignment-safe).

---

## 2026-08-10 — Variations Phase 1 pilot: 7 topics expanded with variant groups

Git HEAD: `22f1bdc` (branch `develop`, tree dirty: pilot content awaiting user review before commit)
Done: Phase 1 of docs/question-variations-plan.md — 7 pilot topics expanded from 15 fixed questions to grouped variant pools (agent-authored in parallel, one subagent per topic, then parent-verified): math-yr7-equations (27q/12 groups), math-yr7-percentages (25/12), math-yr8-linear-equations (28/12), math-yr9-quadratic-expressions (28/12), phys-electricity-1 (25/12), phys-energy-1 (24/12), phys-forces-1 (29/14 — 15 existing questions covered 14 genuinely distinct skills; merging further was forbidden by the brief). Every group 2–3 members sharing one difficulty; ≥3 easy + ≥3 hard groups per topic. Parent QA: every new math/physics numeric answer re-derived by hand (all correct), structure counts spot-checked, registry regenerated.
Verified: validate:content ✅, audit:content 0/0 ✅, vitest 274/274 ✅, e2e quiz-difficulty+topic-journeys+full-topic-journey 13 passed/1 pre-existing skip ✅ (grouped quiz path now live for these 7 topics).
Next: **user reviews the pilot batch** (D4) — then commit. Phase 2 (template engine + math/physics generators) can start in parallel. After pilot sign-off: decide group-mastery UI surface, then rollout batches (remaining math/physics, then chem/bio/english per plan Phases 3–4).
Notes: phys-forces-1 at 14 groups shows the ~10-group target is aspirational for broad-survey topics — sessions will show 14 questions there, fine. Grouping judgment calls (merges of distinct-but-same-procedure questions) are documented per topic in this session's subagent reports; key ones: yr7-equations q8 merged into solve-two-step-equation; yr8 q3+q15 merged as grouped-expression solve; yr9 q3+q4 merged as expand-with-negatives.

---

## 2026-08-10 — Question variations Phase 0: variant groups + session sampling foundation

Git HEAD: `4b0e40f` (branch `develop`, tree dirty: committing below)
Done: foundation for `docs/question-variations-plan.md` (written this session; decisions D1–D8 confirmed with user). (1) Schema/types: `variantOf` on questions, `templates` array on topics (Phase 2 engine placeholder), `questionResults` on QuizAttempt. (2) `sampleVariantGroups`/`groupKeyOf`/`hasVariantGroups` in quiz-utils — one question per group per session, ungrouped = singleton. (3) Validators: validate-content errors on mixed-difficulty/untagged multi-member groups; audit counts ≥3 easy/hard per GROUP for grouped topics + warns on single-member groups. (4) QuizPageClient: grouped topics sample ~one-per-group with a client-side reseed on mount; QuizGame results screen gets "New Question Set" (onNewSet) next to "Try Again"; per-question outcomes now persisted via recordAttempt. (5) `src/lib/mastery.ts`: per-group mastery derivation (2 consecutive correct), read-time only, legacy attempts ignored. NOT yet surfaced in UI. (6) **Fixed a real PRNG bug**: seededShuffle's LCG lost its low ~8 bits to double rounding (hash×1103515245 > 2^53) — `state % 2` was always 0, so 2-item arrays never shuffled. Now mulberry32 via Math.imul. All seeded orders change (still deterministic per seed).
Verified: vitest 274/274 ✅ (27 new: sampler, mastery, validators, store, QuizGame onNewSet), validate:content ✅, audit:content 0/0 ✅, lint 0 errors ✅, build ✅, e2e quiz/topic-journeys/mixed-review/diagnostics/ladder/exams 29 passed/1 pre-existing skip ✅, prod-build smoke with temporarily group-tagged math-algebra-1: session = 8 questions (one per group) ✅, New Question Set deals fresh variants ✅, localStorage questionResults persisted ✅; smoke tags reverted + registry regenerated clean.
Next: Phase 1 — pilot authored variants on 3–4 math + 3–4 physics topics (agent drafts, user reviews batches); Phase 2 in parallel — template engine (src/content/generators/) + pilot generators. Also decide where group mastery surfaces in UI (subject page / quiz results). Standing: custom domain §7 (user exploring), branch protection, MFA/billing alarm.
Notes: group mastery is derived from `attempt.questionResults` — attempts recorded before this change have no per-question data and contribute nothing (by design; no storage migration). The reseed-on-mount effect triggers a `react-hooks/set-state-in-effect` warning (warn-level per Next 16 policy — hydration-safe SSR-first-render pattern).

---

## 2026-08-09 — CI: illustration validators run in parallel with e2e

Git HEAD: `3ab2e83` (branch `develop`, tree dirty: committing below)
Done: moved `validate:illustrations` + `validate:illustration-layout` out of the deploy job into a new `illustrations` job (`needs: build-and-test`, runs in parallel with e2e; Playwright Chromium via the same `package-lock.json` cache key). Deploy now `needs: [build-and-test, e2e, illustrations, semgrep, osv-scanner]` and starts straight at build:static — saves ~2–3 min of deploy time. Also refreshed the stale `FEEDBACK_ENV` comment in ci.yml (no longer "until the Moonshot key decision").
Verified: workflow YAML parses (js-yaml); job graph + deploy step list confirmed. Gate behavior unchanged — illustration failures still block deploy via `needs`.
Next: unchanged (custom domain §7, branch protection, MFA/billing, SSM key storage; backlog DP AA / IGCSE / design refresh).
Notes: deploy-only runs (`deploy_only: true`) still skip the illustrations job too — that's the explicit skip-everything hatch.

---

## 2026-08-09 — Paper runner: two-phase exam simulation

Git HEAD: `936ae0c` (branch `develop`, tree dirty: committing below)
Done: reworked `PaperRunnerClient` into exam-realistic phases — TIMED answering (free Previous/Next navigation, answers editable until submit, clock runs only here) → UNTIMED review (student-answer recap, model answer, Mark with AI, self-ticks; no clock) → results. Timer expiry now locks answers and enters review (nothing auto-records until review completes; `secondsUsed` = answering time only). Unanswered-count hint on the submit question; "Time's up" banner in review when the clock did the submitting. Also: deploy job no longer re-runs validate:content/audit/vitest (duplicates of build-and-test; illustration gates are deploy-only).
Verified: vitest 247/247 ✅, lint 0 errors ✅, papers+ai-feedback e2e 8/8 Desktop Chrome ✅, pwa prod-build spec 5/5 ✅. Full matrix runs in CI.
Next: unchanged (custom domain §7, branch protection, MFA/billing, SSM key storage; backlog DP AA / IGCSE / design refresh).
Notes: e2e gotcha — `AnimatePresence mode="wait"` means the OLD card is still in the DOM during its exit; locators must wait for new-card content (empty textarea / unticked-point count), not the progress label (updates instantly). Review-phase AI results persist per question via outcomes keyed by question id.

---

## 2026-08-09 — AI feedback LIVE with DeepSeek

Git HEAD: `936ae0c` (branch `develop`, tree dirty: committing below)
Done: "Mark with AI" is live in prod. Long road: Kimi Code subscription key ≠ open-platform key (401 on both api endpoints); platform.kimi.com key works on `api.moonshot.cn` locally BUT that host is intermittently blackholed from AWS ap-east-1 (throwaway probe Lambda proved it: TLS 0.5s + two 200 chat completions, then 8/8 connect timeouts; root error `UND_ERR_CONNECT_TIMEOUT` to a single Alibaba Cloud IP — cross-border interference, not code). Switched to **DeepSeek `deepseek-v4-flash`** (`api.deepseek.com` — 8/8 TLS ~60-325ms from AWS). Code change: `temperature` omitted from the provider request (Kimi k2 rejects temp≠1; deepseek-v4 is also a reasoning model — returns `reasoning_content`, we read `content` only). `FEEDBACK_ENV` secret now points at DeepSeek; cutover used the new `deploy_only` dispatch (936ae0c). docs/ai-feedback.md deployment section rewritten for AWS/DeepSeek.
Verified: live POST `/api/feedback` 200 in ~6s, 1/2 marks with correct per-point discrimination ✅; live UI Playwright walk (Check answer → Mark with AI → feedback panel + per-point comments) ✅; GET `{configured:true}` ✅; probe Lambdas deleted (function + log group) ✅; unit 247/247 ✅.
Next: custom domain (§7), optional branch protection, root/IAM MFA + billing alarm, optional SSM-Parameter-Store key storage (discussed, deferred). Backlog: DP AA, IGCSE content, design refresh.
Notes: `api.kimi.com` serves ONLY the /coding subscription API (404 for /v1). Moonshot international platform (`api.moonshot.ai`) needs its own key — a .cn key 401s there. If DeepSeek ever disappoints, provider switch = FEEDBACK_BASE_URL + FEEDBACK_MODEL only.

---

## 2026-08-09 — CI warning cleanup + Terraform file comments

Git HEAD: `cc55357` (branch `develop`, tree dirty: committing below)
Done: (1) Cleared the 9 green-run annotations: bumped GitHub Actions to Node-24-native majors (checkout v7, setup-node v7, cache v6, upload-artifact v7, configure-aws-credentials v6, setup-terraform v4, osv-scanner reusable v2.5.0) in `ci.yml` + `security.yml`; removed dead `subjectKey` param in `tools/scripts/scrape-bbc-ks3.mjs`; eslint `no-unused-vars` now allows the `_omitted` rest-sibling idiom + `^_` names (`ignoreRestSiblings` etc.). (2) Added per-block explanatory comments to all 5 terraform `.tf` files (bootstrap vs envs intent, OAC, OIDC trust scoping, Lambda permission quirks).
Verified: `npm run lint` exit 0 (13 warnings, all intentional react-hooks; 0 no-unused-vars; probe confirms real unused vars in .mjs still flagged) ✅, `node --check` scrape script ✅, `terraform fmt` + `terraform validate` both stacks ✅, tf diff = comments + fmt whitespace only (no re-apply needed) ✅. CI run for these changes pending.
Next: unchanged (Moonshot key decision, custom domain §7, branch protection, root/IAM MFA + billing alarm; backlog DP AA / IGCSE / design refresh).
Notes: action majors are drop-in for our plain usage; any surprise breaking change would surface in the next CI run.

---

## 2026-08-09 — AWS provider 6.x + Lambda nodejs24.x

Git HEAD: `0982513` (branch `develop`, tree dirty: committing below)
Done: Terraform AWS provider 5.100.0 → **6.58.0** (`~> 6.0` in `terraform/envs/prod` + `terraform/bootstrap`). Reviewed the full v6 upgrade guide against our 16 resource types: only applicable change was `data.aws_region.name` deprecation — and that data source is declared-but-unused (dead), so zero config migrations. Prod apply: 1 cosmetic change (CloudFront Function picked up default_tags). Bootstrap: no changes. Then the point of the exercise: Lambda runtime `nodejs22.x` → **`nodejs24.x`** (provider 5.x's enum blocked it), esbuild `--target=node22` → `node24` in build-lambda-feedback.sh, zip rebuilt, applied.
Verified: runtime `nodejs24.x` on the function ✅, direct invoke GET 200 `{configured:false}` ✅, live via CloudFront GET `{configured:false}` ✅, POST empty body 400 (schema gate, expected) ✅.
Next: Moonshot key decision (`FEEDBACK_ENV` secret), custom domain (§7), optional branch protection, root/IAM MFA + billing alarm. Backlog: DP AA, IGCSE content, design refresh. Long-term: future-tech-stack-evolution.md.
Notes: CI's terraform step uses the committed `.terraform.lock.hcl` (plain `init`, no `-upgrade`) — committing the updated locks keeps CI on 6.58.0.

---

## 2026-08-09 — iOS install-help visibility fix

Git HEAD: `5ad45b6` (branch `develop`, tree dirty: committing below)
Done: user iOS verification of the PWA install flow — button only on /progress is BY DESIGN (Phase 7 §7.1 passive, user-resolved), and the button correctly disappears in standalone mode ✅. Real gap: tapping "Install app" on iOS *did* toggle help, but as a tiny gray one-liner that read as "nothing happens". Replaced with a visible numbered-step card in `InstallAppButton.tsx` (1. Share — noting newer iOS hides it under ⋯, 2. "Add to Home Screen", 3. "Add").
Verified: pwa-install-app-button unit tests 6/6 ✅, lint 0 errors ✅.
Next: unchanged (AWS provider 6.x, Moonshot key, custom domain, branch protection, MFA/billing alarm; backlog DP AA / IGCSE / design refresh).
Notes: iOS Safari never fires `beforeinstallprompt` — manual Share → Add to Home Screen is the only install path there; the button can never do more than show instructions on iOS.

---

## 2026-08-08 — Docs moved to docs/ + future-stack review

Git HEAD: `3e471cf` (branch `develop`, tree dirty: committing below)
Done: (1) Moved all 20 root-level .md files into `docs/` (`git mv`, history preserved) — only `AGENTS.md` and `README.md` stay at root (agent/GitHub entry points). Updated all references: AGENTS.md (session workflow now reads/writes `docs/PROGRESS.md`), README links, and ~25 code comments across terraform/, scripts/, src/, tests/, tools/, workflows. Historical `docs/PROGRESS.md` entries intentionally NOT rewritten — their bare doc paths are pre-move root-relative. (2) Reviewed `docs/future-tech-stack-evolution.md` (new, from another session): analysis holds up against the codebase; fixed 2 factual spots (117 → 137 topics; `middleware.ts` → `proxy.ts` per Next 16 rename). Review notes shared with user (Clerk MAU tier caveat, premium-content-must-be-API-served sharpened, minors/GDPR line for the accounts decision).
Verified: validate:content ✅, audit:content 0/0 ✅, vitest 247/247 ✅, lint 0 errors ✅ after the move.
Next: unchanged (AWS provider 6.x, Moonshot key, custom domain, branch protection, MFA/billing alarm; backlog DP AA / IGCSE / design refresh).
Notes: doc cross-references inside docs/ are bare filenames that resolve within the directory — keep that convention for new docs.

---

## 2026-08-08 — Next.js 16 upgrade

Git HEAD: `10fb994` (branch `develop`, tree dirty: committing below)
Done: next 15.5.23 → **16.3.0** (+ eslint 8 → 9, eslint-config-next 16.3.0; react stays 19.2.7). (1) Async request APIs: no changes needed — pages already used `Promise<params>` from the 15.5 migration (codemod confirmed 0 edits). (2) `next lint` removed in 16 → migrated to ESLint CLI flat config (`eslint.config.mjs`, legacy `.eslintrc.json` deleted, lint script now `eslint .`). eslint-config-next 16 ships react-hooks v6 with React-Compiler-powered rules; the 4 new rules flagging pre-existing patterns (`set-state-in-effect`, `purity`, `refs`, `globals`) downgraded to `warn` with a comment — adopt incrementally, don't rewrite logic mid-upgrade. Flat-config gotcha: rule overrides need `plugins: { 'react-hooks': ... }` explicitly in the same object. Node scripts/configs exempted from `no-require-imports`; tests exempted from `no-explicit-any`. (3) One real break: Next 16 type-checks during `build:static` while `src/app/api` is stashed → `tests/unit/api-feedback.test.ts` now imports `@/lib/feedback/http-handler` directly (route is a pure delegate — identical coverage). (4) Turbopack is now the default bundler for dev AND build — no config changes needed (no custom webpack). (5) **Security payoff**: next 16 pins postcss@8.5.23 / sharp@0.35.3 — all 5 `osv-scanner.toml` ignores deleted, `npm audit` 0 vulnerabilities. (6) AGENTS.md: Next's managed agent-docs block appended (auto-re-added by `next dev` anyway), stale "manual deploy until Session 4" fixed.
Verified: lint 0 errors/16 warnings ✅, vitest 247/247 ✅, `build` ✅, `build:static` ✅, `build:lambda` ✅, `npm run security` (SAST+SCA) 0 findings ✅, full static e2e **589 passed / 8 skipped, exit 0** ✅ — matches pre-upgrade baseline exactly.
Next: standing items — AWS provider 6.x (unlocks nodejs24.x Lambda runtime), Moonshot key decision, custom domain (§7), optional branch protection, root/IAM MFA + billing alarm. Backlog unchanged: DP AA, IGCSE content, design refresh.
Notes: `next dev` output now goes to `.next/dev` (separate from build output; concurrent dev+build safe). `next build` no longer runs lint — CI's lint step covers it. First CI run on Next 16 will be the real-world check of the new baselines.

---

## 2026-08-08 — Security Phase 3: scans merged into CI/CD as full gates

Git HEAD: `903abf4` (branch `develop`, tree dirty: committing below)
Done: Phases 2+3 of `docs/security-scanning-plan.md` compressed (first Security Scan run was green, local triage already done — no audit week needed). (1) `ci.yml`: added `semgrep` (pipx CLI, no continue-on-error — full gate) and `osv-scanner` (reusable workflow @v2.3.8) jobs, parallel with e2e; deploy `needs: [build-and-test, e2e, semgrep, osv-scanner]`. Scans now gate PRs AND deploys. (2) `security.yml` renamed "Security Scan (nightly)" — schedule trigger only (03:17 UTC CVE watch), push/PR triggers removed to avoid double-running. (3) AGENTS.md updated.
Verified: first standalone Security Scan run green ✅ (user-reported, pre-merge); YAML valid (js-yaml) ✅. Post-merge pipeline run pending on this push.
Next: watch the merged run. Standing items: Next.js 16 upgrade (clears 5 ignored CVEs, ignoreUntil 2026-10-08); AWS provider 6.x (unlocks nodejs24.x Lambda runtime); Moonshot key decision; custom domain (§7); optional branch protection on develop; root/IAM MFA + billing alarm. Backlog unchanged: DP AA, IGCSE content, design refresh.
Notes: new CVEs now fail CI within 24h (nightly) or on next push — that's the early-warning system working, not a broken build.

---

## 2026-08-08 — Security scanning Phase 1: SAST + SCA live

Git HEAD: `8047e26` (branch `develop`, tree dirty: committing below)
Done: per `docs/security-scanning-plan.md` Phase 1. (1) `.semgrepignore` (build outputs, vendored data, terraform; `scripts/` + `tools/scripts/` deliberately scanned). (2) `package.json`: `security:sast` / `security:sca` / `security` scripts. (3) `.github/workflows/security.yml`: Semgrep via pipx CLI (`p/typescript`+`p/react`+`p/security-audit`+`p/secrets`, `--error`; `continue-on-error` on push until Phase 2) + OSV-Scanner official reusable workflow @v2.3.8 (recursive — covers `tools/package-lock.json`; SARIF → Security → Code scanning); push/PR + nightly 03:17 UTC. (4) `npm audit fix`: 37 CVEs (9 pkgs) → 5; next 15.5.20→15.5.23, nanoid/brace-expansion/js-yaml/undici/most postcss+sharp entries fixed. Remaining 5 are next@15.5.x's nested pins (postcss@8.4.31 ×4, sharp@0.34.5 ×1) — fix requires Next.js 16 major; ignored with reason+expiry (2026-10-08) in new `osv-scanner.toml`. (5) Semgrep triage: 2 findings, both false positives suppressed with `nosemgrep` + justification — KaTeX `dangerouslySetInnerHTML` (`MathExpression.tsx`, authored content only) and `execSync(xmllint)` (`validate-illustrations.ts`, repo-globbed paths only; note: nosemgrep needs the FULL rule id, suffix matching failed). Local tools: `brew install semgrep osv-scanner` (1.172.0 / 2.5.0).
Verified: `npm run security` — SCA "No issues found" ✅, SAST 0 findings ✅ (127 rules, 332 files). Post-`audit fix` regression: lint ✅, vitest 247/247 ✅, `npm run build` ✅.
Next: Phase 2 (remove Semgrep `continue-on-error` after a clean week) → Phase 3 (both scans as `ci.yml` jobs in deploy's `needs`). Next.js 16 upgrade (clears the 5 ignored CVEs + unlocks nothing else urgent — schedule deliberately). iOS install verified by user ✅ (iPhone/iPad render as intended; no install button = expected, iOS is Share → Add to Home Screen). Open decisions unchanged: Moonshot key, custom domain, branch protection, root/IAM MFA + billing alarm.
Notes: OSV reusable-workflow jobs can't take `continue-on-error` — that's fine (CVEs always fail). npm audit still shows 3 highs (the next-pinned sharp) until Next 16.

---

## 2026-08-08 — CI/CD v2: merged pipeline + e2e device matrix

Git HEAD: `8047e26` (branch `develop`, tree clean; `docs/security-scanning-plan.md` untracked by design)
Done: (1) Merged `deploy.yml` into `ci.yml` as a single `CI/CD` pipeline: `build-and-test` → `e2e` → `deploy` (`needs` both; `if` gates deploy to pushes/dispatches on `develop` only — PRs and `main` pushes never deploy). Deploy job content unchanged. (2) Split e2e into a per-device matrix (iPhone SE / iPad Pro / Desktop Chrome, `fail-fast: false`), chromium-only install + browser cache keyed on package-lock.json, per-device HTML report artifacts on failure. (3) AGENTS.md CI/CD section updated. (4) Reviewed + corrected `docs/security-scanning-plan.md` (another session's doc, still untracked): valid Semgrep config (`.semgrepignore` + `--config p/...` packs), deprecated semgrep-action → pipx CLI, OSV-Scanner v2 + official reusable workflow @v2.3.8, Dependabot key fix, `tools/package-lock.json` coverage, Phase 3 retargeted at the merged ci.yml.
Verified: full pipeline green on `8047e26` ✅ — first run with the new topology, deploy ran only after all gates passed.
**CI performance baselines (2026-08-08, ubuntu-latest, Node 24):** build-and-test **1m20s**; e2e legs in parallel — Desktop Chrome **9m26s** / iPad Pro **9m17s** / iPhone SE **9m24s** (was a single 20+ min serial job before the matrix); deploy **5m56s**. End-to-end wall ≈ 17 min. Compare future runs against these when evaluating caching/perf changes.
Next: remaining launch items — iOS Safari install check (manual, user); optional: branch protection on develop (console), Moonshot key via `FEEDBACK_ENV` repo secret, AWS provider 6.x for `nodejs24.x`, custom domain (plan §7), security scanning Phase 1 (doc ready in `docs/security-scanning-plan.md`), `npm audit fix` pass. Backlog unchanged: DP AA, IGCSE content, design refresh.
Notes: `CI`/`Deploy` workflows no longer appear separately in the Actions tab — single `CI/CD` workflow now. `build-and-test` check name unchanged, so any branch-protection required check still matches. e2e flakes now block deploys (mitigated by 2 CI retries).

Git HEAD: `daf9b6a` (branch `develop`, tree clean)
Done: closed out the Session 4 deploy-pipeline debug saga — 7 fix-forward commits from first red run to green: (1) `npx playwright install --with-deps chromium` in deploy job (browsers missing). (2) Layout-validator font determinism: SVGs use `font-family:system-ui` → SF Pro locally vs DejaVu on Ubuntu gave different text metrics; validator now embeds vendored Roboto (`scripts/assets/validator-sans-{400,600,700}.woff2` + @font-face/`!important` override in `scripts/diagnose-illustrations.mjs`); 6 genuinely marginal SVGs nudged and re-rendered/eyeballed. (3) deploy.yml accepts `AWS_DEPLOY_ROLE_ARN` from repo variable OR secret. (4) `iam:GetOpenIDConnectProvider` added to the deploy role's inline IAM policy. (5) deterministic Lambda zip (`touch -t 200001010000` before zip in `build-lambda-feedback.sh` — same code, same `source_code_hash`, no spurious plan diff). (6) Node 24 upgrade: ci.yml/deploy.yml runners 24, `@types/node` ^24, `engines >=22`. (7) Lambda runtime pinned back to `nodejs22.x` (+ esbuild `--target=node22`) — AWS provider 5.100.0's runtime enum ends at nodejs22.x; upgrading to provider 6.x is the follow-up that unlocks `nodejs24.x`.
Verified: deploy workflow green ✅ AND ci.yml green ✅ on `daf9b6a`; remotely confirmed — fresh CloudFront invalidation Completed 2026-08-08T09:06 ✅, S3 `index.html`/`sw.js` LastModified 09:05–09:06 (was stuck at 01:38) ✅, live `/` 200 with fresh last-modified ✅, `/api/feedback` → `{configured:false}` ✅.
Next: remaining launch items — iOS Safari install check (manual, user); optional: branch protection on develop (console), Moonshot key via `FEEDBACK_ENV` repo secret (JSON map), AWS provider 6.x upgrade for nodejs24.x, custom domain (plan §7), `npm audit fix` pass. Backlog unchanged: DP AA, IGCSE content, design refresh.
Notes: every push to develop now deploys — the role boundary is "push access to develop". Lighthouse (done earlier): perf 89 / a11y 95 / BP 100 / SEO 100; Lighthouse 12 dropped the PWA category — PWA coverage is `tests/e2e/pwa.spec.ts` + smoke checks.

---

## 2026-08-08 — AWS deploy Session 4: CI/CD via GitHub OIDC

Git HEAD: `e4f3789` (branch `develop`, tree dirty: committing below)
Done: per `aws-deployment-plan.md` §4/§6/§9 Session 4. (1) `terraform/modules/ci/`: GitHub OIDC provider (token.actions.githubusercontent.com) + deploy role `iblearn-github-deploy` — trust StringLike `repo:yongouyang/ib-learning-site:ref:refs/heads/develop`, PowerUserAccess + inline IAM scoped to `iblearn-*` roles (incl. PassRole→lambda). Applied, 4 resources. (2) `.github/workflows/deploy.yml`: on push to develop — quality gates (validate:content/illustrations/illustration-layout + audit + vitest; e2e stays local per plan), build:static, build:lambda, OIDC auth (aws-actions/configure-aws-credentials@v4, role from repo variable `AWS_DEPLOY_ROLE_ARN`), terraform init+apply (1.14.9), 3-way s3 sync (identical to the manual commands), CloudFront invalidation, curl smoke (`/`, deep link, `/api/feedback`). `TF_VAR_feedback_env` comes from optional repo secret `FEEDBACK_ENV` (JSON map; unset = unconfigured Lambda — Moonshot key path documented in the workflow comment). Concurrency group deploy-prod, no cancel-in-progress. (3) Docs: AGENTS.md CI/CD + modules list, plan §9 status. User manual: set `AWS_DEPLOY_ROLE_ARN` repo variable ✅; branch protection on develop (status check `build-and-test`, no PR requirement) suggested, user to apply in console (no gh CLI here).
Verified: terraform plan/apply ✅ (role ARN `arn:aws:iam::305655353474:role/iblearn-github-deploy`), deploy.yml YAML valid (js-yaml) ✅. First automated deploy run: triggered by this push — result pending (watch Actions tab; no gh CLI locally to poll).
Next: verify first deploy run green → that completes plan Sessions 1–4. Then §8 launch checks: iOS Safari install + Chromium install (manual), Lighthouse PWA ≥90. Moonshot key decision open (set FEEDBACK_ENV secret). Later: custom domain (§7). Backlog: DP AA, IGCSE content, design refresh. Deferred minors unchanged.
Notes: the deploy role's security boundary is "push access to develop", not IAM granularity — anyone who can push can run arbitrary code with the role via workflow edits; inline policy allows PutRolePolicy on `iblearn-*` (incl. the deploy role itself), accepted for a single-dev account. ci.yml (build-and-test + e2e on push/PR) unchanged — gates duplicated in deploy.yml by design.

---

Git HEAD: `65ed678` → pushed `3ac5f5f` (branch `develop`, tree clean except `docs/security-scanning-plan.md` — left untracked per user, belongs to another session)
Done: per `aws-deployment-plan.md` §5/§9 Session 3. (1) Extracted the route logic 1:1 into `src/lib/feedback/http-handler.ts` (single contract source); `src/app/api/feedback/route.ts` now delegates (unit tests untouched). (2) `lambda/feedback/index.ts`: Function URL (HTTP API v2) ⇄ web Request/Response adapter + source-IP injection for the rate limiter. (3) `scripts/build-lambda-feedback.sh` + `npm run build:lambda` (esbuild → 83KB zip, dist gitignored). (4) `terraform/modules/feedback_api/`: Node 22 arm64 256MB Lambda + Function URL (NONE auth, CORS to site origin) + IAM + 14-day log group. (5) `modules/site`: dynamic `/api/*` behavior (CachingDisabled + AllViewerExceptHostHeader, managed IDs verified). Fixed 3 real AWS gotchas: function_url_domain trailing slash (trimsuffix, not literal `/$/` replace); distribution↔CORS dependency cycle (pinned `site_origin` var); public Function URLs now need BOTH InvokeFunctionUrl AND InvokeFunction+InvokedViaFunctionUrl (2026 AWS change — second statement via CLI provisioner, provider 5.x can't express it). Integration-tested with dummy+test-mode, then re-applied unconfigured (`feedback_env={}`).
Verified: local bundle invoke (GET/POST/400) ✅, aws lambda invoke ✅, live via CloudFront: GET `{configured:true}` dummy ✅, POST dummy marks (recomputed 2) ✅, POST injection (marks recomputed 0→1, contract enforced) ✅, 400 invalid schema + malformed JSON ✅, OPTIONS 200 ✅, static site unaffected ✅; final unconfigured state: GET `{configured:false}` ✅, POST 501 ✅. Vitest 247/247 ✅ (post-refactor). Static e2e 589 passed / 8 skipped / 0 failed, exit 0 ✅.
Next: AWS deploy Session 4 (CI/CD: `ci` module OIDC role for yongouyang/ib-learning-site@develop, .github/workflows/deploy.yml per plan §6, branch protection, full §8 launch checks incl. iOS install + Lighthouse PWA ≥90). Moonshot API key decision still open — setting it = add FEEDBACK_PROVIDER=openai-compatible + FEEDBACK_API_KEY to `feedback_env` via tfvars/CI secret + apply. Backlog unchanged.
Notes: CloudFront custom error responses apply to ALL behaviors — an origin 403/404 from /api/* would surface as the app 404 page (masking real API errors); if the API ever 4xx/5xxs mysteriously, curl the Function URL directly to tell origins apart. serve-static.ts's computed-specifier import still required (build:static stashes src/app/api).

---

Git HEAD: `e787297` → pushed `064a921` (branch `develop`, tree clean)
Done: per `aws-deployment-plan.md` §4/§9 Session 2. (1) `terraform/bootstrap/` (local state by design): state bucket `iblearn-tfstate-305655353474` (versioned, AES256, public access blocked) + DynamoDB lock table `iblearn-tfstate-lock`, ap-east-1 — applied, 5 resources. (2) `terraform/modules/site/`: private site bucket `iblearn-site-305655353474` + OAC + CloudFront `E1BMVEW6YOKNUY` (PriceClass_100, http2and3, 403/404 → /404.html w/ 404 status, managed CachingOptimized — cache headers come from s3-sync metadata, not Terraform) + `aws_cloudfront_function` URL rewrite for the extensionless export. (3) `terraform/envs/prod/`: remote S3 backend + site module — applied, 7 resources. (4) Manual first deploy: `build:static` → 3-way `aws s3 sync` (default max-age=300, `/_next/static` immutable, sw.js+manifest no-cache). **Site live: https://d2c1g77zfmjpm3.cloudfront.net**. All AWS ops with `AWS_PROFILE=ib-learning-site` (IAM admin user `aws_deployment_gzkerry`). Docs: AGENTS.md deploy section (live URL + manual deploy commands), plan §9 status.
Verified: §8 smoke checks all ✅ — / 200, deep links extensionless 200 AND trailing-slash 200 (needed a Function fix: export has `math.html`, not `math/index.html` — rewrite maps `/foo/` → `/foo.html`), sw.js `no-cache` ✅, manifest 200 ✅, hashed asset `max-age=31536000,immutable` ✅, 404 → app 404 page with 404 status ✅, /api/feedback 404 (expected until Session 3). Distribution status "Deployed" before sync.
Next: AWS deploy Session 3 (feedback Lambda: `lambda/feedback` port of route.ts, `feedback_api` module, CloudFront `/api/*` behavior, dummy-provider integration test against deployed URL). Then Session 4 (CI/CD: OIDC role via `ci` module, deploy workflow, branch protection, full §8 launch checks incl. iOS install + Lighthouse). User manual steps done: IAM admin user + `ib-learning-site` CLI profile, root access keys retired. Still pending: root/IAM MFA, billing budget alarm. Backlog unchanged.
Notes: S3-via-OAC returns 403 (not 404) for missing keys — both mapped to /404.html. Bootstrap local tfstate is gitignored; resource names deterministic (`iblearn-tfstate-<account>`), re-importable if lost. tfplan files NOT committed (binary plan artifacts); `.terraform.lock.hcl` IS committed.

---

Git HEAD: `df99e5b` → pushed `cf79151` (branch `develop`, tree clean)
Done: per `aws-deployment-plan.md` §3. (1) `next.config.mjs`: `output: 'export'` gated on `BUILD_EXPORT=1` — dev/e2e builds unchanged. (2) `scripts/build-static.sh` + `npm run build:static`: stashes `src/app/api/` aside during the export build (export rejects the non-static route handler), restores via trap. (3) `scripts/serve-static.ts`: local stand-in for the CloudFront topology — serves `out/` like the S3 origin (`/foo` → `/foo.html`, 404 → app 404 with status preserved) and delegates `/api/feedback` to the real route handler like the `/api/*` Lambda behavior. (4) `playwright.config.ts`: `E2E_STATIC=1` webServer branch; `npm run test:e2e:static` script. (5) `export const dynamic = 'force-static'` on `src/app/manifest.ts` + `src/app/robots.ts` (export requirement, dev no-op). (6) URL convention decision (plan §3.4): extensionless URLs / `page.html` files, NOT `trailingSlash: true` — trailing slashes changed every app URL and broke 28 e2e `waitForURL` assertions; `/foo` → `/foo.html` mapping becomes a Session-2 CloudFront Function. Docs: AGENTS.md (new gate + static-export convention), plan §3.4 updated.
Verified: build:static ✅, validate:content ✅, validate:illustrations ✅ (312), validate:illustration-layout ✅, audit:content 0/0 ✅, Vitest 247/247 ✅, static-serve smoke checks (deep links ±slash, sw.js, manifest, 404, /api/feedback GET+POST) ✅, full e2e + PWA spec against static export 589 passed / 8 skipped / 0 failed, exit 0 ✅, dev-server regression e2e 576 passed / 21 skipped / 0 failed, exit 0 ✅ (matches pre-change baseline).
Next: AWS deploy Session 2 (Terraform bootstrap + site module; user doing manual AWS account hardening + region decision ap-east-1 vs ap-southeast-1 in parallel). Then Sessions 3–4 (feedback Lambda, CI/CD). Backlog unchanged: DP AA, IGCSE content, design refresh. Deferred minors unchanged.
Notes: `cmd | tail` masks Playwright's non-zero exit code (pipeline returns tail's status) — the first static run falsely looked green with 28 real failures; use `${PIPESTATUS[0]}` or redirect to a file. Next type-checks `scripts/` during `build:static` while `src/app/api` is stashed — keep the serve-static import of the route handler a computed specifier.

---

Git HEAD: `803ef3c` → pushed `3eeb230` (branch `develop`, tree clean)
Done: committed last session's pending work first (eng-creative-2 + eng-spoken-language-1 → `803ef3c`). Then added ONE house-style SVG per topic (8-agent coder swarm, each wired into the most diagrammable note; all 8 previously shipped illustration-less): eng-critical-reading-1 → four-step analysis method flow (n1); eng-grammar-2 → complex sentence + comma rule, both clause orders (n2); eng-punctuation-1 → joining independent clauses 3 correct ways vs comma splice (n2); eng-nonfiction-writing-1 → formal letter layout, labelled (n4); eng-essay-2 → point-by-point vs block comparative structures (n7); eng-poetry-2 → form-identification flowchart (4 checks → sonnet/ballad/limerick/haiku/open form, n1); eng-creative-2 → sentence-length tension curve (n4); eng-spoken-language-1 → accent vs dialect comparison (n1). Each agent read the full note bodies (diagrams use the notes' exact examples/terminology), validated, rendered, and eyeballed its own PNG. Parent re-rendered all 23 English SVGs and visually reviewed the 8 new ones — clean.
Verified: validate:illustrations ✅ (312), validate:illustration-layout ✅ (0 issues), validate:content ✅, audit:content 0/0 ✅, tsc ✅, lint ✅, Vitest 247/247 ✅, e2e 576 passed / 21 skipped / 0 failed ✅.
Next: AWS deploy Session 1 per `aws-deployment-plan.md` (static-export readiness: `BUILD_EXPORT` flag, build:static script, e2e + PWA spec against local static serve). Then Sessions 2–4 (Terraform site, feedback Lambda, CI/CD). Phase 7 §6 checks adapted into plan §8. AI feedback env-gated (Moonshot key decision). Backlog: DP AA, IGCSE content, design refresh. Deferred minors: math-yr7-angles label errors, per-subject illustration deep-dives, fill-opacity 0.85 chip global decision.
Notes: parallel agents each running validate:illustration-layout see sibling in-flight SVGs flagged as "pre-existing" — transient, resolved as each agent fixed its own file; final gate green. Layout validator flags inline tspans as overlapping text — use separate <text> elements or badge pills instead (now seen 3×; worth adding to ILLUSTRATION_GUIDELINES.md).

---

## 2026-07-31 — More BBC-pipeline English: eng-creative-2 + eng-spoken-language-1

Git HEAD: `303f007` (branch `develop`, tree dirty: committing below)
Done: scoped the remaining BBC English dirs and authored 2 more topics. Scope decisions: `literature/` (18 novel-specific guides) EXCLUDED — text-dependent, same rationale as the Shakespeare play dirs (2026-07-28); `fiction-texts/` (1 guide) is a duplicate of the essay-writing comparison guide already used in eng-essay-2. Authored via the established pipeline (map → staging → authoring swarm): `eng-creative-2` "Fiction Writing: Craft & Style" (writing — precision word choice, figurative language for effect, sound devices, sentence-length pacing, fragments, narrative structure, narrative voice) and `eng-spoken-language-1` "Spoken Language & Variation" (spoken-english — accent/dialect, Standard English/RP, slang/sociolect, multi-modal language, accent bias, code-switching). Curation map 16→18 entries. **Session interrupted mid-swarm by user**: the eng-creative-2 agent had written its file but not tagged difficulty — parent verified the file (7/12/15, strand, scope) and tagged all 15 questions by hand (5 easy/6 medium/4 hard). Registry 137 topics; english 25 (test count 23→25).
Verified: validate:content ✅, audit:content 0/0 ✅, tsc ✅, lint ✅, Vitest 247/247 ✅, eng-creative-2 content spot-checked by hand (quality good despite aborted agent). E2E: see commit message / next entry.
Next: deploy investigation (Vercel auto-deploy + Phase 7 §6; AI feedback env-gated). Backlog: DP AA, IGCSE content, design refresh. Deferred minors: math-yr7-angles label errors, illustrations for the 8 newest English topics, per-subject illustration deep-dives, fill-opacity 0.85 chip global decision. BBC English pipeline now exhausted except excluded dirs (literature/, Shakespeare plays) — further English topics need a different source.
Notes: an aborted authoring agent can leave a COMPLETE-but-unverified file — always verify counts/strand/difficulty before shipping (this one was sound except missing difficulty tags).

---

## 2026-07-31 — English re-map Session 2: 6 new KS3 English topics authored

Git HEAD: `14d9a38` → pushed `4da7132` (branch `develop`, tree clean)
Done: authored the 6 Y8/Y9 progression topics per 2026-07-28 decisions via the BBC pipeline. (1) Extended `tools/scripts/bbc-curation-map.json` (10→16 entries) with the 6 topics + strand; ran `convert-bbc-to-topics.mjs` → staging drafts in `tools/data/_staging/english/`. (2) 6-agent authoring swarm wrote the topics (7 notes / 12 flashcards / 15 questions each, difficulty 5 easy/6 medium/4 hard, strand set, no year, own voice — BBC text reference-only): `eng-critical-reading-1` (reading — language/structure investigation, context, characterisation, symbolism, Gothic case study), `eng-grammar-2` (grammar-vocabulary — complex sentences, subordination, tense control, modals, paragraphing), `eng-punctuation-1` (grammar-vocabulary — semicolons/colons/brackets/apostrophes, clauses, quotations, direct speech), `eng-nonfiction-writing-1` (writing — register, argument, letters, reports, speeches, travel/autobiography), `eng-essay-2` (writing — introductions, conclusions, evidence, comparative essays), `eng-poetry-2` (reading — form identification, open/closed form, sonnet/ballad/limerick/haiku, personal response). Agents cross-checked sibling topics to avoid re-teaching. (3) Fixed `content-registry.test.ts` english count 17→23. Registry now 135 topics. New topics ship WITHOUT illustrations (not gate-required) — candidates for a future illustration pass.
Verified: validate:content ✅, audit:content 0/0 ✅, tsc ✅, lint ✅, Vitest 247/247 ✅, e2e 552 passed / 0 failed ✅, content spot-checked by hand (voice/density matches exemplars).
Next: deploy investigation (Vercel auto-deploy + Phase 7 §6 post-deploy checks; AI feedback env-gated). Backlog: DP AA, IGCSE content, design refresh. Deferred minors: math-yr7-angles label errors, illustrations for the 6 new English topics, per-subject illustration deep-dives, fill-opacity 0.85 chip global decision.
Notes: authoring-swarm pattern that worked — per-topic prompt = staging draft path + raw BBC dir + explicit anti-overlap scope (sibling topic's note headings) + counts/difficulty contract; agents self-verify with a python count check. BBC guide quality varies: some are thin video transcripts (apostrophes, unfamiliar-vocabulary) — agents fill gaps with standard KS3 knowledge in own voice.

---

## 2026-07-31 — English re-map Session 1: strand structure

Git HEAD: `d4501a0` → pushed `0479a62` (branch `develop`, tree clean)
Done: KS3 English strand model implemented per 2026-07-28 decisions. (1) `strand?: EnglishStrand` (`reading` | `writing` | `grammar-vocabulary` | `spoken-english`) added to `Topic` (types.ts) + `englishStrandSchema` (schema.ts). (2) `validate:content` rule: strand ⇒ ks3 + english (one-directional, strand not required). (3) `topic-groups.ts` groups year-less KS3 topics by strand when present (order reading/writing/grammar-vocabulary/spoken-english, labels "KS3 · Reading" etc.); unstranded topics fall through to plain "KS3" — math/science rendering unchanged. (4) Re-tagged all 17 KS3 English topics (reading 8 / writing 5 / grammar-vocabulary 2 / spoken-english 2 — one-line JSON diffs). (5) Docs: CONTENT_STYLE.md tagging table + AGENTS.md taxonomy line. (6) Tests: +5 unit (3 grouping, 2 validator).
Verified: validate:content ✅, audit:content 0/0 ✅, tsc ✅, `npm run lint` (next lint) 0 problems ✅ (note: bare `npx eslint .` reports 8 pre-existing problems on HEAD — not the project gate), Vitest 247/247 ✅, registry regenerated (129 topics), dev-server render check: /subjects/english shows 4 strand groups, /subjects/math unchanged. E2E: full suite 552 passed / 21 skipped / 0 failed ✅.
Next: English re-map Session 2 — content: extend BBC curation map for the 6 skills dirs (critical-reading, advanced grammar, punctuation, non-fiction writing, essay-writing, reading-poetry), staging drafts, author 6 topics (7/12/15 + difficulty tags, `strand` set), registry + gates. Deploy investigation (Vercel auto-deploy + Phase 7 §6). Backlog: DP AA, IGCSE content, design refresh. Minor illustration items deferred by user: math-yr7-angles label errors, per-subject deep-dives.
Notes: strand is deliberately NOT required by the validator (matches the documented 2026-07-28 decision) — but all current ks3-english topics carry it; keep it that way for new English topics.

---

## 2026-07-30 — Cross-subject illustration review + fixes; markers stripped, all gates green

Git HEAD: `5e19aea` → pushed `f7cf328` (branch `develop`, tree clean)
Done: applied the biology review lessons to all 225 non-biology illustrations. 16-agent visual review swarm over the rendered PNGs (chem 71 / phys 71 / math 68 / eng 15) found issues in ~70 files — same classes as biology (text hidden/struck through, box-bottom overflows, dark-on-dark, clipping) plus real accuracy bugs (swapped Δx/Δy, linear half-life curve, reflection/refraction ray physics, tidal bulges ⊥ Moon axis, Pythagoras d=5 with rise 3, acute "reflex" angle, UK energy pie coal ~40%, broken trig-table header, garbled column arithmetic). 14-agent fix swarm (8 resumed after a rate-limit pause) fixed everything behind fuchsia `#d946ef` review markers; 12 residual layout-validator flags fixed by hand. User reviewed the previews 2026-07-31 → 6-agent strip swarm (2 resumed after rate limit) removed all 719 markers (`grep #d946ef public/images/` = 0), restoring HEAD colours / sibling conventions; real fix colours kept (white text on dark chips via inline style, teal transition metals, probability-trees inline text-anchor:start).
Verified: validate:illustrations ✅ (304/304), validate:illustration-layout ✅ (0 issues), validate:content ✅, audit:content ✅ (0/0), Vitest 242/242 ✅, full e2e 552 passed / 21 skipped / 0 failed ✅, full re-render 304/304 ✅. Spot-checked stripped chemistry PNGs.
Next: English re-map Session 1 (structure) per 2026-07-28 decisions; deploy investigation (Vercel auto-deploy + Phase 7 §6 post-deploy checks; AI feedback env-gated). Minor per-subject deep-dive review deferred by user. Open content decision: math-yr7-angles "Alternate (Z-shape)" cites exterior angles + "Co-interior" pair is actually alternate interior (flagged by fix agent, not yet corrected). Pre-existing quirks: math-yr8-pythagoras anisotropic grid; math-yr7-probability dangling clip-path url(#left-half) at HEAD. Backlog unchanged: DP AA, IGCSE content, design refresh. Open: fill-opacity 0.85 chip global decision (bio trial).
Notes: workflow that scaled — review swarm (explore agents, ~15 PNGs each, checklist prompt) → fix swarm (coder agents, fuchsia markers, re-render+eyeball each file) → layout-validator residual sweep → strip swarm (git diff for HEAD colours, exception list for fix colours). Rate-limiter pauses resumed cleanly via AgentSwarm resume_agent_ids. Validator false-positive classes: tspan-split texts (subscripts, bold-letter+word), tiny-icon pairing — fix via single-text Unicode (H₂O) or separate non-overlapping texts.

---

## 2026-07-29 — Fuchsia markers stripped; illustration work committed

Git HEAD: `1801ac0` (branch `develop`, committing all illustration work from 2026-07-29)
Done: user approved rounds 1–3 → stripped ALL `#d946ef` review markers from the 19 biology SVGs. Mechanical removals (style fill/stroke overrides, new leader lines → #6b7280) + semantic restorations from git HEAD: biodiversity icons (bee #ca8a04, antennae #1f2937, bottle #7e22ce, tree stroke removed), first-defence inset (attr fallbacks), menstrual x-axis → class="axis" (#9ca3af), legend swatches kept semantic; cycles arrows → grey #6b7280 except photosynthesis green #16a34a / respiration blue #3b82f6; arrow-fuchsia marker def removed. `grep #d946ef public/images/` = 0 hits. Kept: fill-opacity 0.85 chips in bio-ecology-1-adaptations (trial adopted there pending a global decision). Full re-render 304/304 + spot-checks (cycles, first-defence, biodiversity, menstrual) all clean.
Verified: validate:illustrations ✅, validate:illustration-layout ✅, validate:content ✅. Unit/e2e not run (SVG-only).
Next: optional review rounds for chemistry/physics/math/english illustrations (same render+review workflow); decide whether fill-opacity 0.85 chips become the global standard. Then English re-map Session 1 (structure) per 2026-07-28 decisions; deploy investigation (Vercel auto-deploy + Phase 7 §6 post-deploy checks; AI feedback env-gated). Backlog: DP AA, IGCSE content, design refresh.
Notes: review-marker workflow worked well and is reusable — mark changed elements with a temp colour, user verifies in previews, strip mechanically (style overrides) + semantically (git HEAD as the original-colour source). AGENTS.md documents `render:illustrations`.

---
Git HEAD: `1801ac0` (branch `develop`, tree dirty: bio-ecology-1-cycles.svg on top of rounds 1–2)
Done: user round-3 review — all other biology illustrations confirmed OK; only bio-ecology-1-cycles needed reorganisation ("arrows all over the place"). Redesigned both panels as perimeter loops with zero crossings (was 6 crossing diagonals per panel). Carbon: added the missing photosynthesis arrow (atmosphere→producers) — the old diagram had respiration but no way in; decomposition (decomposers→atmosphere) and combustion (fossil fuels→atmosphere) now route as elbows around the outer left/right margins into the atmosphere box's side edges; added decomposers→fossil-fuels formation arrow; death-&-waste arrows converge on decomposers without crossings. Nitrogen: re-laid into a clockwise flow — atmosphere→fixation→nitrification (right column), nitrification→plants (assimilation), plants→ammonification, ammonification→nitrification (elbow around plants), nitrification→denitrification→atmosphere (outer-right elbow). All reworked arrows/labels fuchsia `#d946ef` (new arrow-fuchsia marker def); moved nitrogen boxes keep their semantic stroke colours (legend-swatch precedent) with fuchsia texts. Node positions in carbon panel unchanged. Revert plan: arrows back to #6b7280 (photosynthesis green #16a34a, respiration blue #3b82f6 candidates) after user confirms.
Verified: re-rendered + eyeballed (no crossings, all flows readable); validate:illustrations ✅; validate:illustration-layout ✅. Unit/e2e not run (SVG-only).
Next: user round-4 review → revert ALL #d946ef markers (19 biology files) on confirmation; decide fill-opacity 0.85 chip trial. Then review rounds for chemistry/physics/math/english; English re-map Session 1; deploy investigation. Backlog: DP AA, IGCSE content, design refresh.
Notes: pattern that worked — cycle diagrams read best as perimeter loops: return arrows route around the OUTER margins as elbows and enter the top box's side edges; process arrows flow clockwise; converging arrows (death & waste) never cross if sources are left/right and target is bottom-centre.

---

## 2026-07-29 — Biology review round 3: carbon/nitrogen cycles full redesign

Git HEAD: `1801ac0` (branch `develop`, tree dirty: bio-ecology-1-cycles.svg on top of rounds 1–2)
Done: user round-3 review — all other biology illustrations confirmed OK; only bio-ecology-1-cycles needed reorganisation ("arrows all over the place"). Redesigned both panels as perimeter loops with zero crossings (was 6 crossing diagonals per panel). Carbon: added the missing photosynthesis arrow (atmosphere→producers) — the old diagram had respiration but no way in; decomposition (decomposers→atmosphere) and combustion (fossil fuels→atmosphere) now route as elbows around the outer left/right margins into the atmosphere box's side edges; added decomposers→fossil-fuels formation arrow; death-&-waste arrows converge on decomposers without crossings. Nitrogen: re-laid into a clockwise flow — atmosphere→fixation→nitrification (right column), nitrification→plants (assimilation), plants→ammonification, ammonification→nitrification (elbow around plants), nitrification→denitrification→atmosphere (outer-right elbow). All reworked arrows/labels fuchsia `#d946ef` (new arrow-fuchsia marker def); moved nitrogen boxes keep their semantic stroke colours (legend-swatch precedent) with fuchsia texts. Node positions in carbon panel unchanged. Revert plan: arrows back to #6b7280 (photosynthesis green #16a34a, respiration blue #3b82f6) after user confirms.
Verified: re-rendered + eyeballed (no crossings, all flows readable); validate:illustrations ✅; validate:illustration-layout ✅. Unit/e2e not run (SVG-only).
Next: user round-4 review → revert ALL #d946ef markers (19 biology files) on confirmation; decide fill-opacity 0.85 chip trial. Then review rounds for chemistry/physics/math/english; English re-map Session 1; deploy investigation. Backlog: DP AA, IGCSE content, design refresh.
Notes: pattern that worked — cycle diagrams read best as perimeter loops: return arrows route around the OUTER margins as elbows and enter the top box's side edges; process arrows flow clockwise; converging arrows (death & waste) never cross if sources are left/right and target is bottom-centre.

---

## 2026-07-29 — Biology illustration review round 2: 6 more fixes

Git HEAD: `1801ac0` (branch `develop`, tree dirty: 6 more biology SVGs on top of round-1 changes)
Done: round-2 visual review fixes (6-agent swarm): bio-body-muscles (Biceps/Triceps chips widened 42→52 / 52→58 — 's' was clipped by border), bio-ecology-1-cycles ("Fossil fuels" box #374151 → #f9fafb; root cause was class fill overriding the text's fill attribute — dark-on-dark), bio-ecology-1-biomes (Taiga trees shortened so their tops clear the labels — no side space existed to move text), bio-health-1-first-defence (Tears chip moved to left of head; leader crosses Skin's leader once — unavoidable geometry, endpoints unambiguous), bio-human-reproduction-1 (foetus-structures box height 95→112, last line no longer clipped), bio-respiration-anaerobic-animals ("lactic acid → glucose" moved below the liver arrow + leader). User: all other round-1 updates confirmed good. Fuchsia `#d946ef` markers still in place across all touched files — do NOT revert until the user confirms round 2.
Verified: all 6 re-rendered + eyeballed; validate:illustrations ✅; validate:illustration-layout ✅ (full tree, 0 issues). Unit/e2e not run (SVG-only).
Next: user round-3 review → revert all `#d946ef` markers on confirmation; decide fill-opacity 0.85 chip trial (bio-ecology-1-adaptations); review rounds for chemistry/physics/math/english. Then English re-map Session 1; deploy investigation. Backlog: DP AA, IGCSE content, design refresh.
Notes: CSS-class fills beat presentation attributes in these SVGs — when a label needs a non-class colour, always use inline style, never fill="".

---

## 2026-07-29 — Biology illustration review round 1: 15 files fixed, fuchsia review markers

Git HEAD: `1801ac0` (branch `develop`, tree dirty: 15 biology SVGs + earlier pH-scale SVG + render script + docs)
Done: user's visual review of biology illustrations flagged 15 issues; fixed via 13-agent swarm + 2 manual follow-ups. Files: bio-body-1-homeostasis (7 labels moved to side margins, were clipped/overlapping), bio-body-muscles (Biceps/Triceps labels → right of panels), bio-body-nephron (Ultrafiltration/Selective-reabsorption clear of purple tubule), bio-cell-1-plant-specialised ("Ro" = "Root hair" chip hidden behind Xylem panel → moved inside its panel; + "Control stomatal opening" chip no longer overlaps "Dead, hollow tube"), bio-cell-diffusion-osmosis ("Membrane" label separated from "Concentrated side"), bio-cell-specialised (RBC sublabel → bottom-right; note: file has ONE RBC panel, not two), bio-classification-1-biodiversity (bee/tree/bottle icons lifted clear of their texts), bio-ecology-1-adaptations (white-fur + padded-feet chips unblocked; TRIAL: chips at fill-opacity 0.85 instead of opaque — user to judge in review), bio-health-1-first-defence ("Ollated airway" mystery = cilia strokes striking through "Ciliated airway" title; inset redrawn legible + caption below drawing), bio-practical-1-data-table (2 labels above table like the anomalous-result label), bio-practical-1-graph-types (bar values consistently above bars, clear of axis titles), bio-reproduction-1-menstrual-cycle (added missing x-axis + legend nudged off "Day 28"), 3× respiration files (Mitochondria/Mitochondrion label below red oval; spelling was already correct).
**REVIEW MARKER CONVENTION (temporary)**: every moved/added element is marked fuchsia `#d946ef` — texts `style="fill:#d946ef"`, chips `style="stroke:#d946ef;stroke-width:1.5"`, new leader/axis lines stroke `#d946ef`. **Revert after the user verifies round 1** (grep `#d946ef` in public/images/biology/). Semantic colour swatches (menstrual legend lines) kept their colours deliberately.
Verified: every fixed file re-rendered and eyeballed (all 15); validate:illustrations ✅; validate:illustration-layout ✅ (full tree, 0 issues). Unit/e2e not run (SVG-only). Previews: `illustration-previews/biology/*.png` (subset re-renders; run `npm run render:illustrations` for a fresh full sheet).
Next: user verifies round-1 fixes via fuchsia markers → then revert markers; continue review rounds for chemistry/physics/math/english if user wants. Then English re-map Session 1; deploy investigation. Backlog: DP AA, IGCSE content, design refresh.
Notes: checker (`diagnose-illustrations.mjs`) is text-vs-text/text-vs-chip only — it does NOT catch text-on-drawing or text-hidden-under-later-rect (the "Ro" case); the visual render pass remains the real gate. Open question for user: adopt fill-opacity 0.85 label chips globally (trial in bio-ecology-1-adaptations)?

---

## 2026-07-29 — pH scale illustration: colour gradient + accuracy fixes

Git HEAD: `1801ac0` (branch `develop`, tree dirty: SVG + new script + docs)
Done: reworked `public/images/chemistry/chem-acids-1-ph-scale.svg` (found in manual testing): (1) main scale + universal-indicator strip now use a smooth 15-stop `linearGradient` (deep red `#b91c1c` → dark purple `#7e22ce`) — was 6 flat zone colours, ends nearly identical; (2) fixed wrong "increasing H⁺ concentration →" arrow (pointed toward alkaline — now points toward pH 0); (3) fixed "acidic"/"alkaline" sublabels hidden behind the indicator strip (table shifted down 30px); (4) "green" chip moved to sit over pH 7 (was over the blue zone). Verified visually via Playwright screenshot before/after.
Also added the illustration-review workflow: `scripts/render-illustrations.mjs` (+ `npm run render:illustrations`, `--subject=<name>` or single-file arg) renders all 304 SVGs to `illustration-previews/<subject>/*.png` + an `index.html` contact sheet (gitignored). Documented in AGENTS.md + ILLUSTRATION_GUIDELINES.md.
Verified: validate:illustrations ✅, validate:illustration-layout ✅ (gradient approach also avoids the smallest-rect pairing pitfall for chips), validate:content ✅, render script run ✅ (304/304 PNGs, spot-checked pH-scale + heart-circulation renders). Unit/e2e not run (SVG + tooling only, no app code touched).
Next: unchanged — English re-map Session 1 (structure), then Session 2 (content); deploy investigation (Vercel auto-deploy + Phase 7 §6 post-deploy checks; AI feedback env-gated). Backlog: DP AA, IGCSE content, design refresh. Optional: full visual sweep of the 304 rendered PNGs for other colour/accuracy issues like the pH one.
Notes: no specialised illustration-review agent exists — `validate:illustrations` (structure) + `validate:illustration-layout` (overlap/overflow via headless Chromium) are the automated checks; `render:illustrations` now covers the visual pass. Layout-checker pitfall: it pairs a label with the smallest rect containing its centre, so label chips must not sit across narrow colour segments — a gradient-filled single rect avoids this.

---

## 2026-07-28 — KS3 English strand re-map: decisions made (no code)

Git HEAD: `1801ac0` (branch `develop`, tree clean except this entry)
Done: investigated the re-map and resolved the open decisions with the user. Current state: 17 KS3 English topics, `stage: ks3` only (no year/strand) → flat "KS3" group on the subject page; maps cleanly onto the 4 UK statutory strands (Reading 8 / Writing 5 / Grammar & Vocabulary 2 / Spoken English 2 — full mapping in conversation; BBC skills dirs available for new content: critical-reading 16, grammar 11, punctuation 10, fiction/non-fiction-writing 8+10, essay-writing 5, reading-poetry 7, spoken-english 5 guides).
**Decisions (user, 2026-07-28):**
1. **Strand model, no year** — add a `strand` field (`reading` | `writing` | `grammar-vocabulary` | `spoken-english`) for KS3 English; subject page groups English by strand; topics stay year-less like science. (Rejected: year-tag everything like math — English skills spiral, would need 3× content.)
2. **Author ~6 new Y8/Y9 progression topics** from BBC skills dirs (Critical Reading, Advanced Grammar, Punctuation, Non-Fiction Writing, Essay Writing, Reading Poetry), own voice per BBC pipeline convention.
3. **8 BBC Shakespeare play-guide dirs stay excluded** (school-text-dependent; `eng-drama-shakespeare` covers the skills generically).
Verified: n/a — analysis + decisions only (facts verified by reading content JSONs, `topic-groups.ts`, revised plan §92/138, `--list-unmapped`).
Next: **English re-map Session 1 — structure**: `strand` in topic schema + `validate:content` (strand ⇒ ks3 english only), re-tag the 17 topics, `topic-groups.ts` groups English KS3 by strand (only when `strand` present — math/science rendering unchanged), CONTENT_STYLE.md + unit tests, all gates. Then **Session 2 — content**: extend BBC curation map for the 6 dirs, staging drafts, author 6 topics (7/12/15 + difficulty tags), registry + gates. Backlog: DP AA, IGCSE content, design refresh. Deploy notes unchanged: Vercel auto-deploy from `develop` is suspect per user (never works from GitHub CI Actions — uninvestigated); AI feedback env-gated until Moonshot key set; Phase 7 §6 post-deploy checks pending a working deploy.
Notes: schema convention to follow — strand grouping must be conditional on the field being present so other subjects are untouched.

---

Git HEAD: `b2949e9` → pushed `0605a6c` (branch `develop`, tree clean)
Done:
1. **Install UX**: `useInstallPrompt` (captures `beforeinstallprompt`, iOS + standalone detection) + `InstallAppButton` on progress page (Chromium prompt flow; iOS shows Share → Add to Home Screen; hidden when installed/not installable).
2. **Update toast** `UpdateToast.tsx`: prompts when a SW update sits in `waiting`; Refresh posts `SKIP_WAITING`, reloads on `controllerchange`. **Bug found via e2e**: reload was ungated — first-install `clients.claim()` fires `controllerchange`, which would have force-reloaded first-time visitors (and raced Playwright's `page.reload` → ERR_ABORTED). Now gated on the user clicking Refresh.
3. **Registration bug found via e2e**: `ServiceWorkerRegistration` waited for window `load`, which fires before hydration in prod — the SW silently never registered. Now registers immediately when `document.readyState === 'complete'`; unit tests updated for both paths.
4. **Content-protection add-on** (plan §8 items 1–2, user-approved): `src/app/robots.ts` (allow-all + disallow for 10 AI-training crawlers), footer copyright line + `/terms` link, static `/terms` page (all-rights-reserved, no-AI-training, IBO/CAIE disclaimer).
5. **Tests**: unit +12 (install button ×6, update toast ×7) + `pwa-sw.test.ts` ×9 (mocked SW env: precache, cache-first, SWR, /api passthrough, /offline fallback, SKIP_WAITING, old-cache cleanup); e2e `pwa.spec.ts` ×5 (prod-only: manifest/icons, SW activation, offline reload, offline Mark-with-AI hidden, install button) + app.spec content-protection ×2.
Verified: Vitest 242/242 ✅, tsc ✅, lint 0 warnings ✅, validate:content ✅, audit:content 0/0 ✅, illustrations + layout ✅, `pwa.spec.ts` prod run 13 passed / 2 skipped (mobile install variants) ✅, full e2e **552 passed** / 21 skipped / 0 failed ✅.
Next: deploy + plan §6 launch checks (verify `sw.js` Cache-Control on Vercel, manual install on iOS Safari + Chromium desktop, Lighthouse PWA audit). Phase 7 complete otherwise. Backlog unchanged: English strand re-map (needs user decision), DP AA, IGCSE content, design refresh. Deploy note unchanged: AI feedback env-gated until Moonshot key set.
Notes: (1) Chromium offline emulation does NOT apply to fetches made by the SW — the /offline-fallback-for-unvisited-route scenario can't be e2e-tested via `context.setOffline`; it lives in `pwa-sw.test.ts` instead. (2) "Install button hidden before prompt" is also unit-only — in a prod build with an active SW, Chromium may fire a real `beforeinstallprompt` at any time. (3) Node's Request constructor rejects `mode: 'navigate'` — patch the getter in tests.

---

Git HEAD: `e6c9249` → pushed `c639505` (branch `develop`, tree clean)
Done:
1. **Manifest + icons**: `src/app/manifest.ts` (standalone, education, brand blue #2563eb); `public/icons/icon.svg` (maskable-safe "IB" monogram) + `scripts/generate-icons.mjs` (Playwright-screenshot PNGs: 192/512/maskable-512/apple-180 — committed, no new deps). Icon verified visually.
2. **Service worker** `public/sw.js` (hand-rolled per plan §3.2): precache `['/', '/offline']`, cache-first `/_next/static` + `/icons`, SWR pages/images, network-only `/api/**`, `/offline` navigation fallback, `CACHE_VERSION` constant, `SKIP_WAITING` message listener ready for Session 2 (no skipWaiting on install).
3. **Offline UX**: `src/app/offline/page.tsx` fallback; `ServiceWorkerRegistration` (prod-only, fail-safe); `useOnlineStatus` + dismissible `OfflineBanner` (sits above mobile bottom nav, resets dismissal when back online). Layout gains `appleWebApp` + light/dark `themeColor`.
4. **Unit tests** ×3 new files (`pwa-*.test.tsx`): registration gating, online-status transitions, banner render/dismiss. 220 total.
Verified: Vitest 220/220 ✅, tsc ✅, lint 0 warnings ✅, validate:content ✅, audit:content 0/0 ✅, illustrations + layout ✅, full e2e **545 passed** / 6 skipped / 1 failed — failure = iPhone SE diagnostics flake, passes standalone re-run (3/3) ✅; unrelated to PWA changes (dev-server run, SW disabled).
Next: Phase 7 Session 2 — install button on progress page (`useInstallPrompt`, iOS Share→Add-to-Home-Screen fallback), update toast (SKIP_WAITING + controllerchange), `tests/e2e/pwa.spec.ts` (prod-build, Chromium SW cases: manifest, activation, offline reload, /offline fallback, Mark-with-AI hidden offline), AGENTS.md convention entry. Post-deploy checks (plan §6): verify sw.js Cache-Control on Vercel, Lighthouse PWA audit. Backlog unchanged: English strand re-map (needs user decision), DP AA, IGCSE content, design refresh. Deploy note unchanged: AI feedback env-gated until Moonshot key set.
Notes: SW inactive in dev/e2e (registration is prod-gated) — e2e SW coverage must use the `E2E_PROD=1` prod-build pattern from `test:e2e:sweep`.

---

## 2026-07-27 — Phase 7 (PWA) implementation plan

Git HEAD: `e6c9249` (branch `develop`, tree dirty: new plan file)
Done: `phase-7-implementation-plan.md` written (2 sessions). Key decisions: hand-rolled `public/sw.js` (no serwist/workbox — runtime caching: cache-first `/_next/static`, SWR pages/images, network-only `/api/**`, `/offline` fallback); manifest via `app/manifest.ts`; icons generated from one maskable-safe SVG via Playwright-screenshot script (no new deps); user-resolved: install button on progress page (passive, no pop-ups), "IB" monogram icon. Site is fully static (all routes `generateStaticParams`), so offline story is strong; AI feedback already degrades (button hides on failed configured-check).
Verified: plan only — facts verified by reading code (no SW/manifest/icons exist today; registry statically bundles all content).
Next: Phase 7 Session 1 — manifest + icons + sw.js + /offline + registration + offline banner + unit tests. Backlog unchanged: English strand re-map (needs user decision), DP AA, IGCSE content, design refresh. Deploy note: AI feedback env-gated until Moonshot key set in Vercel.
Notes: plan §6 launch checks — after deploy verify `sw.js` Cache-Control header on Vercel + Lighthouse PWA audit.

---

## 2026-07-26 — Unit-coverage review + gap-closing batch + coverage gate

Git HEAD: `900d7e3` → pushed `e6c9249` (branch `develop`, tree clean)
Done:
1. **Coverage measured** (`@vitest/coverage-v8`, new dev dep): raw e2e/unit ratio was misleading (546 e2e = ~182 cases × 3 projects vs 190 unit). Real gaps: openai-compatible provider 4%, ProgressContext 0%, runner non-happy paths (fan-out/record-guard/lock), PaperRunnerClient timer expiry.
2. **+17 unit tests (190→207)**: `feedback-openai-compatible.test.ts` ×6 (mocked fetch: request shape, parse, retry-once, double-malformed, non-OK, no-content → provider 100%); `progress-context.test.tsx` ×4 (storage load + loaded flag, 3 record functions → context 85%); `runner-clients.test.tsx` ×5 (diagnostic fan-out aggregation, exam record-once-after-Try-Again, ladder locked/unlocked/fraction); paper-runner ×2 (timer expiry zero-attempt + mid-paper).
3. **Coverage gate**: `npm run test:coverage`; vitest.config per-path thresholds — lib 90/85, components 70/70, context 75/50, api 85/75 (set below measured: 93.6/95/83/77). Page-level components deliberately excluded — e2e owns them (jsdom duplication = maintenance cost, low signal).
Verified: Vitest 207/207 ✅, coverage thresholds pass ✅, tsc ✅, validate:content ✅, audit:content 0/0 ✅, illustrations + layout ✅, full e2e **546 passed** / 6 skipped / 0 failed ✅.
Next: Phase 7 (PWA) or backlog — English strand re-map (needs user decision), DP AA, IGCSE content, design refresh. Deploy note unchanged: AI feedback env-gated until Moonshot key is set in Vercel.
Notes: test lessons — (1) QuizGame seeds shuffle questions, so runner tests must answer by reading the on-screen stem, not position; (2) `userEvent` hangs under `vi.useFakeTimers` — use `fireEvent` in fake-timer tests; (3) module-level mock fns need `mockClear()` in beforeEach (cross-test leakage).

---

Git HEAD: `77f25ab` → pushed `900d7e3` (branch `develop`, tree clean)
Done:
1. **Mastery bars**: subject-page topic rows show thin bar + % from `getRecentAverageScore` (aria-label "Mastery X%"); progress-page subject cards gained a mini Seen/Known donut aggregating all decks in the subject.
2. **Homepage due card**: "N flashcards due for review" (top-3 topics, per-topic counts) deep-linking into `?filter=due` decks.
3. **Hydration bug fixed (caught by new e2e)**: filtered decks (`learning`/`due`) were built during SSR with empty progress and — because of the deliberate deck-stability memo — never rebuilt; real users would have seen "Nothing here". Fix: `loaded` flag on ProgressContext (true after first localStorage load); filtered decks wait for it ('all' mode unaffected).
Verified: `flashcard-progress.spec.ts` 12/12 ✅ (persistence + donut, seeded due/learning filters, due-card deep link, mastery bar), Vitest 190/190 ✅, tsc ✅, validate:content ✅, audit:content 0/0 ✅, illustrations + layout ✅, full e2e **546 passed** / 6 skipped / 0 failed ✅ (one mixed-review iPhone SE timeout flake in the first run — passes standalone and in the confirmation run).
Next: Phase 7 — platform (PWA: offline content, install prompt; accounts/sync explicitly deferred to the future cloud phase). Backlog: English strand re-map (needs user decision), DP AA, IGCSE content, design refresh (parent plan §6 tokens).
Notes: all 6 planned phases now shipped. Deploy state: AI feedback still env-gated (no FEEDBACK_* on Vercel — button hidden) per user's pending Moonshot key decision. Interval ladder `[1,3,7,16,35]` is one constant to tune after real usage (plan §6.3).

---

Git HEAD: `af4a4b0` → pushed `77f25ab` (branch `develop`, tree clean)
Done:
1. **`phase-6-implementation-plan.md`** written (2 sessions; open decisions: no stars for flashcards, learning = explicitly marked, interval ladder tunable).
2. **Storage v2**: `flashcardProgress: Record<cardId, {status, lastReviewed, knownStreak}>` — additive, v1 payloads default cleanly, save stamps v2. Known bumps streak, learning resets; day-streak counts card review, stars stay quiz/exam-only.
3. **`flashcard-scheduler.ts`**: `KNOWN_INTERVALS_DAYS = [1,3,7,16,35]` (capped by streak), `isCardDue` (learning always due; never-seen NOT due), `getCardStats`, `filterDeck` (all/learning/due), `getDueTopics` (descending).
4. **`DualRingDonut`**: pure-SVG dual ring (Seen outer blue / Known inner green), center %, aria label, no chart lib.
5. **Flashcards page**: post-flip self-sort buttons (Still learning amber / I know this green — forward path now requires a judgment); `?filter=learning|due` modes + empty states; completion stats with session known/learning counts + "Review still learning"; header donut; Suspense wrapper for useSearchParams. Deck frozen per session (marking known can't shrink a filtered deck mid-run).
Verified: Vitest 190/190 ✅ (+14: scheduler ×9, storage v2 ×2, donut ×3, version-stamp fix ×1), tsc ✅, validate:content ✅, audit:content 0/0 ✅, illustrations + layout ✅, updated flashcards.spec + full-topic-journey.spec for new UX ✅, full e2e **534 passed** / 6 skipped / 0 failed ✅.
Next: Phase 6 Session 2 (final) — mastery bars on subject-page topic rows + progress-page subjects, homepage "Flashcards due" card with deep links (`?filter=due`), e2e (self-sort flow, filters, due card via seeded storage, mastery bar), docs.
Notes: two existing e2e specs used the old Next/Finish flashcard nav — updated to flip + "I know this". `deck` useMemo deliberately excludes flashcardProgress from deps (session stability) with an eslint-disable note.

---

Git HEAD: `84245fe` → pushed `af4a4b0` (branch `develop`, tree clean)
Done:
1. **Runner UI**: "Mark with AI" button in PaperRunnerClient mark stage — hidden unless `GET /api/feedback` reports configured; loading state; on success ticks pre-fill from `perPoint`, per-point comments under each checklist row, overall feedback banner (purple); 429 → "marker is busy", other errors → "unavailable, mark yourself"; students can override ticks (self-marking stays source of truth). AI state resets per question / on retry.
2. **E2E** (`tests/e2e/ai-feedback.spec.ts`, 15/15): webServer env `FEEDBACK_PROVIDER=dummy` + `FEEDBACK_TEST_MODE=1` in playwright.config; per-case injection via `page.route` POST-body rewrite + `route.fetch` (tests hit the REAL route). Cases: default dummy, injected mark pattern + student override, malformed injection → banner, 429 handling, unconfigured degradation.
3. **Docs**: `docs/ai-feedback.md` (providers, env table, zero-token local dev, curl + production-repro workflow, test commands, Vercel rollout incl. Moonshot open-platform key guidance + per-instance rate-limit caveat, contract); AGENTS.md — dummy-provider testing mindset is now a standing convention.
Verified: Vitest 176/176 ✅, tsc ✅, validate:content ✅, audit:content 0/0 ✅, illustrations + layout ✅, ai-feedback spec 15/15 ✅, full e2e **534 passed** / 6 skipped / 0 failed ✅.
Next: Phase 6 — progress analytics & flashcard upgrade (dual-ring donut, per-topic mastery from quiz history, flashcard self-sorting feeding Known ring, spaced repetition). Backlog: English strand re-map (needs user decision), DP AA, PWA, IGCSE content. **Deploy note**: production currently runs with NO FEEDBACK_* env → AI button hidden; add the Vercel env vars per docs/ai-feedback.md to go live.
Notes: injection is dummy+test-mode only, production logs a warning if test mode is ever on. Live contract test still unused (needs a real key): `FEEDBACK_LIVE=1 FEEDBACK_API_KEY=... npx vitest run --config vitest.live.config.ts`.

---

Git HEAD: `c2ea83c` → pushed `84245fe` (branch `develop`, tree clean)
Done:
1. **`phase-5-implementation-plan.md`** (user-guided): provider abstraction with standing testing mindset — unit tests mock, e2e/local use a **Dummy provider with default + per-test injected responses** (injection path doubles as production-issue reproduction); Kimi token guidance: dedicated Moonshot open-platform key (NOT a CLI subscription credential), server-side env only, rate limits + budget alerts, deploy with no key first.
2. **`src/lib/feedback/`**: zod contract (answer ≤2000 chars, ≤10 marks); `DummyFeedbackProvider` (default all-awarded + `FEEDBACK_DUMMY_RESPONSE` override); `OpenAICompatibleProvider` (plain fetch, JSON mode, temp 0, 30s timeout, one retry on malformed output); env-switch factory.
3. **`/api/feedback`**: GET (configured check, no key leak) + POST (zod → per-IP sliding-window rate limit, env-tunable, per-instance caveat documented → provider → same zod schema for real AND injected results → **marks recomputed server-side**). `_testResponse` honored only when `FEEDBACK_PROVIDER=dummy` + `FEEDBACK_TEST_MODE=1` (+ production warning log). 400/429/501/502 semantics.
4. **Tests**: 13 unit (route via real env-wiring, unique IP per test for rate-limit isolation; dummy provider). Live contract test `tests/live/` + `vitest.live.config.ts` (opt-in: `FEEDBACK_LIVE=1 FEEDBACK_API_KEY=... npx vitest run --config vitest.live.config.ts`).
Verified: Vitest 176/176 ✅ (+13), tsc ✅, validate/audit/illustrations ✅, curl smoke on dev server (GET configured, dummy default, injection with marks-recompute) ✅, full e2e **519 passed** / 6 skipped / 0 failed ✅.
Next: Phase 5 Session 2 — PaperRunnerClient "Mark with AI" (configured check via GET, tick pre-fill, per-point comments, loading/error states), e2e (default dummy / injected patterns / malformed / 429 / unconfigured-degradation), `docs/ai-feedback.md` (env, Vercel, Moonshot key, prod-repro workflow), AGENTS.md mindset entry.
Notes: **dev-server lesson**: `kill` on `npx next dev` only kills the wrapper — orphaned `next-server` kept running, fought Playwright's server over `.next`, corrupted a manifest JSON (154 identical JSON.parse failures). Kill by process group / `pkill -f "next dev --port N"`; `rm -rf .next` fixes the corruption. Rate-limit consts are read per-request (not module-level) so tests can stub env.

---

Git HEAD: `5ac6c4e` → pushed `c2ea83c` (branch `develop`, tree clean)
Done:
1. **Cross-links**: every /exams course card now links to its free-response set(s) via `getPapersForCourse` (purple accent matching /papers) alongside the ladder link.
2. **Docs**: CONTENT_STYLE.md "Practice papers" section (papers tree, exactly-20-marks rule, M1/A1/B1 markscheme style with independently-awardable points, original-questions legal constraint, non-calc, English stimulus rules); AGENTS.md conventions (papers tree, `courses.ts` as course-grouping source, registry regen covers papers, difficulty tags required for FR too).
Verified: exams spec 12/12 ✅ (incl. new cross-link test ×3 projects), Vitest 163/163 ✅, tsc ✅, generate:registry (8 papers) ✅, validate:content ✅, audit:content 0/0 ✅, illustrations + layout ✅, full e2e **519 passed** / 6 skipped / 0 failed ✅.
Next: Phase 5 — AI feedback (user-approved API route): `app/api/feedback/route.ts` serverless, sends student free-response + markscheme points to an LLM, returns marks + feedback; rate-limited, key in env (never client-side), graceful degradation to self-marking. The PaperRunnerClient already keeps the `{questionId, studentAnswer, ticks}` payload shape. Backlog: English strand re-map (needs user decision), DP AA, PWA, per-question history (Phase 6).
Notes: Phase 4 complete per plan (schema/pipeline/pilot, 8 sets authored+verified, integration/docs). "Mark with AI" slots into the runner's mark stage — pre-fills the checklist instead of replacing self-marking.

---

Git HEAD: `c9f9360` → pushed `5ac6c4e` (branch `develop`, tree clean)
Done:
1. **7 sets authored** (swarm, one per remaining course): math-y8 (8q/30min), math-y9 (9q/30min), math-dp-ai (9q/35min), eng-ks3 (8q/25min, 2 original stimulus passages + original stanza), bio-ks3 (8q/25min), chem-ks3 (7q/25min), phys-ks3 (8q/25min). All: 100% original questions, exactly 20 marks, M1/A1/B1 markschemes, easy→hard ramp (~30/40/30), non-calculator, ≥5 distinct topics per set.
2. **Independent verification agent** re-derived every hard + first-medium question per set and skimmed the rest: **all 7 PASS** — no wrong answers, markscheme↔model consistent, no phantom quotations (English quotes verified verbatim), all non-calc. Nit noted: eng q5 "needled" as personification — defensible at KS3, no change.
3. **Registry**: 8 papers. validate:content + audit:content 0/0.
4. **E2e spec fix** (own bug): `Practice Set 1` link locator matched 8 elements once all sets shared the title — scoped by href; added assertion that all 8 sets are listed.
Verified: Vitest 163/163 ✅, tsc ✅, validate:content ✅, audit:content 0/0 ✅, illustrations + layout ✅, full e2e **516 passed** / 6 skipped / 0 failed ✅ (after spec fix re-run).
Next: Phase 4 Session 3 (final) — cross-links from /exams course cards to paper sets, CONTENT_STYLE.md (markscheme style + papers tree) + AGENTS.md (papers conventions) docs, final gates. Then Phase 5 — AI feedback (API route, mark with LLM, graceful fallback to self-marking).
Notes: e2e lesson — shared titles across sets break role-based locators; scope by href for set links. math-dp-ai set is non-calc practice despite real AI papers allowing GDC (documented caveat, plan §1).

---

Git HEAD: `b885dac` → pushed `c9f9360` (branch `develop`, tree clean)
Done:
1. **Schema/pipeline**: `freeResponseQuestionSchema` (zod `.refine`: markscheme.length === marks) + `paperSchema` (`<courseId>-set-<n>` id regex, ≥5 questions); papers tree at `src/content/data/papers/<courseId>/`; registry gains `getAllPapers`/`getPapersForCourse`/`getPaper`; validate-content (courseId↔folder, known course via COURSES, `calculator:true` rejected per non-calc policy); audit-content (`paper_quality` min: modelAnswer ≥40 chars, point ≥8 chars; LaTeX checks on stems/points/model answers; missing_difficulty; global duplicate IDs now span topics AND papers).
2. **Pilot set** `math-y7-set-1`: 8 original questions, 20 marks, easy→hard ramp, M1/A1/B1 markscheme style (fixed own `\pounds` style violation — currency is plain-text £ outside math).
3. **Self-marking runner** (`PaperRunnerClient`): textarea answer → model answer reveal → tickable markscheme checklist → per-question tally → results (marks/%/stars) recorded into `examResults` (examId = paper.id). Overall countdown + auto-finish (unticked = 0). Outcomes kept as `{questionId, studentAnswer, ticks}` — the Phase 5 AI-marking payload shape. Routes: `/papers` index (reuses exams `PaperScore`) + `/papers/[courseId]/[setId]`; progress-page CTA. `orderQuestionsByDifficulty` generalized to any difficulty-tagged item; difficulty chip classes extracted to `src/components/difficulty-chip.ts`.
Verified: Vitest 163/163 ✅ (+8: paper schema ×7, runner self-mark flow ×1), `papers.spec.ts` 9/9 ✅ (index, full 20/20 self-marked run → Best: 100%, CTA), tsc ✅, validate:content ✅, audit:content 0/0 ✅, illustrations + layout ✅, full e2e **516 passed** / 6 skipped / 0 failed ✅.
Next: 1) Phase 4 Session 2 — authoring swarm: 7 remaining sets (math-y8, math-y9, math-dp-ai, eng/bio/chem/phys-ks3), 6–10 original questions ~20 marks each, spot-check answers/markschemes. 2) Session 3 — cross-links from /exams, docs (CONTENT_STYLE.md markscheme style, AGENTS.md papers tree), full gates.
Notes: jsdom framer-motion Proxy mock remounts nodes per render — tests must re-query elements after each interaction (bit me twice in paper-runner.test.tsx). Runner unit test mocks `@/context/ProgressContext` for the recordExam spy — pattern reusable.

---

Git HEAD: `0eb737f` (branch `develop`, tree clean after this entry's commit)
Done: **`phase-4-implementation-plan.md`** written and user-approved direction pending. Design: new `src/content/data/papers/<courseId>/<set-id>.json` content tree (freeResponse questions: `{ stem, marks, markscheme[], modelAnswer, difficulty? }`, marks === markscheme.length); M1/A1/B1 markscheme style; self-marking checklist UI (new PaperRunnerClient, NOT QuizGame); results reuse `examResults`; non-calculator policy; Phase-5 AI-mark hook by design (runner keeps `{questionId, studentAnswer, ticks}`). 3 sessions: (1) schema/pipeline/pilot math-y7-set-1/runner, (2) authoring swarm for 7 remaining sets, (3) index/cross-links/docs.
Verified: plan only — no code changes; gates not applicable (last full run: Vitest 155/155, e2e 507 passed at Phase 3 close).
Next: 1) Phase 4 Session 1 (see plan §4): schema (`paperSchema` in schema.ts/types.ts), registry+validate+audit papers passes, hand-author pilot set, `/papers` routes + self-marking runner, tests. Backlog unchanged: English strand re-map (needs user decision), DP AA, PWA, per-question history (Phase 6).
Notes: FR questions must NOT enter the MC `questions` array (QuizGame expects choices/correctIndex). One set per course in v1 (8 sets, 6–10 questions, ~20 marks each). Original questions only — never copied from real papers (legal constraint, parent plan §7).

---

Git HEAD: `1efff9f` → pushed `0eb737f` (branch `develop`, tree clean)
Done:
1. **Ladder overview** `/exams/[courseId]/ladder`: 5 levels with live unlock states from `ladderProgress` (L1 always open; locked levels show Lock icon + "Score ≥60% on Level N−1"); best-score badges with green check at passing levels.
2. **Level runner** `/exams/[courseId]/ladder/[level]`: deterministic non-calc 10q sets, no timer, `recordLadder(courseId, level, score)` (best kept), direct-URL guard for locked levels. Static params for all 40 course×level combos.
3. **Index integration**: every /exams course card links to its ladder.
Verified: `ladder.spec.ts` 15/15 ✅ (fresh-profile locks, full run → best score, addInitScript-seeded unlock flow, locked-level guard, index link), Vitest 155/155 ✅, tsc ✅, validate:content ✅, audit 0/0 ✅, illustrations + layout ✅, full e2e **507 passed** / 6 skipped / 0 failed ✅.
Next: Phase 4 — free-response + worked solutions (`freeResponse` question type with markscheme points + self-marking checklist UI; original past-paper-style sets). Backlog: English strand re-map (needs user decision), DP AA, PWA, per-question history (Phase 6).
Notes: Phase 3 complete per plan (mocks + ladder + storage v1). Predicted/refreshed mocks deliberately out (parent plan nice-to-have). Ladder/exam results stay out of weak areas by design; e2e seeds storage via `page.addInitScript` for unlock tests — pattern reusable for progress-dependent e2e.

---

Git HEAD: `1627076` → pushed `1efff9f` (branch `develop`, tree clean)
Done:
1. **QuizGame `timerMode='overall'`**: single whole-quiz countdown (mm:ss, "Exam time remaining"), never resets per question; on expiry all unanswered questions → `onQuestionResult(id, false)` + auto-complete. Per-question mode default/unchanged; topic quizzes unaffected.
2. **Routes**: `/exams` index — 8 course cards, 12 paper links (math ×2, others ×1), live `Best: X% · N attempts` badges via client `PaperScore` reading context. `/exams/[courseId]/[paperId]` runner — deterministic sets (static params, SSR-safe), overall timer at paper duration, records `ExamResult` incl. `secondsUsed`, retake-guarded (`recorded` ref).
3. **CTA**: Mock Exams button on /progress Practice card.
Verified: Vitest 155/155 ✅ (+2: mm:ss display, fake-timer expiry auto-complete), `exams.spec.ts` 9/9 ✅ (index 12 papers, full 20q timed run → Best badge, progress CTA), tsc ✅, validate:content ✅, audit 0/0 ✅, illustrations + layout ✅, full e2e **492 passed** / 6 skipped / 0 failed ✅.
Next: 1) Phase 3 Session 3 (final) — revision ladder UI: `/exams/[courseId]/ladder` overview (unlock states) + `ladder/[level]` runner, e2e unlock flow, docs; then Phase 3 complete. Backlog: English strand re-map (needs user decision), DP AA, PWA.
Notes: Try-Again resets the overall timer correctly (state reset already covers timeLeft). Exam results intentionally do NOT feed weak areas (aggregate scores aren't topic-level signals) — diagnostics own that role.

---

Git HEAD: `13e6846` (branch `develop`; Phase 3 changes uncommitted at entry time)
Done:
1. **`phase-3-implementation-plan.md`** written; user decision: **all mocks non-calculator** (sampler excludes `calculator: true`; paper variants split by difficulty lean instead; DP-AI caveat recorded — real AI papers allow GDC).
2. **`src/lib/courses.ts`**: 8 course predicates extracted from diagnostics.ts (shared by diagnostics/exams/ladder).
3. **`src/lib/question-sets.ts`**: generalized the seeded topic-spread builder (targets/seed/excludeCalculator params); `diagnostics.ts` delegates with identical seeds — byte-identical output (existing diagnostics tests + e2e confirm).
4. **Storage v1**: progress-store gains `version` (stamped on save), `examResults[]`, `ladderProgress{}` — all additive/optional, legacy payloads load with defaults (tested). `recordExamResult`/`recordLadderResult` share a rewards helper (stars + streak) with quiz attempts; neither touches `topicProgress` (no weak-area pollution).
5. **`src/lib/exams.ts`**: paper defs — KS3 math P1 5E/9M/6H + P2 3E/8M/9H (20q/30min), science+eng P1 5/9/6 (20q/25min), DP-AI P1 6/10/4 (30min) + P2 3/8/9 (35min). **`src/lib/ladder.ts`**: 5 levels ×10q ramping 6E/3M/1H → 1E/3M/6H, unlock at ≥60% best score.
Verified: Vitest 153/153 ✅ (+27: question-sets ×6, exams ×9, ladder ×9, progress-store ×3), tsc clean (fixed one pre-existing delete-on-required error in audit-content.test.ts), validate:content ✅, audit 0/0 ✅, illustrations + layout ✅, diagnostics e2e 9/9 ✅ (refactor regression check). Full e2e deferred to Session 2 (no UI changes this session).
Next: 1) Phase 3 Session 2 — QuizGame overall-timer mode + auto-submit, `/exams` index + `/exams/[courseId]/[paperId]` runner with result recording, progress-page CTA, e2e. 2) Session 3 — ladder UI + unlock, e2e, docs.
Notes: `structuredClone` now used in progress-store load/save (Node ≥17 / all modern browsers — fine). Plan §6.2 retake policy still open (deterministic sets v1; "new set" button is a cheap later add).

---

Git HEAD: `f8c63b7` (branch `develop`; Session 4 changes uncommitted at entry time)
Done:
1. **Stratified mixed review**: `stratifiedSample` in `quiz-utils.ts` (accessor-based, untagged = medium, short bands backfilled from leftovers); `mixed-review.ts` now samples 3 easy / 4 medium / 3 hard in both weak and random modes.
2. **Diagnostics**: `src/lib/diagnostics.ts` — 8 course groupings (math-y7/y8/y9, math-dp-ai, eng/bio/chem/phys-ks3); deterministic seeded builder: 15 questions, band targets 4/7/4, ≤1 question per topic (rotating per-round band priority — first attempt only hit 7 topics, caught by unit test). Routes: `/diagnostics` index (server, 8 cards) + `/diagnostics/[courseId]` runner (static params, reuses QuizGame, no timer).
3. **Result fan-out**: new optional `QuizGame.onQuestionResult(questionId, correct)`; runner records one attempt per touched topic via existing `recordAttempt` → weak areas seeded immediately, **no storage migration**.
4. **CTAs**: homepage cold-start card (shown when no weak areas) + Diagnostics button on /progress Practice card.
5. **Docs**: CONTENT_STYLE.md — difficulty/calculator tag rubric (moved from plan §3.1) + JSON backslash-escaping rule (`\\times` never `\times`); plan §6.3 resolved (cap 15, topic spread, deterministic sets).
Verified: Vitest 126/126 ✅ (+13: stratified ×4, diagnostics ×8, mixed-review bands ×1), `diagnostics.spec.ts` 9/9 ✅ (index, CTA, full run → Needs Practice), full e2e **483 passed** / 6 skipped / 0 failed ✅, validate:content ✅, audit:content 0/0 ✅, illustrations + layout ✅.
Next: 1) Commit + push Session 4 (user confirmation pending). 2) Phase 3 — practice exams (timed mocks per course, P1-non-calc/P2-calc samplers — the calculator tags are ready). Backlog: English strand re-map (needs user decision), DP AA, PWA, per-question history (Phase 6).
Notes: Diagnostic sets are deterministic per course (retake = same set; reshuffle-on-retake is a later nicety). Per-topic diagnostic attempts are 1-question each — 0/1 or 1/1 scores, which is what seeds weak/strong instantly; stars accrue per attempt (up to 3 per topic) — accepted design, revisit if it inflates. Retake guard: `recorded.current` ref prevents double-recording on Try Again.

---

Git HEAD: `4e74918` (branch `develop`; Session 3 changes uncommitted at entry time)
Done:
1. **`src/lib/quiz-utils.ts`** (new): `seededShuffle`/`hashString` moved out of QuizGame; `orderQuestionsByDifficulty` (band sort easy→medium→hard, deterministic intra-band shuffle, untagged = medium); `filterQuestionsByDifficulty`; `parseDifficultyFilter`.
2. **Badges** (`QuizGame.tsx`): difficulty chip (easy=green/medium=amber/hard=red, stage-chip style) + blue Calculator chip (lucide) in the question-card header. Shows in mixed review too (same component).
3. **Filter + ordering** (`QuizPageClient.tsx`): chip row All/Easy/Medium/Hard with counts, `?difficulty=` param (linkable, `?mode=weak` precedent), questions pre-ordered easy→hard (no shuffleSeed — SSR-safe), `key={difficulty}` remount on switch. Quiz `page.tsx` wrapped in Suspense (useSearchParams requirement).
Verified: Vitest 113/113 ✅ (+13: quiz-utils ×11, badges ×2), new `tests/e2e/quiz-difficulty.spec.ts` 12/12 ✅, full e2e **474 passed** / 6 skipped / 0 failed ✅, validate:content ✅, audit:content 0/0 ✅, illustrations + layout ✅.
Next: 1) Commit + push Session 3 (user confirmation pending). 2) Phase 2 Session 4 — stratified mixed review sampling (3/4/3), diagnostics (`src/lib/diagnostics.ts`, `/diagnostics` routes, 8 course groupings, results fan out to per-topic attempts), homepage/progress CTAs, CONTENT_STYLE.md tag-rubric docs. Backlog unchanged (English strand re-map needs user decision, DP AA, PWA).
Notes: `?difficulty=hard` e2e pins math-yr7-calculations to Hard (3) — update that spec if the topic's distribution ever changes. Filtered quiz attempts record normally against the topic (by design).

---

Git HEAD: `b144186` (branch `develop`; Session 2 changes uncommitted at entry time)
Done:
1. **Swarm tagging complete** (9 batches, 126 topics, 2 resume rounds after a 403 quota pause mid-run): 1,925 `difficulty` + 92 `calculator` keys added. Global 640 easy (32%) / 852 medium (43%) / 478 hard (24%); every topic ≥3 easy / ≥3 hard. Rubric from plan §3.1 used verbatim.
2. **Verification**: mechanical diff check CLEAN (only tag keys; all removed lines restored verbatim + trailing comma); 12-question random spot-check defensible; per-batch distribution tables in swarm reports.
3. **Pre-existing bug fixed**: 467 corrupted LaTeX escapes in 11 math files (`\times`/`\text`/`\theta`/`\tan`/`\to`/`\neq` written single-backslashed → JSON `\t` parsed as literal tab, rendering "imes"/"heta"…). Predates the swarm (proven by tags-only diff). All fixed; control-char scan now clean. Files: 6 math-dp-ai (trig 186, quadratics 56, sequences 58, integration 36, probability 34, differentiation 26), yr7-algebraic-expressions, yr7-nets-3d-shapes, yr8-pythagoras, yr8-standard-form, yr8-transformations.
4. Plan §3.1 calculator note corrected: **AI allows a GDC on all papers** (P1-non-calc is AA, not AI) — swarm prompt already applied this.
Verified: `generate:registry` ✅, `validate:content` ✅, `audit:content` **0/0** ✅ (was 126 warnings pre-tagging), `validate:illustrations` + layout ✅, Vitest 100/100 ✅, e2e 462 passed / 6 skipped / 0 failed ✅.
Next: 1) Commit + push Session 2 (user confirmation pending at entry time). 2) Phase 2 Session 3 — quiz UI: badges, easy→hard ordering, difficulty filter. 3) Session 4 — stratified mixed review + diagnostics. Backlog unchanged (English strand re-map needs user decision, DP AA, PWA).
Notes: Thin-but-honest hard bands flagged by agents (future harder-question candidates, NOT tagging errors): eng-speaking-1, chem-organic-1, math-dp-ai-voronoi-diagrams, math-dp-ai-graph-theory. Several DP files have 20 questions (not 15) — audit's 15-standard is a target, min is 5. Swarm used insertion scripts instead of 1,925 Edit calls — allowed; parent-side diff check is the real gate.

---

Git HEAD: `66256c2` (branch `develop`; Phase 2 changes uncommitted at entry time)
Done:
1. **`phase-2-implementation-plan.md`** written (4 sessions; verified current state: 129 topics / 1,970 questions, no per-question history, mixed review = uniform random).
2. **Schema + types**: optional `difficulty` ('easy'|'medium'|'hard') + `calculator` (bool, math-only) on questions (`schema.ts`, `types.ts` — zod-optional so untagged legacy JSON still parses).
3. **Validators**: `validate-content.ts` — calculator ⇒ math rule (script refactored to `require.main` guard + exported `checkStageConsistency` for testability). `audit-content.ts` — `missing_difficulty` (one aggregated warning per topic) + `difficulty_distribution` (≥3 easy / ≥3 hard, checked only once fully tagged).
4. **Pilot tagged by hand** (rubric nailed): math-yr9-surds 4/8/3, bio-cell-1 9/3/3, eng-spelling-1 11/1/3 — all meet ≥3/≥3 without forcing. Rubric (now in plan §3.1): relative to topic level; scenario prediction = hard band for recall-heavy subjects.
Verified: `generate:registry` ✅, `validate:content` ✅, `audit:content` = **expected red** (126 warnings = exactly the 126 untagged topics, pilot 3 clean) ✅, Vitest 100/100 ✅ (+10 new: schema tags, audit rules, calculator rule).
Next: 1) Phase 2 Session 2 — swarm-tag the remaining 126 topics (rubric in plan §3.1 quoted verbatim; diff-check tags-only; audit must go green). 2) Session 3 — quiz UI badges/ordering/filter. 3) Session 4 — stratified mixed review + diagnostics. Other backlog unchanged (English strand re-map needs user decision, DP AA, PWA).
Notes: open questions 1–2 in the plan resolved by the pilot; diagnostic length cap deferred to Session 4. e2e not run (no UI changes yet).

---

Git HEAD: `05a386a` (branch `develop`; content commit pushed, poetry-writing changes uncommitted at entry time)
Done:
1. **Pushed `05a386a`**: 9 authored topics + registry + test-count fix.
2. **Coverage analysis** (all 69 unmapped BBC dirs × existing 128 topics): BBC KS3 corpus is **exhausted for net-new topics** in the 5-subject scope. Y9 math gap list from the plan is fully covered (6 new + 7 `-myp` = 13 Y9 topics); all bio/chem/phys BBC dirs map onto existing topics (human-impact is inside bio-ecology-1; materials/polymers inside chem-organic-1); remaining maths dirs match Y7/Y8 topics; English play guides (8 Shakespeare dirs) deliberately not mapped (school-text-dependent, outside the strand-based plan). Remaining BBC value = **enrichment reference** for existing topics when they're revisited.
3. **eng-poetry-writing-1** added (map + staging + authored): writer's-craft complement to eng-poetry-1 (analysis) — ideas, choosing form, drafting, imagery/sound as choices, line breaks, redrafting. 7/12/15.
Verified: `generate:registry` (129 topics) ✅, `validate:content` ✅, `audit:content` 0/0 ✅, Vitest 90/90 ✅ (english count 16→17). e2e not re-run (single prose topic; e2e was green on the 9-topic batch).
Next: 1) Phase 2 — difficulty/calculator tags + diagnostic tests (per revised plan). 2) KS3 English strand re-map (needs user decision on Y8/Y9 progression structure). 3) Optional: BBC enrichment pass on existing topics when revisited. 4) Backlog: DP AA, PWA.
Notes: uncommitted now: eng-poetry-writing-1.json, registry.ts, test counts, curation map, this entry. IGCSE tracks are unaffected by BBC KS3 content (different syllabus) — they need syllabus-sourced authoring, not the scraper.

---

## 2026-07-23 — Phase 1.5 authoring pass: 9 BBC-referenced topics authored, all gates green

Git HEAD: `acd08dd` (branch `develop`; pushed acd08dd earlier this session, content changes uncommitted at entry time)
Done:
1. **Committed + pushed** scraper/converter work as `acd08dd` (tools/data stays gitignored — copyrighted reference material).
2. **Authored 9 topics** from staging drafts (pilot + 8 parallel): math-yr9-error-intervals, math-yr9-quadratic-graphs, math-yr9-quadratic-expressions, math-yr9-standard-form, math-yr9-surds, math-yr9-3d-geometry, chem-working-scientifically-1, phys-working-scientifically-1, eng-spelling-1. All 7 notes / 12 flashcards / 15 questions, BBC text used as reference only (rewritten in our voice), no illustrations this pass. KS3 maths now has its first 6 Y9-tagged topics.
3. **Test fix**: `tests/unit/content-registry.test.ts` EXPECTED_TOPIC_COUNTS updated (math 68→74, chemistry 11→12, english 15→16, physics 12→13).
Verified: `generate:registry` (128 topics) ✅, `validate:content` ✅, `audit:content` 0/0 ✅, `validate:illustrations` ✅, `validate:illustration-layout` ✅, Vitest 90/90 ✅, e2e 462 passed / 6 skipped / 0 failed ✅. Random answer spot-check across all 8 swarm-authored topics: all correct.
Next: 1) Grow the curation map (`node tools/scripts/convert-bbc-to-topics.mjs --list-unmapped` — maths 23, english 20, biology 8, chemistry 10, physics 8 unmapped dirs; English re-map needs strand-level decisions first). 2) Remaining Y9 math ~10 topics per plan. 3) Existing backlog (Phase 2 difficulty/calculator tags, DP AA, PWA).
Notes: Chem/phys working-scientifically staging drafts look identical in counts but ARE distinct content (verified). math-yr9-surds/quadratic-* staging was thin — those topics were authored mostly from curriculum knowledge with BBC as a coverage check. `eng-spelling-1` explanations avoid eng-grammar-1's repeat-the-stem habit (audit-clean).

---

## 2026-07-23 — Phase 1.5 step 3: converter + curation map built, 9 staging drafts generated

Git HEAD: `5a9a3fe` (branch `develop`, tree dirty — tools/ scripts + staging)
Done:
1. **`tools/scripts/bbc-curation-map.json`** — seeded with 9 NET-NEW entries (verified against existing 117 topics): 6× Y9 math (quadratic-graphs, quadratic-expressions, standard-form, error-intervals, surds, 3d-geometry), chem/phys-working-scientifically-1, eng-spelling-1. Deliberately skipped: bio working-scientifically (covered by bio-practical-1), simultaneous/inequalities/trig (covered by Y9-confirmed `-myp` topics), eng punctuation/grammar (covered by eng-grammar-1).
2. **`tools/scripts/convert-bbc-to-topics.mjs`** — map-driven converter: validates entries (id prefix, subjectId, stage/year, source dirs, collision with existing app topics → skip unless `--force`); aggregates guides per entry (optional `guides`/`excludeGuides` filters); cleans text (show/hide toggle headings → "Worked example", `∙` decimal bullet → `.`, sentence-boundary spacing fixes); renders blocks → markdown; writes reference drafts to `tools/data/_staging/<subjectId>/<id>.json` with `status: "reference-draft"` + source URLs. Flags: `--only`, `--map`, `--force`, `--list-unmapped`. npm scripts: `convert:bbc`, `convert:bbc:unmapped` (tools/).
3. Ran it: 9/9 entries converted (44 guides consumed). Artifact sweep after cleaning: 1 residual (missing period in BBC source text — unfixable by regex, harmless for reference).
Verified: `node --check` ✅, full run 9/9 ✅, `--only`/`--list-unmapped` flags ✅, staging content spot-checked (maths worked examples clean, chem/phys WS drafts confirmed distinct content despite identical section counts).
Next: Authoring pass — rewrite the 9 staging drafts into real topic JSONs in our own voice (7 notes/12 flashcards/15 questions), then `generate:registry` + all quality gates. Grow the curation map afterwards (`--list-unmapped` shows remaining dirs; English needs strand-level decisions, maths Y9 ~10 more topics per plan).
Notes: staging files are NOT publishable — they contain BBC reference text. `AGENTS.md` conventions updated with the pipeline rule. `--list-unmapped` output is the queue for expanding the map (biology has 8 unmapped dirs, english 20, maths 23, chemistry 10, physics 8).

---

## 2026-07-23 — Phase 1.5 step 1-2: tools/data curated, scraper fixed + chem/phys scraped

Git HEAD: `5a9a3fe` (branch `develop`, tree dirty — scraper fixes + tools/data changes)
Done:
1. **Curation**: 6 out-of-scope subjects moved to `tools/data/_archive/` (history, geography, religious-studies, computer-science, french, spanish). Deleted junk from in-scope subjects: `topics/` collection-page files (maths 28, english 16 — all verified empty), 68 `play-*` game files, 18 empty-section files. Remaining: maths 148, english 145, biology 86.
2. **Scraper fixes** (`tools/scripts/scrape-bbc-ks3.mjs`): (a) paragraph-duplication bug — tree-walker now skips children of expanded container divs + stops at next heading, plus per-section dedupe safety net; (b) 404 guard on topic resolution (regex must tolerate BBC's curly apostrophe "couldn’t"); (c) KNOWN_TOPIC_MAP now beats the DOM-derived topic map; (d) resolveTopicPages returns real counts (mis-accounting fixed); (e) game links dropped at discovery (`/^play\b/` or `game -` in title); (f) `_summary.json`/`_url-map.json` now merge cumulatively across runs; (g) revision sub-page catch logs instead of silence; (h) `archived: true` flag on the 6 out-of-scope subjects — excluded from default runs, still scrapable via `--subject`.
3. **Chem/phys added + scraped**: chemistry `znxtyrd`, physics `zh2xsbk` (IDs verified against live KS3 subjects page). Full run: chemistry 69/69, physics 81/81, 0 errors, **0 duplicated-paragraph files** (dedupe fix confirmed). Post-clean: 147 new files; physics topics incl. forces-and-movement 16, waves 15, electricity 11, working-scientifically 11; chemistry incl. chemical-reactions 12, working-scientifically 11, atoms/elements 8.
Verified: `node --check` ✅, chemistry dry-run (69 guides/14 topics) ✅, full scrape 0 errors ✅, on-disk audit (empty/dup counts) ✅. Correction to earlier review: "title overwritten by link text" was NOT a bug — spread order in the output object favors the scraped h1; verified real files have correct titles.
Next: Build `tools/scripts/convert-bbc-to-topics.mjs` (curation mapping BBC topicSlug → app topic ID; targets: Y9 math ~16, KS3 English +~6, Working Scientifically). Corpus now 526 in-scope guides (maths 148, english 145, biology 86, chemistry 68, physics 79).
Notes: Deleted 3 stragglers post-scrape (2 "Science game - Atomic Labs", 1 stale-404 `zyn3b9q` acids-and-bases). `_summary.json` guideCount = discovery counts (pre-cleanup). KNOWN_TOPIC_MAP has no chem/phys entries — auto-resolution via topic-page visits worked fine, but spot-check topic names before converting.

---

## 2026-07-23 — BBC scraper/data review; Phase 1.5 pipeline added to revised plan

Git HEAD: `5a9a3fe` (branch `develop`, tree clean → plan edited this session)
Done: Reviewed `tools/scripts/scrape-bbc-ks3.mjs` + all 822 scraped guides vs `revised-implementation-plan.md`. Measured: `quiz`/`keyPoints` empty in 822/822 files; 146 zero-section files; paragraph-duplication bug (all 32 CS files, 10–23% of french/spanish/geography); scraped-h1 overwritten by link text (scraper line 750); `_summary`/`_url-map` per-run only. User decisions: (1) BBC text = **reference only**, notes rewritten in our voice; (2) **keep 5-subject scope** — archive history/geography/RS/CS/french/spanish, add chemistry+physics to scraper; (3) plan updated. Added **Phase 1.5 — BBC-sourced KS3 content pipeline** to `revised-implementation-plan.md` §5 (curate → fix/extend scraper → `convert-bbc-to-topics.mjs` with curation mapping, net-new IDs only).
Verified: review only — no code/content changes; quality gates not applicable.
Next: 1) Curate `tools/data/` (delete junk, archive 6 subjects). 2) Fix scraper bugs + add chem/phys, one final run. 3) Build `tools/scripts/convert-bbc-to-topics.mjs` (targets: Y9 math ~16, KS3 English +~6, Working Scientifically).
Notes: Converter must dedupe paragraphs, strip `Show answerHide answer`/`Video Transcript` heading artifacts, and not trust `_url-map.json` topicName (re-derive from URL hash + KNOWN_TOPIC_MAP). Flashcards/questions always authored — nothing salvageable in scraped data.

---

## 2026-07-22 — BBC Bitesize scraper v2: cleanup + CS fix COMPLETE, full quality audit

Git HEAD: `2b6dee6` + uncommitted changes (branch `develop`, tree dirty — scraper v2)
Done:
1. **Cleanup**: 158 residual `https/` folders deleted → 820 clean files across 9 subjects.
2. **CS scraper fixed**: (a) TreeWalker fallback extracts content from nested `<div class="text-block">` containers in `/guides/.../revision/N` pages; (b) multi-page revision scraping discovers pages 2-N from sidebar; (c) H1 concatenation fix ("IntroWhat is..."); (d) 32 CS guide-IDs mapped to 7 parent categories in KNOWN_TOPIC_MAP; (e) regex now matches both `/topics/<id>` and `/guides/<id>` patterns; (f) noiseWords expanded (sign in, in this guide, pages, more guides, game -, etc.).
3. **Final quality audit** — 820 guides across 9 subjects:

| Subject | Guides | Content Rate | Avg Items | Verdict |
|---------|--------|-------------|-----------|--------|
| Spanish | 20 | 100% | ~7 sections | ⭐ |
| Religious Studies | 44 | 100% | ~5 sections | ⭐ |
| French | 29 | 96% | ~6 sections | ⭐ |
| Computer Science | 32 | **100%** | **16 items** | ⭐ |
| English | 196 | 89% | ~3 sections | ✅ |
| History | 140 | 74% | ~2 sections | ✅ |
| Geography | 104 | 74% | ~2 sections | ✅ |
| Maths | 218 | 70% | ~1 section | ⚠️ |
| Biology | 86 | ~49% | ~2 sections | ⚠️ |

CS topic breakdown: Programming 8, Algorithms 7, Computational thinking 6, Hardware & software 4, Safety & responsibility 3, Data representation 2, Internet communication 2 → 510 total items.

Verified: syntax ✅, CS content extraction 100% ✅, topic categorization ✅. Quiz/key points still 0% (BBC React JS state — Phase 2 will auto-generate).
Next: Phase 2 — build `tools/scripts/convert-bbc-to-topics.mjs` to transform 820 scraped guides into project topic JSONs (7 notes, 12 flashcards, 15 questions each with auto-generation for quizzes/keypoints).
Notes: Scraper v2 is feature-complete. KNOWN_TOPIC_MAP covers 60+ IDs across biology, french, spanish, CS, maths, english, history, geography. Multi-page revision scraping skips non-existent pages silently. 4 stale CS URLs (zts8d2p, z3khpv4, zwmbgk7, z2p9kqt) return 404 — guide directories cover these topics.

---
---

## 2026-07-22 — BBC Bitesize scraper v2: fixed topic resolution + content extraction

Git HEAD: `2b6dee6` + uncommitted changes (branch `develop`, tree dirty — scraper fixes + untracked tools/node_modules)
Done: Rewrote `tools/scripts/scrape-bbc-ks3.mjs` with 5 critical fixes:
1. **`determineTopic()` https bug**: URLs like `https://www.bbc.co.uk/bitesize/topics/.../articles/...` were parsing `parts[0]` = `https:` → all guides in `https/` folder. Fixed with `toPath()` that strips protocol+host.
2. **Topic-ID → Topic-Name resolution**: BBC React SPA doesn't expose links in H2-sibling DOM. Solution: (a) `KNOWN_TOPIC_MAP` with 29 pre-seeded mappings (biology/french/spanish/maths/english/history/geo), (b) auto-discovery visits each unknown topic page to scrape H1 heading. Verified: biology 85/85 guides correctly categorized across 10 topics.
3. **Topic-collection page resolution** (`resolveTopicPages`): Phase 1.5 navigates to topic-only URLs (maths 28/31, English 18/46, etc.) and extracts individual `/articles/` links.
4. **Key points/quiz/vocab extraction**: 2-strategy scan — searches for headings containing "key point"/"quiz"/"test your" text, falls back to class/data selectors; vocab scans for `<dt>/<dd>` pairs + bold terms in paragraphs.
5. **Noise filtering**: Added 'more on', 'find out more' to footer/noise filter.

Verified: syntax ✅ (`node --check`), dry-run biology (85/85 correct topics ✅), dry-run french (19/19 correct topics ✅). Full scrape NOT run yet.
Next: 1) Run `node tools/scripts/scrape-bbc-ks3.mjs --resume` to re-scrape all 316 guides with fixed extractors. 2) Check if key points/quiz/vocab are now populated in output. 3) Phase 2: build `tools/scripts/convert-bbc-to-topics.mjs` to transform scraped data into project topic JSONs.
Notes: KNOWN_TOPIC_MAP in scraper needs expansion for remaining subjects (RE, CS, remaining maths/English/history/geo topic-IDs). The scraper auto-discovers unknowns via page visits at ~4s each.

---

## 2026-07-22 — Provisional migration tags reviewed (Phase 1 follow-up)

Git HEAD: `2b6dee6` + uncommitted changes (branch `develop`, tree dirty — this review + untracked tools/node_modules)
Done: Reviewed all 3 provisional tag groups from the Phase 1 migration. (1) DP AI SL/HL split (20 topics): verified against official AI syllabus — complex-numbers, matrices, graph-theory, poisson-distribution confirmed HL-only; voronoi-diagrams confirmed SL (SL 3.6, contrary to some tutoring sites); **hypothesis-testing flipped hl→sl** (chi-squared + t-tests are AI SL 4.11; SL-tagged probability topic sets the "SL core + HL extras" precedent). (2) myp→Y9 (7 topics) confirmed — content depth (simultaneous eqs, SOH CAH TOA, fractional indices) fits Year 9. (3) plain -1→Y7 (4 topics) confirmed (algebra/fractions/geometry/statistics basics). Review outcome recorded in `scripts/migrate-stage-tags.ts` comment; DP_AI_HL_ONLY set updated. Registry untouched (imports JSONs directly; no files added/removed).
Verified: validate:content ✅, audit:content ✅ 0/0, validate:illustrations ✅, validate:illustration-layout ✅, Vitest 90/90 ✅. e2e NOT run (badge-only change; no test asserts "DP HL" text).
Next: 1) BBC Bitesize scraper run (DeepSeek session owns this — `_summary.json` showed 316 guides discovered, 0 scraped). 2) Phase 2: difficulty/calculator tags + diagnostic tests. 3) Existing backlog (DP niche topics, Y8 science, PWA…).
Notes: Finding for later decision — `math-dp-ai-binomial` (binomial theorem/expansion) appears to be AA SL content, not AI syllabus; left tagged course=ai/level=sl pending user decision. `level` is display-badge only (`SubjectPageClient.tsx`), no filtering depends on it.

---

## 2026-07-21 — Phase 1 Session 2: stage grouping, disclaimer footer, e2e green

Git HEAD: `eec1489` + uncommitted changes (branch `develop`, tree dirty — Sessions 1+2 awaiting commit decision)
Done: Subject pages now group topics by stage→year via new `src/lib/topic-groups.ts` (`KS3 · Year 7/8/9` → `KS3` → `IGCSE` → `IB DP`, labelled sections with counts). Trademark disclaimer footer added to `layout.tsx` (IBO + CAIE, visible above mobile bottom nav). e2e updated: stale `math-dp-sequences` → `math-dp-ai-sequences` in app/study/full-topic-journey specs, MYP/DP filter test → KS3/IB DP stage test. New tests: unit `topic-groups.test.ts` (3), e2e stage-grouping sections test + footer disclaimer test. Docs: CONTENT_STYLE.md gains "Stage & course tagging" table + new-topic ID conventions; AGENTS.md conventions updated (taxonomy, retired ibLevel, roadmap docs).
Verified: tsc ✅, next lint ✅, validate:content ✅, audit:content ✅ 0/0, validate:illustrations ✅, validate:illustration-layout ✅, Vitest **90/90** ✅ (was 87), **full Playwright suite 462 passed / 0 failed / 6 skipped** ✅ (was 456 — +6 from new tests).
Next: 1) Commit Sessions 1+2 (user decision). 2) Review provisional migration tags (myp→Y9, plain -1→Y7, DP SL/HL split). 3) Phase 2: difficulty/calculator tags + diagnostic tests. 4) Existing backlog (DP niche topics, Y8 science, PWA…).
Notes: Phase 1 complete per `phase-1-implementation-plan.md` — both sessions done in one day.

---

## 2026-07-21 — Phase 1 Session 1: stage/course/level taxonomy + migration

Git HEAD: `eec1489` + uncommitted changes (branch `develop`, tree dirty)
Done: Replaced `ibLevel` (MYP/DP) with `stage` (ks3/igcse/dp) + optional `year` (7/8/9), `course`, `level` (core/extended/sl/hl) in `src/content/schema.ts` + `types.ts`. One-time `scripts/migrate-stage-tags.ts` (explicit pattern table, kept for audit) migrated all **119** topic JSONs and renamed `math-dp-*` → `math-dp-ai-*` (20 files, topic ids updated, inner item ids untouched); provisional tags flagged in script output (myp→Y9, plain -1→Y7, DP SL/HL split — HL-only: complex-numbers, poisson, graph-theory, hypothesis-testing, matrices). `validate-content.ts` gains stage/course/level consistency rules (year⇒ks3, sl/hl⇒dp, dp/igcse require course). Registry regenerated (119 topics). `topic-filter.ts` LevelFilter→StageFilter; `TopicFilter.tsx` options now All/KS3/IGCSE/IB DP; `SubjectPageClient` badge shows KS3/IGCSE/DP SL/HL (full stage *grouping* deferred to Session 2). Unit tests updated (topic-filter, topic-filter-component, content-schema, content-registry, audit-content).
Verified: tsc ✅, next lint ✅, validate:content ✅, audit:content ✅ 0/0, validate:illustrations ✅, validate:illustration-layout ✅, Vitest 87/87 ✅. e2e NOT run — `tests/e2e/app.spec.ts:83-84` still targets MYP/DP buttons (Session 2).
Next: 1) Phase 1 Session 2 (Part B): stage grouping on subject page, disclaimer footer, e2e updates, CONTENT_STYLE.md/AGENTS.md conventions. 2) Review provisional tags. 3) Existing backlog unchanged.
Notes: Migration is one-way (no ibLevel left in data); script throws if re-run. User accepted orphaned DP localStorage progress from renames (dev phase). `next lint` deprecation still pending (ESLint CLI migration).

---

## 2026-07-21 — Merged DeepSeek platform analysis into revised plan

Git HEAD: `69b4b1a` (branch `develop`, tree dirty — plan doc + new DeepSeek analysis file, uncommitted)
Done: Reviewed `content-resource-platforms-analysis_deepseek_v4_pro.md` (Save My Exams + PapaCambridge + RV, scraped July 2026) and merged into `revised-implementation-plan.md`: new §1.4 (SME — IGCSE breadth, Target Tests diagnostics, Smart Mark AI, all-access ~£40/yr model), §1.5 (PapaCambridge — free unsolved papers, topical solved papers as question-bank validation), §1.6 (cross-platform takeaways + source discrepancies — kept directly-verified RV figures: RV *does* have IGCSE math at igcse.revisionvillage.com; verified one-time $249/$499 pricing), new §7 Legal & compliance (original content only, no exam PDFs, IBO/CAIE trademark footer disclaimer in Phase 1, source file retained as reference). Phase updates: diagnostics added to Phase 2, predicted-mock note to Phase 3, flashcard "know/learning" sort to Phase 6, monetization model reference to Phase 7; Econ/Business/TOK added to non-goals.
User decisions: keep 5-subject scope (Econ/Business/TOK future-only); add SME-style diagnostic tests to plan.
Verified: docs-only session, no gates run.
Next: 1) Commit both docs (user to confirm). 2) Phase 1: schema stage/course/level fields + migration + registry. 3) Existing backlog unchanged.

---

## 2026-07-21 — Revision Village benchmark + revised Y7→IBDP plan

Git HEAD: `a22a3aa` (branch `develop`, tree dirty — new untracked plan doc only)
Done: Researched revisionvillage.com via 6-agent swarm (verified w/ URLs): RV covers IB DP (14 subjects incl. English Lang&Lit/Lit) + IGCSE **math only**; **no Y7–9/KS3/MYP content** — KS3/IGCSE-sciences/English benchmarked against official gov.uk + Cambridge (0580/0610/0620/0625/0500) + ibo.org syllabi instead. Captured RV feature set (Questionbank w/ difficulty tiers, 4 practice-exam types incl. Revision Ladder, past-paper video solutions only — no PDFs, Key Concepts, dual-ring Seen/Known flashcards, Newton AI marking) and design tokens (navy #032254, accent #0081D6, Manrope+Inter, dual-ring donut, subject color-coding). Wrote `revised-implementation-plan.md`: gap analysis (117 current topics vs full Y7–Y13 map), data-model changes (stage/course/level tags, difficulty tiers, freeResponse question type), 7 feature phases (curriculum browsing → difficulty banks → timed mocks → free-response+markschemes → AI feedback API route → analytics/SR → PWA), RV-based design refresh.
User decisions: all stages in parallel; Cambridge CAIE for IGCSE; both DP Math AA and AI; tiered question banks phased; AI feedback via serverless API route; localStorage for now (accounts/subscriptions deferred to future AWS phase); English from official syllabi.
Verified: research-only session, no code changes — no gates run.
Next: 1) Review plan doc with user. 2) Phase 1: schema stage/course/level fields + migration + registry. 3) Existing backlog: DP niche topics (vol. of revolution, further diff eqs), Y8 science expansion, merge review of `chore/next-15-upgrade`.

---

## 2026-07-19 — Unified nav + breadcrumbs, Mixed Review surfaced

Git HEAD: `151e4ad` (branch `develop`, unpushed)
Done:
- **Shared nav**: `nav-items.ts` feeds both `HeaderNav` (desktop) and `Nav` (mobile bottom bar); both gain **Review** (`/mixed-review`, Shuffle icon). Mobile bar is now 4 tabs.
- **Breadcrumbs**: new `Breadcrumbs.tsx` on all leaf pages (Home › Subject › Topic › mode), replacing one-off back links; topic crumb on flashcards/quiz links to the study page; current-page label truncates on phones. `QuizGame` takes an optional `breadcrumbs` prop; completion-screen CTAs unchanged.
- **Mixed review mode toggle**: Weak areas / All topics segmented control on `/mixed-review` — weak-area practice now reachable without going via Home/Progress prompts. Completion back label now "Back to Progress".
- e2e: 2 stale back-link assertions updated; 4 new tests (Review nav link, study breadcrumb navigation, flashcards breadcrumb, mode toggle).
Verified: tsc ✅, ESLint ✅, Vitest 87/87 ✅, targeted e2e (app/mixed-review/mobile-navigation/flashcards/study) 66/66 ✅, full suite 456 passed / 0 failed / 6 skipped ✅.
Next: 1) DP niche topics (Markov Chains, Volume of Revolution, Further Differential Equations). 2) Y8 science expansion. 3) Features: spaced repetition, progress sync, PWA.
Notes: First full-suite attempt aborted (100 fails / 354 did-not-run, element-not-found across unrelated specs — stale-server signature); clean re-run passed fully. Recurring environmental flake: only run e2e with no other dev servers up.

---

## 2026-07-19 — Desktop header navigation

Git HEAD: `9d91940` (branch `develop`, uncommitted push pending)
Done: Desktop header had no navigation — static brand text + theme toggle only, so /progress had no way back home. Added `HeaderNav` client component (Learn/Progress links with active state, mirrors mobile bottom nav) and made the brand a Link to `/`.
Verified: tsc ✅, ESLint ✅, Vitest 87/87 ✅, e2e app+mobile-navigation 39 passed / 0 failed / 3 skipped ✅.
Next: 1) DP niche topics (Markov Chains, Volume of Revolution, Further Differential Equations). 2) Y8 science expansion. 3) Features: spaced repetition, progress sync, PWA.
Notes: Gotcha discovered — Playwright reuses a dev server already on its resolved port (`reuseExistingServer`), so running `npm run dev` on :3000 during e2e made tests hit the stale server (JSON parse errors, /progress 500s). Stop your dev server before running e2e, or use E2E_PROD=1.

---

## 2026-07-19 — Hydration mismatch fix (ProgressContext)

Git HEAD: `9767e68` (branch `develop`, uncommitted push pending)
Done: Home page threw a React hydration error for users with saved progress — `ProgressProvider` initialized state via `useState(getUserProgress)`, reading localStorage synchronously, so client render ≠ SSR. Now initializes with the same defaults the server uses and loads real progress in `useEffect` after mount. Fixes streak badge / subject stars / weak-topics panel mismatches in one place.
Verified: tsc ✅, Vitest 87/87 ✅, headless-Chrome check with seeded localStorage (streak badge renders, zero hydration console errors) ✅, e2e app+study+flashcards 42/42 ✅.
Next: 1) DP niche topics (Markov Chains, Volume of Revolution, Further Differential Equations). 2) Y8 science expansion. 3) Features: spaced repetition, progress sync, PWA.
Notes: Bug predates the Next 15 upgrade — React 19/Next 15 just surfaced it as a visible recoverable error. ThemeContext already used the correct mount-then-load pattern.

---

## 2026-07-19 — Next.js 15.5.20 + React 19 upgrade (branch pushed)

Git HEAD: `31aece8` (branch `chore/next-15-upgrade`, pushed to origin; NOT merged to develop)
Done: next/eslint-config-next 14.2.35 → 15.5.20, react/react-dom 18 → 19, @types/react* → 19. Async-`params` codemod applied to the 4 dynamic pages (only breaking change for this static site). Found + fixed one real regression: the Next 15 dev-tools button injected in dev overlaid the mobile bottom nav and matched the e2e `Next` locator — disabled via `devIndicators: false` in next.config.mjs. tsconfig auto-updated by the Next 15 build (formatting + ES2017 target). Also fixed a pre-existing e2e bug found this session: Playwright 1.60 renamed the `iPad Pro` device to `iPad Pro 11`, so the iPad project silently ran as a second desktop; after the rename the bottom-nav test's premise broke (app hides bottom nav ≥768px by design) — that test now skips on tablet-width viewports.
Verified: tsc ✅, next build ✅ (all static paths prerender), ESLint ✅, Vitest 87/87 ✅, validate:content ✅, audit:content ✅ 0/0, full Playwright suite 444 passed / 0 failed / 6 skipped ✅ (was 443/7 — iPad now runs the mobile action-button test for real).
Next: 1) **Review + merge `chore/next-15-upgrade` into develop** (user decision). 2) DP niche topics (Markov Chains, Volume of Revolution, Further Differential Equations). 3) Y8 science expansion. 4) Features: spaced repetition, progress sync, PWA. 5) Later: `next lint` is deprecated — migrate to ESLint CLI before any Next 16 jump (`npx @next/codemod@canary next-lint-to-eslint-cli .`).
Notes: `devIndicators: false` only affects the dev server; no production change. SVG backlog branch work from earlier today is already on develop (`b87b37e`).

---

## 2026-07-19 — SVG layout backlog cleared (159 files, all subjects)

Git HEAD: `df8819e` + uncommitted changes (branch `develop`)
Done: Fixed every file flagged by the illustration layout checker — biology 45, chemistry 33, math 37, physics 45 (159 total). Fixes were minimal: widened backing rects, moved/shrunk labels, shortened text where meaning is preserved; yr7 math needed the most structural work (re-laid-out sections, viewBox growth for clipped content in math-yr7-probability, math-yr7-transformations, math-yr7-calculations, math-yr7-angles). `validate:illustration-layout` now exits 0 for the first time. Removed one agent scratch file (`scripts/.measure-tmp.mjs`); no files outside `public/images/` touched.
Verified: validate:illustration-layout ✅ (exit 0), validate:illustrations ✅, validate:content ✅, audit:content ✅ 0/0, Vitest 87/87 ✅, illustrations e2e Desktop Chrome 119/119 ✅.
Next: 1) **User visual review + commit** of this batch (spot-check the rebuilt yr7 SVGs: math-yr7-probability, math-yr7-transformations). 2) Next.js 15.5 upgrade (branch; security patch lands 2026-07-20). 3) DP niche topics (Markov Chains, Volume of Revolution, Further Differential Equations). 4) Y8 science expansion. 5) Features: spaced repetition, progress sync, PWA.
Notes: Work done by a 4-agent swarm (one per subject), resumed after a 30-min timeout and a quota cut-off. The layout gate is now green — keep it that way: run `npm run validate:illustration-layout` before committing any SVG change.

---

## 2026-07-18 — Commit + push of the full fix batch

Git HEAD: `3e29f21` (branch `develop`, pushed to origin, clean tree)
Done: Committed and pushed all work from the four entries below as one commit (73 files). Full verification before commit: Vitest 87/87 ✅, full Playwright suite all devices 443 passed / 0 failed / 7 skipped ✅, all content + illustration gates ✅.
Next: 1) Next.js 15.5 upgrade (branch; security patch lands 2026-07-20). 2) SVG backlog (161 flagged files — good swarm candidate). 3) DP niche topics (Markov Chains, Volume of Revolution, Further Differential Equations). 4) Y8 science expansion. 5) Features: spaced repetition, progress sync, PWA.
Notes: Vercel auto-deploys from develop.

---

## 2026-07-18 — Circle diagram: labels moved outside with leader lines

Git HEAD: `4c52b7f` + uncommitted changes (branch `develop`)
Done: Reworked the Circle geometry section of `math-geometry-1.svg` — all 5 labels (centre, radius, diameter, arc, chord) now sit outside the circle with 1.5px colour-matched leader lines, no crossings. Also fixed an accuracy bug: the chord endpoint was outside the circle (was a secant); moved onto the circle. Parent-verified with PNG render + diagnose clean.
Verified: diagnose-illustrations ✅, validate:illustrations ✅.
Next: unchanged (Next.js upgrade, SVG backlog, DP niche topics, Y8 science, features).
Notes: Same uncommitted batch awaiting user review + commit.

---

## 2026-07-18 — Illustration sizing fix + Geometry SVG

Git HEAD: `4c52b7f` + uncommitted changes (branch `develop`) — stacks on the two entries below (all uncommitted).
Done:
- **StudyNoteIllustration**: replaced next/image in a fixed 16:10 frame with a plain `<img class="w-full h-auto">` — illustrations now always use full container width at their intrinsic aspect ratio (the new 900x780 fractions SVG was letterboxed before). Local SVGs get no next/image optimisation anyway.
- **math-geometry-1.svg**: viewBox 440→500 tall; polygon formula strip moved from y=400 to y=455 — circle section ("chord" label) no longer collides with the strip (subagent + PNG visual review).
Verified: tsc ✅, ESLint ✅, Vitest 87/87 ✅, diagnose on geometry ✅, validate:illustrations ✅, illustrations e2e Desktop Chrome 119/119 ✅.
Next: unchanged — 1) Next.js 15.5 upgrade (branch; security patch lands 2026-07-20). 2) SVG backlog (161 flagged files). 3) DP niche topics. 4) Y8 science. 5) Features.
Notes: Still awaiting user manual review + commit approval for the whole uncommitted batch (InlineMath/$ rendering, overflow check, backslash/£/\dfrac content fixes, fractions + geometry SVGs, illustration sizing).

---

## 2026-07-18 — Manual-review fixes: backslashes, £ fonts, \dfrac, Fractions SVG

Git HEAD: `4c52b7f` + uncommitted changes (branch `develop`) — NOTE: also includes the still-uncommitted InlineMath/overflow-check work from the previous entry.
Done:
- **Stray `\` at line ends**: cleaned 53 lines in math-algebra-1, math-dp-graph-theory, math-dp-voronoi-diagrams; added `stray_backslash` audit rule; `StudyNoteBody` now supports multi-line `$$...$$` blocks (math-dp-functions fun-n3, math-yr7-negative-numbers n5/n6 previously rendered as raw code text!) and normalizes single `\` → `\\`. New regression test `tests/unit/study-note-body.test.tsx`.
- **£ font inconsistency** (math-fractions-1): currency now plain text outside math; convention documented in CONTENT_STYLE.md.
- **Fraction sizing**: converted all 2,430 `\frac` → `\dfrac` in 56 topic files — fractions now render full-size inline and display (uniform). Convention documented in CONTENT_STYLE.md.
- **Fractions SVG** (math-fractions-1.svg): redesigned 900x500→900x780, five stacked full-width sections (subagent + PNG visual review); passes diagnose-illustrations cleanly.
Verified: tsc ✅, ESLint ✅, Vitest 87/87 ✅ (new study-note-body test), validate:content ✅, validate:illustrations ✅, audit:content ✅ 0/0, diagnose on math-fractions-1 ✅, e2e app+study+flashcards 14/14 ✅.
Next: 1) **Next.js upgrade** — assessed: go to Next 15.5+/React 19 on a branch; only real breaking change for this static site is async `params` in dynamic routes (codemod: `npx @next/codemod@canary next-async-request-api .`); Next security patch lands 2026-07-20 — good time to do it. 2) SVG cleanup backlog (161 flagged files — overlaps/oob/overflow in legacy science SVGs). 3) DP niche topics. 4) Y8 science expansion. 5) Features: spaced repetition, progress sync, PWA.
Notes: Awaiting user manual review before commit. `\dfrac` convention: KaTeX renders it full-size inline; global conversion is visually uniform.

---

## 2026-07-18 — Fix `$` rendering, SVG overflow check + Algebra Basics fix

Git HEAD: `4c52b7f` + uncommitted changes (branch `develop`)
Done:
- Root-caused literal `$` in quiz/flashcards/descriptions: content convention allows `$...$` LaTeX in all fields (audit validates it), but only `StudyNoteBody` rendered it. Created shared `src/components/InlineMath.tsx`; wired into `QuizGame` (stem/choices/explanation), `FlashcardsPageClient` (term/definition/example), `SubjectPageClient` + `StudyPageClient` (description), and note headings in `StudyPageClient`.
- Extended `scripts/diagnose-illustrations.mjs` with a **container-overflow check**: flags text whose centre sits well inside a rect but spills > 4px outside it (edge-hugging labels excluded to avoid false positives). This is the automated "visual acceptance" check.
- Fixed `math-algebra-1.svg` distributive-law label overflowing its green panel (shortened text, widened box 400→415).
- Docs: `CONTENT_STYLE.md` (where LaTeX renders), `ILLUSTRATION_GUIDELINES.md` (overflow rule), `README.md` (layout-check description).
Verified: tsc ✅, ESLint ✅, Vitest 86/86 ✅, validate:content ✅, validate:illustrations ✅, audit:content ✅ (0/0), e2e smoke app+study+flashcards 14/14 ✅ (Desktop Chrome). All 15 English SVGs + fixed math-algebra-1.svg pass the new check.
Next: 1) **SVG cleanup backlog**: full diagnosis flags 161 legacy SVGs — 139 with container overflow (270 spills, mostly labels wider than their backing rects in science SVGs), 31 label overlaps, 17 out-of-bounds. Report at `/tmp/diag-final2.txt` (regenerate with `npm run validate:illustration-layout`). Good swarm candidate. 2) DP niche topics (Markov Chains, Volume of Revolution, Further Differential Equations). 3) Year 8 science expansion. 4) Features: spaced repetition, progress sync, PWA.
Notes: `validate:illustration-layout` exits 1 due to the pre-existing backlog (it already did before this change — 40 files). Changes uncommitted; user reviewing manually before commit.

---

## 2026-07-18 — Finish English illustrations (10 topics)

Git HEAD: `586556f` (branch `develop`, pushed to origin)
Done: Created 10 new SVGs in `public/images/english/` and attached each to notes[0] of its topic — eng-creative-1 (idea-generation techniques), eng-essay-1 (essay/PEEL structure), eng-figurative-1 (simile vs metaphor), eng-grammar-1 (parts of speech), eng-narrative-1 (point of view), eng-nonfiction-1 (text types), eng-persuasive-1 (argument structure), eng-poetry-1 (sonnet structure), eng-reading-1 (inference vs explicit), eng-speaking-1 (presentation structure). English now 15/15 illustrated — all subjects fully illustrated. Also created `AGENTS.md` (session workflow + quality gates) and this `PROGRESS.md`; fixed stale README line 24.
Verified: validate:content ✅, validate:illustrations ✅, audit:content ✅ (0/0), diagnose-illustrations (no issues in any English file) ✅, Vitest 86/86 ✅. E2E not run this session (specs auto-discover from registry).
Next: 1) Add 3 DP niche topics (Markov Chains, Volume of Revolution, Further Differential Equations). 2) Year 8 science expansion (biology + physics). 3) Feature candidates: spaced repetition, progress sync/export, PWA/offline. 4) Housekeeping: archive completed plan docs to `docs/`.
Notes: English illustration pattern = one SVG per topic on notes[0]. Work was done by a 10-agent swarm; several agents saw transient eng-essay-1.json validation errors from concurrent writes — final state verified clean by parent.

---

## 2026-07-18 — Full project status review (baseline)

Git HEAD: `650cc17` (branch `develop`, clean tree). All checks green: `validate:content` ✅, `validate:illustrations` ✅, `audit:content` ✅ (0 errors/warnings), Vitest 86/86 ✅.

**Content totals:** 119 topics, 1,820 questions, avg 15.3/topic.
Math 68 · Biology 13 · Chemistry 11 · English 15 · Physics 12.

**Illustrations:** math 68/68 ✅, all sciences ✅, English 5/15 ⚠️.
English topics missing illustrations: `eng-creative-1`, `eng-essay-1`, `eng-figurative-1`, `eng-grammar-1`, `eng-narrative-1`, `eng-nonfiction-1`, `eng-persuasive-1`, `eng-poetry-1`, `eng-reading-1`, `eng-speaking-1`.

**Roadmap status:**
- Books plan: Phase 1 ✅, Phase 2 ✅, Phase 3 partial — Graph Theory + Voronoi done; Markov Chains, Volume of Revolution, Further Differential Equations NOT added (sources: Save My Exams PDFs, `~/projects/tmp/IB Books/Math/`).
- Y8 plan: math Phases 1–5 ✅, science/English pilot ✅ (3 topics); §9 next steps NOT done (more Y8 bio/phys/English).
- Content migration plan ✅ fully done. Y7 gap-fill ✅.
- No Year 9 / MYP 4–5 content; MYP stops at Year 8.

**Recommended next steps (priority order):**
1. Finish English illustrations (10 topics above) — then fix stale README line 24.
2. Add 3 DP niche topics: Markov Chains, Volume of Revolution, Further Differential Equations (7 notes / 12 flashcards / 15 questions, with illustrations).
3. Year 8 science expansion (biology + physics; see `y8-math-content-sourcing-plan.md` §9).
4. Feature candidates: spaced repetition (builds on `src/lib/weak-point-analyzer.ts`); progress sync/export (localStorage-only today); PWA/offline.
5. Housekeeping: README math illustration status; archive completed plan docs to `docs/`.

---
