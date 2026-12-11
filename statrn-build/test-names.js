process.env.STRIPE_SECRET_KEY = 'sk_test_fake';
const queries = [];
// Hand-made products in the Stripe app: correct prices, one wrong price, one lookalike name.
const PRODS = [
  { id: 'prod_1', name: 'A&P I Lab Booklet', active: true, default_price: 'price_1', price: 1200 },
  { id: 'prod_2', name: 'a&p ii lab booklet ', active: true, default_price: 'price_2', price: 1200 },
  { id: 'prod_3', name: 'A&P Lab Practical Cards', active: true, default_price: 'price_3', price: 1500 },
  { id: 'prod_4', name: 'A&P Lab Workbook (draft)', active: true, default_price: 'price_4', price: 1400 },
  { id: 'prod_5', name: 'A&P Lab Bundle', active: true, default_price: 'price_5', price: 3900 },
];
global.fetch = async (u) => {
  const p = new URL(u), R = (s, d) => new Response(JSON.stringify(d), { status: s });
  if (p.pathname === '/v1/prices' && p.searchParams.get('product')) {
    const pr = PRODS.find((x) => x.id === p.searchParams.get('product'));
    return R(200, { data: [{ id: pr.default_price, currency: 'usd', unit_amount: pr.price }] });
  }
  if (p.pathname === '/v1/prices') return R(200, { data: [] });
  if (p.pathname.startsWith('/v1/products/statrn_')) return R(404, { error: { message: 'No such product' } });
  if (p.pathname === '/v1/products/search') {
    const q = p.searchParams.get('query'); queries.push(q);
    const m = /name:'((?:[^'\\]|\\.)*)'/.exec(q); const n = m[1].replace(/\\(.)/g, '$1').toLowerCase();
    // Stripe's name search is loose; return anything containing the words so the exact-name check is exercised.
    return R(200, { data: PRODS.filter((x) => x.name.toLowerCase().includes(n.trim().split(' ')[0])) });
  }
  return R(404, {});
};
const st = require(process.argv[2] + '/_stripe.js');
st.pricesFor(['ap1', 'ap2', 'apcards', 'apwork', 'b-aplab']).then((o) => {
  const ok = (c, m) => console.log((c ? 'PASS ' : 'FAIL ') + m);
  ok(o.ap1 && o.ap1.id === 'price_1', 'ap1 found by exact name');
  ok(o.ap2 && o.ap2.id === 'price_2', 'ap2 found despite case/space differences');
  ok(!o.apcards, 'apcards skipped: Stripe price $15 vs store $14');
  ok(!o.apwork, 'apwork skipped: name not exact');
  ok(o['b-aplab'] && o['b-aplab'].id === 'price_5', 'bundle found by name');
  console.log('sample query:', queries[0]);
});
