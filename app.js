const ideaInput = document.getElementById('ideaInput');
const demoBtn = document.getElementById('demoBtn');
const generatePlanBtn = document.getElementById('generatePlanBtn');
const outputState = document.getElementById('outputState');
const blueprint = document.getElementById('blueprint');

const positioning = document.getElementById('positioning');
const monetization = document.getElementById('monetization');
const gtm = document.getElementById('gtm');
const moat = document.getElementById('moat');
const roadmap = document.getElementById('roadmap');
const snapshot = document.getElementById('snapshot');

const customersInput = document.getElementById('customers');
const arpuInput = document.getElementById('arpu');
const growthInput = document.getElementById('growth');
const simulateBtn = document.getElementById('simulateBtn');
const simResult = document.getElementById('simResult');
const scoreFill = document.getElementById('scoreFill');
const scoreLabel = document.getElementById('scoreLabel');

function asList(target, lines) {
  target.innerHTML = '';
  lines.forEach((line) => {
    const li = document.createElement('li');
    li.textContent = line;
    target.appendChild(li);
  });
}

function estimateReadiness(idea, growthRatePercent) {
  const keywordBoost = ['ai', 'automation', 'platform', 'workflow', 'marketplace', 'api']
    .filter((keyword) => idea.toLowerCase().includes(keyword)).length * 8;
  const growthBoost = Math.min(30, Math.max(0, growthRatePercent * 1.2));
  const base = 35;
  return Math.min(100, Math.round(base + keywordBoost + growthBoost));
}

function generateBlueprint(idea) {
  const cleanedIdea = idea.trim();
  if (!cleanedIdea) {
    outputState.textContent = 'Drop your idea first. The billion-dollar specifics need context.';
    blueprint.classList.add('hidden');
    return;
  }

  outputState.textContent = '';
  blueprint.classList.remove('hidden');

  positioning.textContent = `${cleanedIdea} — positioned as the fastest path to measurable ROI for a niche that is currently stitched together with manual tools and spreadsheets.`;

  asList(monetization, [
    'Start with a low-friction self-serve tier to maximize top-of-funnel.',
    'Expand with premium automation workflows priced by outcomes delivered.',
    'Offer enterprise packaging with compliance, integrations, and white-label add-ons.'
  ]);

  asList(gtm, [
    'Win one painful micro-niche first and convert users into case studies.',
    'Build product-led loops with referral incentives and template sharing.',
    'Scale channels only after proving retention above 90% and CAC payback below 6 months.'
  ]);

  asList(moat, [
    'Data flywheel: recommendations improve continuously from usage signals.',
    'Workflow lock-in: deep integrations become mission-critical infrastructure.',
    'Community moat: experts and creators publish reusable best-practice playbooks.'
  ]);

  asList(roadmap, [
    'Days 1-30: launch focused MVP for one segment and capture baseline retention metrics.',
    'Days 31-60: add integrations, tighten onboarding, and instrument activation funnel.',
    'Days 61-90: release growth loop (referrals/templates) and start founder-led sales motions.'
  ]);

  snapshot.textContent = 'Narrative: large fragmented market, clear ROI wedge, repeatable acquisition channel, and compounding data advantage.';
}

function simulateRevenue() {
  const customers = Number(customersInput.value);
  const arpu = Number(arpuInput.value);
  const growthRatePercent = Number(growthInput.value);
  const growthRate = growthRatePercent / 100;

  if ([customers, arpu, growthRate].some((n) => Number.isNaN(n) || n < 0)) {
    simResult.textContent = 'Use valid non-negative numbers.';
    return;
  }

  let currentCustomers = customers;
  let annualRevenueRunRate = 0;

  for (let month = 1; month <= 24; month += 1) {
    currentCustomers *= 1 + growthRate;
    annualRevenueRunRate = currentCustomers * arpu * 12;
  }

  const formatted = annualRevenueRunRate.toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  });

  const score = estimateReadiness(ideaInput.value || 'generic startup app', growthRatePercent);
  scoreFill.style.width = `${score}%`;
  scoreLabel.textContent = `Unicorn-readiness score: ${score}/100`;

  simResult.textContent = `Projected ARR after 24 months: ${formatted}`;
}

function loadDemo() {
  ideaInput.value = 'AI workflow platform for B2B finance teams that automates monthly close and cash forecasting';
  customersInput.value = '18000';
  arpuInput.value = '59';
  growthInput.value = '10';
  generateBlueprint(ideaInput.value);
  simulateRevenue();
}

demoBtn.addEventListener('click', loadDemo);
generatePlanBtn.addEventListener('click', () => generateBlueprint(ideaInput.value));
simulateBtn.addEventListener('click', simulateRevenue);
