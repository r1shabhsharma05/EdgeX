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
  'dist/origins/index.html',
  'dist/ssl-tls/index.html',
  'dist/edgex-origins/EdgeXOrigins.html',
  'dist/edgex-ssl-tls/EdgeXSslTls.html',
  'dist/log-explorer/index.html',
  'dist/edgex-log-explorer/EdgeXLogExplorer.html',
  'dist/analytics/index.html',
  'dist/edgex-analytics/EdgeXAnalytics.html',
  'dist/waf/index.html',
  'dist/edgex-waf-security/EdgeXWafSecurity.html',
];

for (const target of copies) {
  mkdirSync(target.slice(0, target.lastIndexOf('/')), { recursive: true });
  copyFileSync('dist/index.html', target);
}
