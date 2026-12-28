// npm run snapshot -- "drifting works"   save a working version (it must build)
// npm run back                           return to the latest snapshot
// npm run back -- v003                   return to an older one
// npm run back -- list                   show them all
// Going back never deletes anything: your current files are saved as undone-001 and so on first.
import { execFileSync } from 'node:child_process';
import { build } from './browser.mjs';

const git = (...args) => execFileSync('git', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
const tags = (prefix) => git('tag', '--list', `${prefix}[0-9]*`, '--sort=v:refname').split('\n').filter(Boolean);
const next = (prefix) => prefix + String(Number(tags(prefix).at(-1)?.slice(prefix.length) ?? 0) + 1).padStart(3, '0');
const changed = () => git('status', '--porcelain') !== '';

const [action, ...rest] = process.argv.slice(2);
const text = rest.join(' ').trim();

try {
  if (action === 'save') {
    build();
    const tag = next('v');
    git('add', '-A');
    if (changed()) git('commit', '-m', `${tag}: ${text || 'working version'}`);
    git('tag', '-a', tag, '-m', text || 'working version');
    console.log(`Saved ${tag}: ${text || 'working version'}`);
  } else if (action === 'back') {
    if (text === 'list') {
      console.log(git('tag', '--list', 'v[0-9]*', 'undone-[0-9]*', '--sort=creatordate', '--format=%(refname:short)  %(creatordate:format:%a %H:%M)  %(contents:subject)') || 'No snapshots yet');
    } else {
      const target = text || tags('v').at(-1);
      if (!target) throw new Error('No snapshots yet. Make one with: npm run snapshot -- "what works"');
      if (![...tags('v'), ...tags('undone-')].includes(target)) throw new Error(`There is no ${target}. See: npm run back -- list`);
      git('add', '-A');
      if (git('diff', '--cached', '--name-only', target) === '') {
        console.log(`Nothing to undo: the files already match ${target}`);
      } else {
        const undone = next('undone-');
        if (changed()) git('commit', '-m', `${undone}: before going back to ${target}`);
        git('tag', '-a', undone, '-m', `before going back to ${target}`);
        git('read-tree', '-u', '--reset', target);
        git('commit', '-m', `Back to ${target}`);
        console.log(`Back to ${target}. What you had is kept as ${undone} (npm run back -- ${undone})`);
      }
    }
  } else throw new Error('Use: npm run snapshot -- "what works", or npm run back');
} catch (error) {
  console.log('FAILED: ' + (error.stderr || error.message).toString().trim());
  process.exit(1);
}
