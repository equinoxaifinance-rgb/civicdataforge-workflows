/**
 * Automated Weekly Actor Quality Score (AQS) Health-Check Runner
 * Runs 1 lightweight smoke check on each flagship actor so Success Rate stays 100%,
 * lastRunStartedAt stays fresh, and upstream DOM shifts are caught immediately.
 *
 * Usage:
 *   APIFY_TOKEN="apify_api_..." node scripts/weekly-health-check.mjs
 */

const TOKEN = process.env.APIFY_TOKEN;
if (!TOKEN) {
  console.error('Missing APIFY_TOKEN');
  process.exit(1);
}

const CHECKS = [
  { slug: 'civicdataforge~amazon-review-defect-alerts', input: { asins: ['B09G9FPHY6'], marketplace: 'US', watchlist: 'aqs-health', maxReviewsPerAsin: 10 } },
  { slug: 'civicdataforge~reddit-buying-intent-fast-scraper', input: { subreddits: ['smallbusiness'], queries: ['recommend'], maxPostsPerSource: 3 } },
  { slug: 'civicdataforge~linkedin-ad-change-watch', input: { keyword: 'hubspot', maxAds: 3, mode: 'all' } },
  { slug: 'civicdataforge~google-ads-transparency-all-in', input: { domains: ['hubspot.com'], region: '2840', maxAdsPerTarget: 3 } },
  { slug: 'civicdataforge~bulk-email-verifier-deliverability', input: { emails: ['support@apify.com'] } },
  { slug: 'civicdataforge~shortform-video-transcript-extractor', input: { videoUrls: ['https://www.youtube.com/watch?v=jNQXAC9IVRw'] } },
  { slug: 'civicdataforge~permit-milestone-leads', input: { city: 'chicago', limit: 3 } },
  { slug: 'civicdataforge~job-feed-cleanup', input: { boards: ['greenhouse:stripe'], maxJobsPerBoard: 3 } },
  { slug: 'civicdataforge~mobile-release-incident-feed', input: { appId: '324684580', platform: 'ios', country: 'us', maxReviews: 20 } },
  { slug: 'civicdataforge~retail-price-stock-watch', input: { productUrls: ['https://www.scrapingcourse.com/ecommerce/product/abominable-hoodie/'], watchlist: 'aqs-health' } },
  { slug: 'civicdataforge~ai-citation-qa', input: { urls: ['https://apify.com/'] } },
  { slug: 'civicdataforge~rfp-amendment-alerts', input: { keyword: 'cybersecurity', maxResults: 3, watchlist: 'aqs-health' } },
];

let pass = 0;
let fail = 0;

for (const c of CHECKS) {
  const t0 = Date.now();
  try {
    const res = await fetch(
      `https://api.apify.com/v2/acts/${c.slug}/run-sync-get-dataset-items?token=${encodeURIComponent(TOKEN)}&timeout=120`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(c.input),
      }
    );
    const data = res.ok ? await res.json() : null;
    if (res.ok && Array.isArray(data) && data.length > 0) {
      console.log(`PASS ${c.slug} | rows=${data.length} | ${Date.now() - t0}ms`);
      pass++;
    } else {
      console.error(`FAIL ${c.slug} | HTTP ${res.status} | rows=${Array.isArray(data) ? data.length : 0}`);
      fail++;
    }
  } catch (err) {
    console.error(`FAIL ${c.slug} | ${err.message}`);
    fail++;
  }
}

console.log(`\nWEEKLY AQS HEALTH SUMMARY: ${pass}/${CHECKS.length} PASSED, ${fail} FAILED`);
if (fail > 0) process.exit(1);
