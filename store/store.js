(function () {
  const container = document.getElementById('store-products');
  const empty = document.getElementById('store-empty');
  if (!container || !empty) return;
  const catalog = window.BOOSTSKILL_STORE || {};
  function validCheckout(value) {
    try {const u = new URL(value); return u.protocol === 'https:' && ['lynk.id','www.lynk.id'].includes(u.hostname) && !u.username && !u.password && u.pathname !== '/';}
    catch {return false;}
  }
  const items = Array.isArray(catalog.products) ? catalog.products : [];
  let count = 0;
  for (const item of items) {
    if (!item || !validCheckout(item.checkout) || !item.name || !item.priceLabel) continue;
    const card = document.createElement('article'); card.className='store-product';
    for (const [tag,value] of [['h3',item.name],['p',item.description||''],['strong',item.priceLabel]]) {
      const el=document.createElement(tag);el.textContent=value;card.append(el);
    }
    const a=document.createElement('a');a.href=item.checkout;a.className='app-link';a.textContent='Beli melalui Lynk.id ↗';a.target='_blank';a.rel='noopener noreferrer';card.append(a);
    container.append(card);count++;
  }
  empty.hidden = count > 0;
  if (validCheckout(catalog.profile)) {
    const a=document.createElement('a');a.href=catalog.profile;a.className='eco-plain-link';a.textContent='Lihat toko di Lynk.id ↗';a.target='_blank';a.rel='noopener noreferrer';empty.after(a);
  }
})();
