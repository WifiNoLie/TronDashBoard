(() => {
  const form = document.getElementById('walletForm');
  const input = document.getElementById('walletInput');
  const button = document.getElementById('fetchBtn');
  const loader = document.getElementById('loader');
  const result = document.getElementById('resultCard');
  const errorMessage = document.getElementById('errorMessage');
  let busy = false;

  input.addEventListener('input', () => {
    result.hidden = true;
    errorMessage.textContent = '';
    input.removeAttribute('aria-invalid');
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (busy) return;

    result.hidden = true;
    errorMessage.textContent = '';
    input.removeAttribute('aria-invalid');
    const address = input.value.trim();
    // Check Base58 shape locally; TronGrid also validates the address checksum.
    if (!/^T[1-9A-HJ-NP-Za-km-z]{33}$/.test(address)) {
      input.setAttribute('aria-invalid', 'true');
      errorMessage.textContent = 'Enter a 34-character public TRON address starting with T.';
      input.focus();
      return;
    }

    busy = true;
    input.disabled = button.disabled = true;
    loader.hidden = false;
    form.setAttribute('aria-busy', 'true');
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 12000);
    try {
      const response = await fetch(
        `https://api.trongrid.io/v1/accounts/${encodeURIComponent(address)}?only_confirmed=true`,
        { signal: controller.signal, credentials: 'omit' }
      );
      if (response.status === 400) {
        throw new Error('TronGrid rejected this address. Check the address and try again.');
      }
      if (response.status === 429 || response.status === 403) {
        throw new Error('TronGrid is limiting or refusing public requests. Please wait before trying again.');
      }
      if (!response.ok) throw new Error('TronGrid is unavailable. Please try again later.');

      const payload = await response.json();
      if (payload?.success !== true || !Array.isArray(payload.data)) {
        throw new Error('TronGrid returned an unexpected response. Please try again later.');
      }
      if (payload.data.length === 0) {
        throw new Error('No confirmed mainnet account found. The address may not be activated yet.');
      }
      const account = payload.data[0];
      if (!account || typeof account.address !== 'string' || !account.address) {
        throw new Error('TronGrid returned incomplete account data. Please try again later.');
      }
      // An existing account may omit balance when its value is zero.
      const balance = account.balance ?? 0;
      if (!Number.isSafeInteger(balance) || balance < 0) {
        throw new Error('The balance could not be displayed accurately. Please check a block explorer.');
      }
      const sun = BigInt(balance);
      const trx = `${sun / 1000000n}.${String(sun % 1000000n).padStart(6, '0')}`;
      const created = new Date(account.create_time);
      const hasCreated = Number.isSafeInteger(account.create_time) && account.create_time > 0 && !Number.isNaN(created.getTime());

      document.getElementById('resAddress').textContent = address;
      document.getElementById('resBalance').textContent = trx;
      document.getElementById('resCreated').textContent = hasCreated ? created.toLocaleString() : 'Unavailable';
      result.hidden = false;
    } catch (error) {
      errorMessage.textContent = controller.signal.aborted
        ? 'The lookup timed out. Please try again.'
        : error instanceof TypeError
          ? 'Unable to reach TronGrid. Check your connection and try again.'
          : error instanceof SyntaxError
            ? 'TronGrid returned an unreadable response. Please try again later.'
            : error.message || 'The lookup failed. Please try again.';
    } finally {
      clearTimeout(timeout);
      busy = false;
      input.disabled = button.disabled = false;
      loader.hidden = true;
      form.removeAttribute('aria-busy');
    }
  });
})();
