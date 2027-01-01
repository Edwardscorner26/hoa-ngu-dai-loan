// Tạo bản một tệp (dist/hoa-ngu-dai-loan.html) và bản đăng Artifact (dist/artifact.html)
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
let html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
html = html.replace(/<link rel="stylesheet" href="css\/app.css">/, () => '<style>\n' + fs.readFileSync(path.join(root, 'css/app.css'), 'utf8') + '\n</style>');
// Tệp có data-sau: bản một tệp thì nhúng như thường; bản web riêng gom lại thành sau-<bản>.js, tải sau khi trang đã hiện
const LATE = Array.from(html.matchAll(/<script src="(js\/[^"]+)" data-sau><\/script>/g), m => m[1]), GOI = Array.from(html.matchAll(/<script src="(js\/[^"]+)" data-goi="en"><\/script>/g), m => m[1]), src0 = html; // data-goi="en": khu Tiếng Anh, gom thành en-<bản>.js, chỉ tải khi mở tới
html = html.replace(/ data-(sau|goi="en")>/g, '>').replace(/<script src="(js\/[^"]+)"><\/script>/g, (m, f) => '<script>\n' + fs.readFileSync(path.join(root, f), 'utf8').replace(/<\/script/gi, '<\\/script') + '\n</script>');
// Cấu hình tài khoản: chủ trang dán vào tai-khoan.json ở gốc kho; bản claude.ai không dùng
const accFile = path.join(root, '..', 'tai-khoan.json'); let acc = {}; try { acc = JSON.parse(fs.readFileSync(accFile, 'utf8')); } catch (e) { if (fs.existsSync(accFile)) throw new Error('tai-khoan.json sai định dạng: ' + e.message); }
// Một tệp sai cú pháp là cả trang đứng im, nên kiểm từng tệp trước khi gom
for (const f of fs.readdirSync(path.join(root, 'js'))) new (require('vm').Script)(fs.readFileSync(path.join(root, 'js', f), 'utf8'), { filename: f });
for (const f of fs.readdirSync(path.join(root, 'js'))) if (/\(\?<[=!](?!…)/.test(fs.readFileSync(path.join(root, 'js', f), 'utf8'))) throw new Error(f + ': có mẫu (?<= hoặc (?<!, iPhone/iPad trước iOS 16.4 sẽ mở ra trang trắng');
fs.mkdirSync(path.join(root, 'dist'), { recursive: true });
fs.writeFileSync(path.join(root, 'dist/hoa-ngu-dai-loan.html'), html);
for (const t of ['<head>', '</head>', '<body>', '</body>']) if (html.split(t).length !== 2) throw new Error('Chữ ' + t + ' xuất hiện hơn một lần (có thể trong chú thích): bản Artifact sẽ bị cắt sai chỗ');
const head = html.match(/<head>([\s\S]*?)<\/head>/)[1].replace(/<meta charset[^>]*>\s*/, '').replace(/<meta name="viewport"[^>]*>\s*/, '');
const body = html.match(/<body>([\s\S]*?)<\/body>/)[1];
const title = head.match(/<title>[\s\S]*?<\/title>/)[0];
fs.writeFileSync(path.join(root, 'dist/artifact.html'), title + '\n<meta name="claude:search" content="Trang tự học tiếng Hoa phồn thể Đài Loan và tiếng Anh cho người Việt, hướng tới TOCFL: bài học cấu trúc câu, khu Ngoài đời tập nghe, đáp, đọc tin nhắn và biển hiệu như ở Đài Loan thật, từ điển Trung–Việt–Anh, từ vựng có hình, luyện nghe đọc viết, đề luyện TOCFL, kế hoạch học và học từ bản ghi âm chuyên ngành điện tử công suất. Khu Tiếng Anh: lộ trình A1–C1, hội thoại, phát âm, tiếng Anh kỹ thuật, từ điển Anh–Việt–Trung. A Traditional Chinese (Taiwan) and English learning app and dictionary for Vietnamese speakers.">\n<meta name="claude:viewport-fit-sides" content="cover">' + head.replace(title, '') + body);
console.log('Built', (fs.statSync(path.join(root, 'dist/artifact.html')).size / 1024).toFixed(0) + ' KB');

// Bản web riêng (dist/site): chạy trên mọi máy chủ tĩnh như GitHub Pages, cài được lên màn hình điện thoại, dùng được khi mất mạng
const crypto = require('crypto');
const site = path.join(root, 'dist/site');
fs.rmSync(site, { recursive: true, force: true });
fs.mkdirSync(site, { recursive: true });
const version = crypto.createHash('sha256').update(html + JSON.stringify(acc) + fs.readFileSync(path.join(root, 'site-src/sw.js'), 'utf8') + fs.readFileSync(path.join(root, 'site-src/manifest.webmanifest'), 'utf8')).digest('hex').slice(0, 10);
const inline = h => h.replace(/<script src="(js\/[^"]+)"><\/script>/g, (m, f) => '<script>\n' + fs.readFileSync(path.join(root, f), 'utf8').replace(/<\/script/gi, '<\\/script') + '\n</script>').replace(/<link rel="stylesheet" href="css\/app.css">/, () => '<style>\n' + fs.readFileSync(path.join(root, 'css/app.css'), 'utf8') + '\n</style>');
const START = '<script>App.start(); taiPhong();</script>'; if (src0.split(START).length !== 2) throw new Error('index.html: thiếu ' + START);
fs.writeFileSync(path.join(site, 'en-' + version + '.js'), GOI.map(f => fs.readFileSync(path.join(root, f), 'utf8')).join('\n;\n') + '\n'); if (GOI.length < 9) throw new Error('index.html: thiếu tệp của khu Tiếng Anh');
fs.writeFileSync(path.join(site, 'sau-' + version + '.js'), LATE.map(f => fs.readFileSync(path.join(root, f), 'utf8')).join('\n;\n') + '\n;App.late();\n');
const siteHtml = inline(src0.replace(/<script src="js\/[^"]+" data-(sau|goi="en")><\/script>\n?/g, '').replace(START, '<script>window.SAU = 1; App.start(); taiPhong();</script>\n<script src="sau-' + version + '.js" onerror="App.lateFail()"></script>'))
  .replace('window.CLOUD_CFG = null;', () => 'window.CLOUD_CFG = ' + (acc.apiKey ? JSON.stringify({ apiKey: acc.apiKey, authDomain: acc.authDomain, projectId: acc.projectId, google: acc.google }) : 'null') + '; window.GOI = { en: \'en-' + version + '.js\' };')
  .replace('</title>', '</title>\n<link rel="manifest" href="manifest.webmanifest">\n<meta name="theme-color" content="#0b5650">\n<link rel="icon" href="icon-192.png">\n<link rel="apple-touch-icon" href="icon-192.png">\n<meta name="apple-mobile-web-app-capable" content="yes">\n<meta name="hn-version" content="' + version + '">')
  .replace('</body>', '<script>if (\'serviceWorker\' in navigator && /^https?:$/.test(location.protocol)) navigator.serviceWorker.register(\'sw.js\', { updateViaCache: \'none\' }).catch(() => {});</script>\n</body>');
fs.writeFileSync(path.join(site, 'index.html'), siteHtml);
for (const f of ['manifest.webmanifest', 'icon-192.png', 'icon-512.png']) fs.copyFileSync(path.join(root, 'site-src', f), path.join(site, f));
fs.writeFileSync(path.join(site, 'sw.js'), fs.readFileSync(path.join(root, 'site-src/sw.js'), 'utf8').replace('__VERSION__', version).replace('__TUANH__', fs.readFileSync(path.join(root, 'js/en-tudien.js'), 'utf8').match(/FILE = 'data\/(anh-\d+\.txt)'/)[1]).replace('__TIENG__', (fs.readFileSync(path.join(root, 'js/data-doi-clips.js'), 'utf8').match(/"?v"?:\s*(\d+)/) || [])[1] || '0'));
fs.writeFileSync(path.join(site, '.nojekyll'), '');
fs.writeFileSync(path.join(site, 'tai-khoan.json'), fs.existsSync(accFile) ? fs.readFileSync(accFile) : '{}\n');
fs.mkdirSync(path.join(site, 'tai-khoan'), { recursive: true }); for (const f of fs.readdirSync(path.join(root, '..', 'tai-khoan'))) fs.copyFileSync(path.join(root, '..', 'tai-khoan', f), path.join(site, 'tai-khoan', f));
// dữ liệu từ điển nằm ở thư mục gốc của kho (cạnh thư mục source)
const pick = d => fs.existsSync(path.join(root, d)) ? path.join(root, d) : path.join(root, '..', d);
fs.cpSync(pick('data'), path.join(site, 'data'), { recursive: true });
if (fs.existsSync(path.join(root, 'site-src/README.md'))) fs.copyFileSync(path.join(root, 'site-src/README.md'), path.join(site, 'README.md'));
console.log('Site', version, 'in dist/site');
