/* Puts the Cliently icon and name inside Cliently.exe (pure JavaScript — no Windows tools needed to build) */
const fs = require('fs'), path = require('path');
exports.default = async ctx => {
  if (ctx.electronPlatformName !== 'win32') return;
  const ResEdit = await import('resedit');
  const R = ResEdit.default || ResEdit;
  const exe = path.join(ctx.appOutDir, 'Cliently.exe');
  const ex = R.NtExecutable.from(fs.readFileSync(exe), {ignoreCert:true}), res = R.NtExecutableResource.from(ex);
  const ico = R.Data.IconFile.from(fs.readFileSync(path.join(__dirname, 'icon.ico')));
  const groups = R.Resource.IconGroupEntry.fromEntries(res.entries);
  const id = groups.length ? groups[0].id : 1, lang = groups.length ? groups[0].lang : 1033;
  R.Resource.IconGroupEntry.replaceIconsForResource(res.entries, id, lang, ico.icons.map(i => i.data));
  const vi = R.Resource.VersionInfo.fromEntries(res.entries)[0];
  if (vi) {
    vi.setStringValues({lang:1033, codepage:1200}, {ProductName:'Cliently', FileDescription:'Cliently', CompanyName:'Cliently', LegalCopyright:'© 2026 Cliently', OriginalFilename:'Cliently.exe', InternalName:'Cliently'});
    vi.setFileVersion(1, 0, 0, 0); vi.setProductVersion(1, 0, 0, 0); vi.outputToResourceEntries(res.entries);
  }
  res.outputResource(ex); fs.writeFileSync(exe, Buffer.from(ex.generate()));
  console.log('  • Cliently icon + name set on Cliently.exe');
};
