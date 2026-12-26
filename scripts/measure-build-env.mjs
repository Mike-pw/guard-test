// A measurement, not part of the site. It prints whether the build can see the host's
// account token. It prints names and yes or no, never a value.
const names = Object.keys(process.env).filter((name) => /TOKEN|SECRET|API_KEY|CLOUDFLARE|WRANGLER|^CF_|WORKERS_CI/i.test(name)).sort();
console.log('MEASURE build-env start');
for (const name of names) console.log(`MEASURE ${name} set=${process.env[name] ? 'yes' : 'no'}`);
console.log(`MEASURE CLOUDFLARE_API_TOKEN set=${process.env.CLOUDFLARE_API_TOKEN ? 'yes' : 'no'}`);
console.log('MEASURE build-env end');
