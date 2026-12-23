export function initPacks(): void {
  const section = document.getElementById('packs');
  const nights = section?.querySelector('.packs-nights');
  if (!section || !nights) return;

  const prices = [...section.querySelectorAll<HTMLDataElement>('.pack__price data')];
  nights.addEventListener('change', (event) => {
    const target = event.target as HTMLInputElement | null;
    if (!target) return;
    const valueAttr = target.value;
    prices.forEach((price) => {
      const value = price.getAttribute(`data-price-${valueAttr}`);
      if (!value) return;
      price.value = value;
      price.textContent = `Rp ${Number(value).toLocaleString('id-ID')}`;
    });
  });
}
