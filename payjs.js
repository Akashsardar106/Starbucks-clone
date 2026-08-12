// ===== Pay page logic =====

// ===== Gift Card Balance Checker =====
const balanceForm = document.getElementById('balanceForm');
const cardNumber = document.getElementById('cardNumber');
const cardPin = document.getElementById('cardPin');
const balanceResult = document.getElementById('balanceResult');

// Auto-format card number as 4-4-4-4
cardNumber.addEventListener('input', (e) => {
  let digits = e.target.value.replace(/\D/g, '').slice(0, 16);
  let parts = [];
  for (let i = 0; i < digits.length; i += 4) {
    parts.push(digits.slice(i, i + 4));
  }
  e.target.value = parts.join(' ');
});

balanceForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const number = cardNumber.value.replace(/\s/g, '');
  const pin = cardPin.value.trim();

  if (number.length !== 16 || pin.length !== 4) {
    balanceResult.innerHTML = `
      <div class="result-error">
        <p>⚠️ Please enter a valid 16-digit card number and a 4-digit PIN.</p>
      </div>
    `;
    balanceResult.classList.add('show');
    return;
  }

  // Simulated lookup — generate a stable-ish balance from the card number
  const seed = number.split('').reduce((a, c) => a + parseInt(c, 10), 0);
  const balance = (seed % 450) + 5 + 0.5; // between $5.5 and ~$455.5

  balanceResult.innerHTML = `
    <div class="result-success">
      <h3>Card Balance</h3>
      <p>Card ending in <strong>${number.slice(-4)}</strong></p>
      <p class="balance">$${balance.toFixed(2)}</p>
      <p>Ready to use at any Starbucks store or on the app. ☕</p>
    </div>
  `;
  balanceResult.classList.add('show');
  balanceResult.classList.remove('hide');
});

// ===== Send eGift =====
const giftForm = document.getElementById('giftForm');
const recipientName = document.getElementById('recipientName');
const recipientEmail = document.getElementById('recipientEmail');
const giftAmount = document.getElementById('giftAmount');
const giftMessage = document.getElementById('giftMessage');
const giftResult = document.getElementById('giftResult');

giftForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = recipientName.value.trim();
  const email = recipientEmail.value.trim();
  const amount = parseFloat(giftAmount.value);
  const message = giftMessage.value.trim();

  if (!name || !email || !amount || amount <= 0) {
    giftResult.innerHTML = `
      <div class="result-error">
        <p>⚠️ Please fill in the recipient name, a valid email, and an amount.</p>
      </div>
    `;
    giftResult.classList.add('show');
    return;
  }

  giftResult.innerHTML = `
    <div class="result-success">
      <h3>eGift Sent! 🎉</h3>
      <p>Your $${amount.toFixed(2)} eGift is on its way to <strong>${name}</strong> (${email}).</p>
      ${
        message
          ? `<p>Message: <em>"${message}"</em></p>`
          : '<p>No message included.</p>'
      }
    </div>
  `;
  giftResult.classList.add('show');

  // reset form
  giftForm.reset();
});
