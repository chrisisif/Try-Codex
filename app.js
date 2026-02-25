const ideaInput = document.getElementById('ideaInput');
const generatePlanBtn = document.getElementById('generatePlanBtn');
const outputState = document.getElementById('outputState');
const blueprint = document.getElementById('blueprint');

const positioning = document.getElementById('positioning');
const monetization = document.getElementById('monetization');
const gtm = document.getElementById('gtm');
const moat = document.getElementById('moat');

const customersInput = document.getElementById('customers');
const arpuInput = document.getElementById('arpu');
const growthInput = document.getElementById('growth');
const simulateBtn = document.getElementById('simulateBtn');
const simResult = document.getElementById('simResult');

function asList(target, lines) {
  target.innerHTML = '';
  lines.forEach((line) => {
    const li = document.createElement('li');
    li.textContent = line;
    target.appendChild(li);
  });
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
    'Land with a low-friction self-serve tier to maximize top-of-funnel.',
    'Expand via premium automation workflows priced by outcomes delivered.',
    'Create enterprise package with compliance + API + white-label add-ons.'
  ]);

  asList(gtm, [
    'Own one painful micro-niche first and turn early users into case studies.',
    'Design product-led growth loops: referral rewards and template marketplace.',
    'Layer in channel partnerships once retention > 90% and payback < 6 months.'
  ]);

  asList(moat, [
    'Data network effect: continuously improve recommendations from usage signals.',
    'Workflow lock-in: deep integrations that become operational infrastructure.',
    'Community moat: creator/expert ecosystem around best-practice playbooks.'
  ]);
}

function simulateRevenue() {
  const customers = Number(customersInput.value);
  const arpu = Number(arpuInput.value);
  const growthRate = Number(growthInput.value) / 100;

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

  simResult.textContent = `Projected ARR after 24 months: ${formatted}`;
}

generatePlanBtn.addEventListener('click', () => generateBlueprint(ideaInput.value));
simulateBtn.addEventListener('click', simulateRevenue);
