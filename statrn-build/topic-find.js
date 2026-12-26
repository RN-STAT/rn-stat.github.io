/* "Find a topic": the button in the menu of every page and the box on the home page. The search itself is static/js/topic-search.js. */
'use strict';
const ICON = (n) => '<svg width="' + n + '" height="' + n + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5"></circle><path d="M16 16l5 5"></path></svg>';

/* Computers: an icon button after Videos. Phones and tablets: the first row of the open menu. Hidden while a timed exam or a case is running. */
const HEADER_CSS = '<style>.hdr-nav .hdr-find{display:none}.hdr-find-d{display:inline-flex}.hdr-find-d:hover,.hdr-find:hover{border-color:#C8102E!important}@media (min-width: 1101px){.hdr-nav{gap:11px!important}}@media (min-width: 1101px) and (max-width: 1150px){.hdr-nav{gap:10px!important}.hdr-nav a.hdr-pill,.hdr-nav .hdr-game-d{padding-left:9px!important;padding-right:9px!important}}'
  + '@media (max-width: 1100px){.hdr-nav .hdr-find{display:flex}.hdr-nav .hdr-find-d{display:none}}'
  + 'body:has([data-busy]) .hdr-nav .hdr-find,body:has([data-busy]) .hdr-nav .hdr-find-d{display:none}</style>';
const HEADER_ROW = '<button type="button" class="hdr-find" data-find="1" style="align-items: center; gap: 10px; width: 100%; min-height: 48px; margin: 4px 0; padding: 0 14px; border: 1.5px solid #8A94A3; border-radius: 10px; background: #FFFFFF; color: #0F1B2D; font: inherit; font-size: 16px; font-weight: 600; text-align: left; cursor: pointer; box-sizing: border-box">' + ICON(20) + 'Find a topic in any course</button>\n';
const HEADER_ICON = '<button type="button" class="hdr-find-d hdr-pill" data-find="1" aria-label="Find a topic" title="Find a topic in any course" style="align-items: center; justify-content: center; width: 44px; min-height: 44px; padding: 0; border: 1.5px solid #C5CCD6; border-radius: 8px; background: #FFFFFF; color: #0F1B2D; font: inherit; cursor: pointer; box-sizing: border-box">' + ICON(20) + '</button>';

/* Home page, right under the two main buttons. topic-search.js finds it by its id and adds the results. */
const HOME_CSS = '<style>.crs-find{display:flex;flex-direction:column;gap:6px;max-width:560px;width:100%;scroll-margin-top:12px;text-shadow:none}.crs-find-l{font-size:14px;font-weight:600;color:#0F1B2D}'
  + '.crs-find input{width:100%;min-height:52px;padding:0 16px;border:1.5px solid #8A94A3;border-radius:10px;background:#FFFFFF;color:#0F1B2D;font:inherit;font-size:16px;box-sizing:border-box}.crs-find input:focus-visible{outline:3px solid #1F5FA8;outline-offset:2px}.crs-find-n{margin:0;font-size:14px;color:#3A4657}</style>';
const HOME_BOX = '\n<div class="crs-find" id="crs-find" role="search"><label class="crs-find-l" for="crs-find-i">Find a topic in any course</label>'
  + '<input id="crs-find-i" type="search" placeholder="Type a topic, like potassium" autocomplete="off" autocapitalize="none" spellcheck="false" enterkeyhint="search">'
  + '<p class="crs-find-n" id="crs-find-n" role="status"></p><div class="crs-find-r" id="crs-find-r"></div></div>\n';

const once = (t, a, b, what) => { if (t.split(a).length !== 2) throw new Error('topic-find: ' + what + ' not found once'); return t.replace(a, () => b); };
/* the menu, before links are resolved (template) or after (a finished page) */
function header(t) {
  const nav = /<nav aria-label="Main"[^>]*>\n/.exec(t), game = '<button type="button" class="hdr-game-d hdr-pill"', top = '<header style="font-family: Inter';
  if (!nav) throw new Error('topic-find: menu not found');
  t = once(t, nav[0], nav[0] + HEADER_ROW, 'menu'); t = once(t, game, HEADER_ICON + game, 'game button');
  return once(t, top, HEADER_CSS + top, 'header');
}
function home(t) {
  const end = t.indexOf('</div>', t.indexOf('class="zb-pc"')) + 6, next = t.indexOf('id="tt-hm"');
  if (end < 6 || next < end || next - end > 400) throw new Error('topic-find: home buttons not found');
  return t.slice(0, end) + HOME_BOX + t.slice(end);
}
module.exports = { header, home, HOME_CSS };
