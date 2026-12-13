/*
 * STAT-RN shop catalog: the single source for the Shop, product pages and Cart.
 *
 * ========================= HOW CHECKOUT TURNS ON =========================
 * Payments run through Stripe Checkout, one payment for the whole cart.
 * You don't paste anything here. In Stripe, give each product's price a
 * "Lookup key" equal to its id below. A product goes on sale as soon as it has
 * a price with that lookup key AND its PDF is in the site's private files.
 * Until then the site shows "Checkout coming soon" and the waitlist form.
 *
 * Lookup keys (product and bundle ids):
 *   disease      Disease Survival Guide ($22)
 *   pharmguide   Pharm Survival Guide ($19)
 *   ap1          A&P I Lab Booklet ($8.99)
 *   ap2          A&P II Lab Booklet ($8.99)
 *   apcards      A&P Lab Practical Cards ($7.99)
 *   apwork       A&P Lab Workbook ($9.99)
 *   ob           OB Survival Guide ($17)
 *   peds         Peds Survival Guide ($17)
 *   priority     Priority Guide for the NCLEX-RN® ($17)
 *   b-aplab      A&P Lab Bundle ($24.99)
 * =========================================================================
 */

/* Product data (from design/Shop.dc.html). */
(function () {
  var ROOT = (window.DC_PAGE && window.DC_PAGE.root) || '';
  var fix = function (o) { return JSON.parse(JSON.stringify(o).replace(/@ROOT@/g, ROOT)); };
  var CATALOG = [
  {"id":"disease","stage":"fund","kind":"SURVIVAL GUIDE","name":"Disease Survival Guide","price":22,"format":"91-page PDF","badge":"Start here","what":"The 74 most-tested diseases, one page each.","points":["Pathophysiology in plain words","Signs, tests, treatment, nurse priorities","Medical illustrations and real anatomy cross-sections"],"inside":["Cardiovascular","Respiratory","Renal and fluids","GI and liver","Endocrine","Neuro","Blood and infection","Musculoskeletal and skin","Pediatrics","OB and repro","Mental health"],"who":"Med-surg and fundamentals students who want one clear page per disease.","cover":"@ROOT@files/shop/b8bfacff.jpg","sample":"@ROOT@files/shop/2a98ecd1.jpg","devices":"@ROOT@files/shop/05e314c4.jpg","contents":"@ROOT@files/shop/b949ce15.jpg","more":"@ROOT@files/shop/5f19b179.jpg","contentsLabel":"contents page","moreLabel":"back cover","deliverable":true},
  {"id":"pharmguide","stage":"fund","kind":"SURVIVAL GUIDE","name":"Pharm Survival Guide","price":19,"format":"61-page PDF","badge":"","what":"45 must-know drug classes, one page each.","points":["How it works, side effects, what to monitor","Hold rules, antidotes, and drug levels","Memory hooks for every class"],"inside":["Cardiovascular","Renal and fluids","Blood","Respiratory","GI","Endocrine","Neuro","Mental health","Pain","Anti-infectives"],"who":"Pharmacology students and anyone who mixes up drug classes.","cover":"@ROOT@files/shop/bdc84636.jpg","sample":"@ROOT@files/shop/5dc53090.jpg","devices":"@ROOT@files/shop/f0bd8eea.jpg","contents":"@ROOT@files/shop/1dcac188.jpg","more":"@ROOT@files/shop/e0fc95a6.jpg","contentsLabel":"contents page","moreLabel":"back cover","deliverable":true},
  {"id":"ap1","stage":"pre","kind":"LAB BOOKLET","name":"A&P I Lab Booklet","price":8.99,"format":"32-page PDF","badge":"Launch price","what":"Every station for the A&P I lab practical, one page per lab, plus practice pages and a mock practical.","points":["128 structures with how to spot each one","Pictures, practical tips and look-alike traps","Practice page for every lab, plus a 20-station mock practical"],"inside":["Microscope and orientation","Cells and mitosis","Tissues","Skin","Bone tissue","Skull","Vertebrae and thorax","Arms, legs and girdles","Joints","Muscle tissue","Axial muscles","Limb muscles","Practice pages","Mock lab practical","Answer key"],"who":"Students in the first semester of A&P with a lab practical coming up.","cover":"@ROOT@files/ap-lab/ap1-cover.jpg","sample":"@ROOT@files/ap-lab/ap1-sample2.jpg","devices":"@ROOT@files/ap-lab/ap1-devices.jpg","contents":"@ROOT@files/ap-lab/ap1-contents2.jpg","more":"@ROOT@files/ap-lab/ap1-more.jpg","contentsLabel":"contents page","moreLabel":"back cover","deliverable":true},
  {"id":"ap2","stage":"pre","kind":"LAB BOOKLET","name":"A&P II Lab Booklet","price":8.99,"format":"32-page PDF","badge":"Launch price","what":"Every station for the A&P II lab practical, one page per lab, plus practice pages and a mock practical.","points":["131 structures with how to spot each one","Heart, vessels, brain, kidney and more","Practice page for every lab, plus a 20-station mock practical"],"inside":["Nervous tissue","Spinal cord","Brain and cranial nerves","Eye and ear","Endocrine glands","Blood","Heart","Vessels","Lymphatic and respiratory","Digestive","Urinary","Reproductive","Practice pages","Mock lab practical","Answer key"],"who":"Students in the second semester of A&P with a lab practical coming up.","cover":"@ROOT@files/ap-lab/ap2-cover.jpg","sample":"@ROOT@files/ap-lab/ap2-sample2.jpg","devices":"@ROOT@files/ap-lab/ap2-devices.jpg","contents":"@ROOT@files/ap-lab/ap2-contents2.jpg","more":"@ROOT@files/ap-lab/ap1-more.jpg","contentsLabel":"contents page","moreLabel":"back cover","deliverable":true},
  {"id":"apcards","stage":"pre","kind":"FLASHCARDS","name":"A&P Lab Practical Cards","price":7.99,"format":"3 × 5 cards, PDF","badge":"Launch price","what":"259 flashcards for both A&P lab courses, one 3 × 5 card per page.","points":["Structure on the front","How to spot it and what it does on the back","Flip through on your phone or print on 3 × 5 index cards"],"inside":["A&P I: 128 cards","A&P II: 131 cards","How to print and study"],"who":"Anyone who learns best by quizzing with cards before a practical.","cover":"@ROOT@files/ap-lab/apcards-cover2.jpg","sample":"@ROOT@files/ap-lab/apcards-sample2.jpg","devices":"@ROOT@files/ap-lab/apcards-devices2.jpg","contents":"@ROOT@files/ap-lab/apcards-contents2.jpg","more":"@ROOT@files/ap-lab/apcards-more2.jpg","contentsLabel":"card front and back","moreLabel":"more cards","deliverable":true},
  {"id":"apwork","stage":"pre","kind":"WORKBOOK","name":"A&P Lab Workbook","price":9.99,"format":"31-page PDF","badge":"Launch price","what":"Practice for all 24 A&P labs, plus two mixed reviews, with a full answer key.","points":["Name it and match it for every lab","Look-and-name picture practice","Explain the common practical mistakes"],"inside":["A&P I labs 1–12","A&P II labs 13–24","A&P I and A&P II mixed reviews","Answer key"],"who":"Students who want to practice, not just reread, before a lab practical.","cover":"@ROOT@files/ap-lab/apwork-cover.jpg","sample":"@ROOT@files/ap-lab/apwork-sample2.jpg","devices":"@ROOT@files/ap-lab/apwork-devices.jpg","contents":"@ROOT@files/ap-lab/apwork-key2.jpg","more":"@ROOT@files/ap-lab/apwork-review2.jpg","contentsLabel":"answer key","moreLabel":"last page","deliverable":true},
  {"id":"ob","stage":"clin","kind":"SURVIVAL GUIDE","name":"OB Survival Guide","price":17,"format":"58-page PDF","badge":"","what":"46 must-know OB topics, from first visit to first feed.","points":["Fetal heart rate strips drawn and explained","Nurse-does-first actions and red flags","Antepartum to newborn, in order"],"inside":["Antepartum","Pregnancy complications","Labor and birth","Fetal monitoring","Postpartum","Newborn"],"who":"Students in maternal-newborn class and clinicals.","cover":"@ROOT@files/shop/ff1a7709.jpg","sample":"@ROOT@files/shop/ee12f4cc.jpg","devices":"@ROOT@files/shop/cd8d8b4d.jpg","contents":"@ROOT@files/shop/1d1763e2.jpg","more":"@ROOT@files/shop/1dc53bed.jpg","contentsLabel":"contents page","moreLabel":"back cover","deliverable":true},
  {"id":"peds","stage":"clin","kind":"SURVIVAL GUIDE","name":"Peds Survival Guide","price":17,"format":"60-page PDF","badge":"","what":"47 must-know peds topics, by body system.","points":["Growth, safety, and vital signs by age","Respiratory, cardiac, GI, neuro, and heme","Weight-based thinking built in"],"inside":["Growth and development","Assessment and safety","Respiratory","Cardiac","GI and GU","Neuro","Heme, immune, and endocrine"],"who":"Students in pediatrics class and clinicals.","cover":"@ROOT@files/shop/3a90e6ec.jpg","sample":"@ROOT@files/shop/9fbb7b42.jpg","devices":"@ROOT@files/shop/4d204215.jpg","contents":"@ROOT@files/shop/42f8cb24.jpg","more":"@ROOT@files/shop/f80b9aeb.jpg","contentsLabel":"contents page","moreLabel":"back cover","deliverable":true},
  {"id":"priority","stage":"nclex","kind":"NCLEX® BOOK","name":"Priority Guide for the NCLEX-RN®","price":17,"format":"34-page PDF","badge":"","what":"23 strategy topics: who first, what first, who can do it.","points":["ABCs, Maslow, and acute vs. chronic","Delegation, isolation, and triage","Practice scenarios and wrong-answer traps"],"inside":["Test strategy","Prioritization","Delegation and management","Safety and infection","Meds and labs"],"who":"Senior students who freeze on \"which client first\" questions.","cover":"@ROOT@files/shop/fc9e433f.jpg","sample":"@ROOT@files/shop/809d5a24.jpg","devices":"@ROOT@files/shop/308c048b.jpg","contents":"@ROOT@files/shop/045c1347.jpg","more":"@ROOT@files/shop/4b38c836.jpg","contentsLabel":"contents page","moreLabel":"back cover","deliverable":true},
  ];
  var BUNDLES = [
  {"id":"b-aplab","name":"A&P Lab Bundle","price":24.99,"was":35.96,"items":["ap1","ap2","apcards","apwork"],"deliverable":true},
  ];
  /* Scheduled launch and sale: before "available" the product shows as coming soon; during "sale" it shows the
     sale price next to the regular price. Checkout charges whatever the server's clock says. */
  var now = Date.now();
  CATALOG.forEach(function (o) {
    if (o.available && now < Date.parse(o.available)) { o.deliverable = false; if (o.soonBadge) o.badge = o.soonBadge; if (o.soonFormat) o.format = o.soonFormat; }
    else if (o.sale && now >= Date.parse(o.sale.start) && now < Date.parse(o.sale.end)) { if (o.sale.price) { o.regular = o.price; o.price = o.sale.price; } o.onSale = true; if (o.sale.badge) o.badge = o.sale.badge; if (o.sale.format) o.format = o.sale.format; }
  });
  window.STATRN_CATALOG = CATALOG.map(fix);
  window.STATRN_BUNDLES = BUNDLES.map(fix);
})();
