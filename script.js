const flagMap = {
  USD: "us",
  EUR: "eu",
  AUD: "au",
  VND: "vn"
};

let rates = {};

// Lưu kết quả hiện tại
let currentResult = null;

// =========================
// LOAD REAL-TIME RATES
// =========================
async function loadRates() {
  try {
    const res = await fetch("https://api.frankfurter.app/latest?from=USD");
    const data = await res.json();

    rates = data.rates;
    rates.USD = 1;

    if (!rates.VND) {
      rates.VND = 26337.66;
    }

    document.getElementById("result").innerText = "Rates loaded (live)";
  } catch (err) {
    rates = {
      USD: 1,
      EUR: 0.92,
      AUD: 1.52,
      VND: 26337.66
    };
  }
}

// =========================
// UPDATE FLAGS
// =========================
function updateFlags() {
  const from = document.getElementById("fromCurrency").value;
  const to = document.getElementById("toCurrency").value;

  document.getElementById("fromFlag").src =
    `https://flagcdn.com/w40/${flagMap[from]}.png`;

  document.getElementById("toFlag").src =
    `https://flagcdn.com/w40/${flagMap[to]}.png`;
}

// =========================
// SWAP
// =========================
function swapCurrencies() {
  const from = document.getElementById("fromCurrency");
  const to = document.getElementById("toCurrency");

  [from.value, to.value] = [to.value, from.value];

  updateFlags();
}

// =========================
// CONVERT
// =========================
function convert() {
  const amount = parseFloat(document.getElementById("amount").value);
  const from = document.getElementById("fromCurrency").value;
  const to = document.getElementById("toCurrency").value;

  if (!amount || amount <= 0) {
    document.getElementById("result").innerText = "Enter valid amount";
    return;
  }

  const usd = amount / rates[from];
  const result = usd * rates[to];

  const formattedResult = result.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 6
  });

  const oneUnit = (1 / rates[from]) * rates[to];

  const formattedRate = oneUnit.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 6
  });

  const text = `${amount} ${from} = ${formattedResult} ${to}`;

  // =========================
  // UI RESULT
  // =========================
  document.getElementById("result").innerHTML =
    `${text}<br><small style="opacity:0.7">1 ${from} = ${formattedRate} ${to}</small>`;

  // =========================
  // HISTORY
  // =========================
  const list = document.getElementById("historyList");

  list.innerHTML = "";

  // History
  if (currentResult !== null) {
    const li = document.createElement("li");
    li.textContent = currentResult;
    list.appendChild(li);
  }

  // update state
  currentResult = text;
}

// =========================
// INIT
// =========================
updateFlags();
loadRates();