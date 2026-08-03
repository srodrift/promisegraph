const commitment = document.querySelector('#commitment');
const eventInput = document.querySelector('#event');
const results = document.querySelector('#results');

document.querySelector('#analyze').addEventListener('click', () => {
  const original = commitment.value.trim();
  const event = eventInput.value.trim();
  if (!original || !event) return;

  document.querySelector('#oldPromise').textContent = original;
  document.querySelector('#reason').textContent = event;
  document.querySelector('#facts').innerHTML = [
    ['Owner', inferName(original, 'Sunny')],
    ['Recipient', inferRecipient(original, 'Ali')],
    ['Deadline', inferDeadline(original)],
    ['Status', 'At risk']
  ].map(([label, value]) => `<div class="fact"><small>${label}</small><strong>${escapeHtml(value)}</strong></div>`).join('');

  results.classList.remove('hidden');
  results.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

document.querySelector('#copy').addEventListener('click', async (event) => {
  const message = `Hey Ali — the local Commitment Diff demo is working. The sponsor integrations are separated behind adapters; services that still need credentials are clearly marked as demo mode. I’m preserving the working flow and will connect the live services as credentials become available.`;
  await navigator.clipboard.writeText(message);
  event.target.textContent = 'Copied';
});

function inferName(text, fallback) {
  return text.match(/^([A-Z][a-z]+)/)?.[1] || fallback;
}

function inferRecipient(text, fallback) {
  return text.match(/(?:promised|told)\s+([A-Z][a-z]+)/i)?.[1] || fallback;
}

function inferDeadline(text) {
  return text.match(/(?:by|before)\s+([^.,]+)/i)?.[1] || 'Not specified';
}

function escapeHtml(value) {
  const node = document.createElement('div');
  node.textContent = value;
  return node.innerHTML;
}
