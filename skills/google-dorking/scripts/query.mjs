import { parseArgs } from 'node:util';

const modes = new Map([
  ['person', 'biography'], ['photo', 'credits'], ['place', 'landmark'],
  ['organisation', 'official'], ['paper', 'research'], ['document', 'filetype:pdf'],
  ['topic', '']
]);
function phrase(text) {
  const s = text.normalize('NFKC').trim().replace(/\s+/gu, ' ');
  if (!/^[\p{L}\p{N}][\p{L}\p{N}\p{M} .,’'&()+-]{0,139}$/u.test(s))
    throw Error('Use a short public name or phrase without search operators.');
  return '"' + s + '"';
}
function date(s) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s) || !Number.isFinite(Date.parse(s)) ||
      new Date(s).toISOString().slice(0,10) !== s) throw Error('Expected YYYY-MM-DD.');
  return s;
}
try {
  const {values:v, positionals:[mode, subject, ...rest]} = parseArgs({
    allowPositionals:true, options:Object.fromEntries(
      ['site','exclude','after','before','context'].map(k=>[k,{type:'string'}]))
  });
  if (!modes.has(mode) || !subject || rest.length)
    throw Error('Usage: node query.mjs ' + [...modes.keys()].join('|') + ' "subject" [--site domain] [--context phrase] [--exclude phrase] [--after YYYY-MM-DD] [--before YYYY-MM-DD]');
  const parts = [phrase(subject)];
  if (v.context !== undefined) parts.push(phrase(v.context));
  if (modes.get(mode)) parts.push(modes.get(mode));
  if (v.site !== undefined) {
    if (v.site.length>253 || !/^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/i.test(v.site))
      throw Error('Expected a domain such as isro.gov.in.');
    parts.push('site:'+v.site.toLowerCase());
  }
  if (v.exclude !== undefined) parts.push('-'+phrase(v.exclude));
  for (const key of ['after','before']) if (v[key] !== undefined) parts.push(key+':'+date(v[key]));
  if (v.after && v.before && v.after>=v.before) throw Error('Date range is reversed or empty.');
  const query = parts.join(' ');
  const url = new URL('https://www.google.com/search');
  url.searchParams.set('q',query);
  console.log(JSON.stringify({query,url:url.href},null,2));
} catch (error) {
  console.error(error.message);
  process.exitCode=1;
}
