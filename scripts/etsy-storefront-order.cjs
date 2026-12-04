// Least recently attempted storefront first within each account and stock level.
const shopAccounts = new Map([
  ['ChicDecorHK', 'P4'], ['NngGoods', 'P5'], ['PearlsTreasuresArt', 'P4'],
  ['NinaJiaStudio', 'P5'], ['QuGifts', 'P4'],
]);

function noteVisit(history, shop) {
  if (!shopAccounts.has(shop)) return;
  const index = history.indexOf(shop);
  if (index >= 0) history.splice(index, 1);
  history.push(shop);
}

function visitHistory(report) {
  const history = [];
  const saved = report.find(row => row.status === 'storefront_visits');
  if (saved) {
    for (const shop of saved.shops) noteVisit(history, shop);
  } else {
    // Older reports only name a shop when a source visit produced a result.
    const observed = new Set(['no_candidate', 'awaiting_visual_and_seller_review',
      'listing_unavailable', 'stopped']);
    for (const row of report) {
      if (observed.has(row.status)) noteVisit(history, row.shop);
    }
  }
  return history;
}

function orderedRoutes(plan, history) {
  const remaining = [];
  for (const [shop, account] of shopAccounts) {
    const route = plan.find(row => row.shop === shop && row.account === account);
    if (route && Number.isInteger(route.usable) && route.usable >= 0 && route.usable < 7) remaining.push(route);
  }
  let lastAccount = shopAccounts.get(history.at(-1));
  const ordered = [];
  while (remaining.length) {
    remaining.sort((a, b) => a.usable - b.usable ||
      Number(a.account === lastAccount) - Number(b.account === lastAccount) ||
      history.indexOf(a.shop) - history.indexOf(b.shop));
    const route = remaining.shift();
    ordered.push(route);
    lastAccount = route.account;
  }
  return ordered;
}

module.exports = {noteVisit, visitHistory, orderedRoutes};
