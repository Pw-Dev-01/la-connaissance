import fs from 'fs'; import vm from 'vm';
fs.mkdirSync('api', { recursive: true });
const index = [];
for (const d of fs.readdirSync('.', { withFileTypes: true })) {
  if (!d.isDirectory() || d.name.startsWith('.')) continue;
  const metaPath = `${d.name}/meta.json`;
  if (!fs.existsSync(metaPath)) continue;
  const meta = JSON.parse(fs.readFileSync(metaPath, 'utf8').replace(/^\uFEFF/, ''));
  const dataPath = `${d.name}/${meta.dataFile ?? d.name + '-data.js'}`;
  if (!fs.existsSync(dataPath)) { console.warn('data manquant', d.name); continue; }
  const win = {};
  vm.runInNewContext(fs.readFileSync(dataPath, 'utf8').replace(/^\uFEFF/, ''), { window: win });
  fs.writeFileSync(`api/${d.name}.json`, JSON.stringify(win.courseCatalog));
  index.push({ folder: d.name, ...meta });
}
index.sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
fs.writeFileSync('api/courses.json', JSON.stringify(index));