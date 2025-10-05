// Fetch currency list and populate dropdowns
const fromSelect = document.getElementById("from");
const toSelect = document.getElementById("to");
const result = document.getElementById("result");
const btn = document.getElementById("convertBtn");

async function loadCurrencies() {
  try {
    const res = await fetch("https://open.er-api.com/v6/latest/USD");
    const data = await res.json();

    // Get all currency codes from API
    const currencies = Object.keys(data.rates);

    currencies.forEach((code) => {
      const option1 = document.createElement("option");
      option1.value = code;
      option1.textContent = code;
      const option2 = option1.cloneNode(true);
      fromSelect.appendChild(option1);
      toSelect.appendChild(option2);
    });

    fromSelect.value = "USD";
    toSelect.value = "PKR";
  } catch (error) {
    result.textContent = "Failed to load currencies 😞";
  }
}

loadCurrencies();

btn.addEventListener("click", async () => {
  const amount = parseFloat(document.getElementById("amount").value);
  const from = fromSelect.value;
  const to = toSelect.value;

  if (isNaN(amount) || amount <= 0) {
    result.textContent = "Please enter a valid amount.";
    return;
  }

  result.textContent = "Converting... ⏳";

  try {
    // Fetch latest rates based on 'from' currency
    const res = await fetch(`https://open.er-api.com/v6/latest/${from}`);
    const data = await res.json();
    const rate = data.rates[to];
    const converted = (amount * rate).toFixed(2);

    result.textContent = `${amount} ${from} = ${converted} ${to}`;
  } catch (err) {
    result.textContent = "Error fetching rates 😞";
  }
});
