#!/usr/bin/env python3
# registry-wording-check.py
#
# Project: ops-register (registry). Version 0.1.9. Change: WO-01 (23 Dec 2026).
# Purpose: a read-only check that the registry carries the owner's fixed sentences
# (decision pack 23 Dec 2026, answers A) in ONE place, that the rule and checklist rows
# no longer carry the old wording, and that no personal contact value sits in this
# public repository. It changes nothing.
#
# Usage:  python tools/registry-wording-check.py [REV]
#   REV defaults to the working tree; give a git revision (for example origin/master)
#   to check that commit instead. Exit 0 when every check passes, 1 otherwise.
# Output: one line per check, PASS or FAIL, never the value of a contact detail.

import csv, io, re, subprocess, sys

REV = sys.argv[1] if len(sys.argv) > 1 else None


def read(path):
    # Read one file from the working tree or from the given revision.
    if REV:
        r = subprocess.run(['git', 'show', f'{REV}:{path}'], capture_output=True)
        if r.returncode:
            return ''
        return r.stdout.decode('utf-8', 'replace')
    try:
        return open(path, encoding='utf-8', errors='replace', newline='').read()
    except OSError:
        return ''


def rows(path, key):
    return {r[key]: r for r in csv.DictReader(io.StringIO(read(path), newline=''))}


def grep_count(pattern):
    # Count files that match a pattern (text files only), working tree or revision.
    cmd = ['git', 'grep', '-I', '-l', '-i', '-E', pattern]
    if REV:
        cmd.append(REV)
    r = subprocess.run(cmd, capture_output=True, text=True)
    return len([l for l in r.stdout.splitlines() if l.strip()])


P1 = 'A cancelled or unused amount stays with the game as credit for 365 days; a wrong or double charge is refunded in full.'
P2 = 'A cancelled or unused amount stays with your account as credit for 365 days; a wrong or double charge is refunded in full.'

results = []


def check(name, ok):
    results.append((name, bool(ok)))


# 1. The phrasebook: section 0c of the Tambola Standard holds every fixed line once.
ts = read('state/TAMBOLA-STANDARD-2026-12-02.md')
sec = ts.split('## 0c.', 1)[1].split('\n## 1.', 1)[0] if '## 0c.' in ts else ''
check('phrasebook section 0c exists', sec)
for label, text in [('P1 refund sentence', P1), ('P2 non-game refund sentence', P2),
                    ('P4 free offer', '"Free up to 10 people"'), ('P5 GST line', '"GST is not applicable"'),
                    ('P6 court seat', '"New Delhi, India"'), ('P7 See all sizes', '"See all sizes"'),
                    ('retention word', '"auto-deleted"'), ('price 10,000', '| 10,000 | 29,499 | 421 |'),
                    ('price 250', '| 250 | 3,499 | 51 |')]:
    check(f'0c carries {label}', text in sec)
check('P1 sentence recorded once in section 0c', sec.count(P1) == 1)

# 2. Rules in force (Tambola Standard) use the settled words.
check('L6 uses the P1 sentence', re.search(r'L6 Does the refund text read exactly "' + re.escape(P1), ts))
check('MY6 says "See all sizes" (not "See more sizes")', 'MY6 Are packs the 3 Dec table prices' in ts and 'behind "See more sizes"' not in ts)
check('MY8 refunds a double charge', 'accidental double charge refunded in full' in ts)
check('W3 no longer waits for an owner call', '(needs owner call X2)' not in ts)

# 3. Register rule rows (STEPS-1000) carry the new wording.
st = rows('checklists/STEPS-1000-GAMES-E2E-2026-12-05.csv', 'step_id')
for sid in ['S0066', 'S0100', 'S0134', 'S0168']:
    check(f'{sid} checks the report link', 'report link' in st.get(sid, {}).get('step', ''))
check('S1350 bounce rule uses the report link', 'report link' in st.get('S1350', {}).get('step', ''))
for sid in ['S1296', 'S1372', 'S1373', 'S1374', 'S1481']:
    s = st.get(sid, {}).get('step', '')
    check(f'{sid} has no demo or up-to-20 wording', s and 'max 20' not in s and 'FREE DEMO' not in s
          and 'labelled "Demo"' not in s and 'demo games' not in s and 'free demo' not in s
          and not re.search(r'payment step (shows|"Rs 0)', s))
check('S1367 no longer says "no refunds"', st.get('S1367', {}).get('step') and 'no refunds' not in st['S1367']['step'])
check('S0499 uses the P1 sentence', P1 in st.get('S0499', {}).get('step', ''))
check('S0532 says "See all sizes"', 'See all sizes' in st.get('S0532', {}).get('step', ''))
check('S0531 uses the rupee sign only', 'Rs/' not in st.get('S0531', {}).get('step', 'Rs/'))

# 4. Checklist rows.
mp = rows('checklists/CL-RULES-MONEY-PROCESS.csv', 'point_no')
check('CL-RULES-MONEY-PROCESS-01 is the 3 Dec table', '29,499' in mp.get('CL-RULES-MONEY-PROCESS-01', {}).get('point', '')
      and 'See all sizes' in mp['CL-RULES-MONEY-PROCESS-01']['point'])
check('CL-RULES-MONEY-PROCESS-04 carries the P1 sentence', P1 in mp.get('CL-RULES-MONEY-PROCESS-04', {}).get('point', ''))
check('CL-HOME-03 is the 3 Dec table', 'See all sizes' in rows('checklists/CL-HOME.csv', 'point_no').get('CL-HOME-03', {}).get('point', ''))
check('CL-ITSERVICES-04 carries the P2 sentence', P2 in rows('checklists/CL-ITSERVICES.csv', 'point_no').get('CL-ITSERVICES-04', {}).get('point', ''))
check('CL-MONEYPENNY-PAYMENTS-07 no longer charges 2,872', '2,872' not in rows('checklists/CL-MONEYPENNY-PAYMENTS.csv', 'point_no').get('CL-MONEYPENNY-PAYMENTS-07', {}).get('done_means_YES_when', '2,872'))
ver = rows('checklists/CHECKLIST-VERSIONS.csv', 'checklist_id')
for cl in ['CL-RULES-MONEY-PROCESS', 'CL-HOME', 'CL-RULES-WORDS', 'CL-MONEYPENNY-PAYMENTS', 'CL-ITSERVICES']:
    check(f'{cl} version bumped', ver.get(cl, {}).get('checklist_version') == '1.1.0')
check('BOSS-PROMPT price line is the 3 Dec table', 'Prices (owner ruling 3 Dec 2026' in read('BOSS-PROMPT.md'))
check('INVOICE-SPEC prints "GST is not applicable"', 'prints "GST is not applicable"' in read('INVOICE-SPEC.md'))

# 5. No personal contact value in the public registry (D-16 A, AUD-XPD-01).
import json
try:
    pj = json.loads(read('PROJECTS.json'))
    check('PROJECTS.json keeps no addresses', pj.get('emails') == [])
except ValueError:
    check('PROJECTS.json parses', False)
check('no webmail or personal-company address in any file', grep_count(r'@(gmail\.com|lucifertech\.com|infisuite\.com)') == 0)
check('no +91 or wa.me mobile number in any file', grep_count(r'(\(\+91\) ?|\+91[ -]?|wa\.me/91)[6-9][0-9]{4}[ -]?[0-9]{5}') == 0)

bad = 0
for name, ok in results:
    print(('PASS ' if ok else 'FAIL ') + name)
    bad += not ok
print(f'{len(results) - bad} PASS, {bad} FAIL')
sys.exit(1 if bad else 0)
