// Amplify static hosting pe SPA rewrite nahi hai, isliye har screen ke
// clean route (/settings/, /cache-rules/, /edge-network/) aur purane
// design .html alias path pe app shell ki copy rakho. Isse sidebar click,
// profile click aur direct refresh teeno chalte hain, 404 nahi aata.
import { copyFileSync, mkdirSync } from 'node:fs';

const copies = [
  'dist/settings/index.html',
  'dist/cache-rules/index.html',
  'dist/edge-network/index.html',
  'dist/edgex-overview/EdgeXOverview.html',
  'dist/edgex-node-detail/EdgeXNodeDetail.html',
  'dist/edgex-cache-rules/EdgeXCacheRules.html',
  'dist/edgex-account-settings/EdgeXAccountSettings.html',
];

for (const target of copies) {
  mkdirSync(target.slice(0, target.lastIndexOf('/')), { recursive: true });
  copyFileSync('dist/index.html', target);
}
