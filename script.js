// tombol ganti tema
document.getElementById('tema').addEventListener('click', () => {
  const root = document.documentElement;
  const gelap = root.dataset.theme
    ? root.dataset.theme === 'dark'
    : matchMedia('(prefers-color-scheme: dark)').matches;
  root.dataset.theme = gelap ? 'light' : 'dark';
});

// efek mengetik untuk semua teks
const KECEPATAN = 10; // milidetik per huruf, makin kecil makin cepat

if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  // tahan tinggi kotak supaya layout tidak loncat
  document.querySelectorAll('header, section').forEach(el => {
    el.style.minHeight = el.offsetHeight + 'px';
    el.style.boxSizing = 'border-box';
  });

  // kumpulkan semua teks, lalu kosongkan
  const walker = document.createTreeWalker(
    document.querySelector('main'), NodeFilter.SHOW_TEXT
  );
  const antrean = [];
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (!node.textContent.trim() || node.parentElement.closest('button')) continue;
    antrean.push({ node, teks: node.textContent });
    node.textContent = '';
  }

  // ketik satu per satu
  let n = 0, i = 0;
  function ketik() {
    if (n >= antrean.length) {
      // lepas penahan tinggi setelah selesai
      document.querySelectorAll('header, section').forEach(el => el.style.minHeight = '');
      return;
    }
    const { node, teks } = antrean[n];
    node.textContent = teks.slice(0, ++i);
    if (i >= teks.length) { n++; i = 0; }
    setTimeout(ketik, KECEPATAN);
  }
  ketik();
}