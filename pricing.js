const billingFrequency = document.querySelector('#billing-frequency');
const billingStatus = document.querySelector('#billing-status');
const plans = document.querySelectorAll('.plan');

function updatePrices() {
  const annual = billingFrequency.querySelector('input:checked').value === 'annual';

  for (const plan of plans) {
    const price = plan.querySelector('[data-month]');
    price.textContent = '$' + (annual ? price.dataset.year : price.dataset.month);
    plan.querySelector('[data-period]').textContent = annual ? '/ year' : '/ month';
  }

  billingStatus.textContent = annual ? 'Annual prices displayed.' : 'Monthly prices displayed.';
}

billingFrequency.addEventListener('change', updatePrices);
updatePrices();
billingFrequency.hidden = false;
