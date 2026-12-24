// Design ke sidebar links purane .html paths use karte hain; dist me unhi
// paths pe app shell copy kar do taaki direct link bhi chale.
import { copyFileSync, mkdirSync } from 'node:fs';
for (const dir of ['dist/edgex-overview', 'dist/edgex-node-detail', 'dist/edgex-account-settings']) {
  mkdirSync(dir, { recursive: true });
}
copyFileSync('dist/index.html', 'dist/edgex-overview/EdgeXOverview.html');
copyFileSync('dist/index.html', 'dist/edgex-node-detail/EdgeXNodeDetail.html');
copyFileSync('dist/index.html', 'dist/edgex-account-settings/EdgeXAccountSettings.html');
