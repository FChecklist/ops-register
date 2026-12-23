#!/usr/bin/env python3
# registry-wording-check.py
#
# Project: ops-register (registry). Version 0.1.10. Change: WO-01 (23 Dec 2026),
# widened by WO-01B (CHG-REG-20261223-WO01B, 23 Dec 2026).
# Purpose: a read-only check that the registry carries the owner's fixed sentences
# (decision pack 23 Dec 2026, answers A) in ONE place, that the rule and checklist rows
# (and their STEPS-1000 mirror rows) no longer carry the old wording, and that no
# personal contact value sits in this public repository. It changes nothing.
#
# Usage:  python tools/registry-wording-check.py [REV]
#         python tools/registry-wording-check.py --self-test
#   REV defaults to the working tree; give a git revision (for example origin/master)
#   to check that commit instead. Exit 0 when every check passes, 1 otherwise.
#   --self-test runs the contact detectors on made-up values only (no repository read).
# Output: one line per check, PASS or FAIL, never the value of a contact detail.
#   A failing contact check names the file and line number only.

import csv, hashlib, io, os, re, subprocess, sys

SELF_TEST = len(sys.argv) > 1 and sys.argv[1] == '--self-test'
REV = sys.argv[1] if len(sys.argv) > 1 and not SELF_TEST else None
# Run from anywhere: the paths below are relative to the repository root.
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))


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


# ---- Contact detectors (WO-01B). They return positions only; no value is ever printed. ----
# Why: the audit of PR 371 (finding M1) showed that a check with three fixed domains misses
# other addresses, cut-off addresses, bare mailbox names and partial mobile numbers.

EMAIL = re.compile(r'[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}')
# Allowed: fixture domains (.test, .invalid, .example and the reserved example.com/.net/.org).
FIXTURE_TLDS = ('.test', '.invalid', '.example')
FIXTURE_DOMAINS = {'example.com', 'example.net', 'example.org'}
# Allowed: role and product mailboxes on the owner's own product domains (D-16 A keeps one
# contact address per product; these are not personal addresses).
PRODUCT_DOMAINS = {'corporatetambola.com', 'corporatetambola.co', 'veridian-aios.com', 'rajatsir.com',
                   'projexa-ai.com', 'townhall-records.com'}
# Allowed: made-up placeholder domains already used in old audit and test text (reviewed
# 23 Dec 2026), and the commit-trailer tooling mailbox.
PLACEHOLDER_DOMAINS = {'x.com', 'y.com', 'b.com', 'x.in', 'xyz.in', 'other.in', 'company.com',
                       'yourcompany.com', 'acme.com'}
TOOLING_ADDRESSES = {'noreply' + '@' + 'anthropic.com'}  # built in parts so this file holds no address
# A cut-off address: a mailbox name, "@", and a domain stub with no dot and no ending.
CUT_OFF = re.compile(r'(?<![A-Za-z0-9._%+-])[A-Za-z][A-Za-z0-9._%+-]{2,}@([a-z]{2,12})(?![A-Za-z0-9.\-/])')
CUT_OFF_OK = {'company'}  # the placeholder "name@company" in operations/DECISION_REGISTER.md
# Bare mailbox names (and one customer name) removed by WO-01 / WO-01B, kept here only as
# salted one-way hashes so this public file never holds the values themselves.
SALT = 'ops-register-wo01b:'
REMOVED_TOKENS = {'2f1caa1e1640b1c9', '3661f53f643d6e88', '41343a94c6418346', 'e5c5dfcdf0e801a5',
                  '517eda0b7fdf80bb'}
TOKEN = re.compile(r'[A-Za-z0-9][A-Za-z0-9._%+-]{3,}')
NAME_PAIR = re.compile(r'\b([A-Z][a-z]{2,}) ([A-Z][a-z]{2,})\b')
# Mobile numbers: ten digits starting 6-9 (with or without +91 / 91), split forms
# (5+5 and 3+3+4 digit groups), +91 or wa.me followed by any digits, partial numbers
# written as a five-digit search word in backticks or "ddd ddd" in quotes, and masked
# numbers (a few digits followed by x letters).
TEN = re.compile(r'(?<![0-9A-Za-z])(?:\+?91[- ]?)?[6-9][0-9]{9}(?![0-9A-Za-z])')
SPLIT = re.compile(r'(?<![0-9])(?:\+?91[- ]?)?(?:[6-9][0-9]{4}[ -][0-9]{5}|[6-9][0-9]{2}[ -][0-9]{3}[ -][0-9]{4})(?![0-9])')
PREFIXED = re.compile(r'(?:\+91|wa\.me/)[ -]?[0-9][0-9 -]*')
PARTIAL = re.compile(r'`[6-9][0-9]{4}`|[`"\'][0-9]{3} [0-9]{3}[`"\']|(?<![0-9A-Za-z])[6-9][0-9]{1,8}[xX]{2,9}(?![0-9A-Za-z])')
# Ten-digit values that are NOT phone numbers (GitHub comment ids and test-fixture numbers
# in replica-tests and the UAT runner), reviewed by hand on 23 Dec 2026 and kept as hashes.
REVIEWED_NUMBERS = set('''00a466287c8a5d3d 043319704a0b3b6e 135391facfff7523 1d33a399b632cdc8 2cfea817c30b8005
312974358d52b752 31af64393d248dc6 356f7b49513c9cb3 3755f1ea6bf67272 3857f0ab35a77f16 428015d7dfdad44c
451b4682fcc6d7df 496903d7d8f28fae 49a909290daa4db3 4a2e03d84d67c0e6 594b287c195fe20f 5981189184cf993f
5de8a09177c29512 690fbca892f13dbd 6fedc505ea0f793b 847473f461bda2d9 8c621010a86ef87b 916be6f5b7bcb3b6
97cbdaf9ae3be8b1 9a6d988e6b55b1fc 9dffcea49c29cfa5 9fda24789b47befe a3d4cbf66536501c a59dd2a9ab5a77c3
aa741d237813f3cb ae62425b3cd16ae6 aeeb4c67a5a9d887 bcd59e005b9c0f4d c8f5b819be9cdc32 cd2a58b07ba27305
d61b8812cd0a7fde d74765b679cfec72 dbacd63d1c248234 dc2d7ce09222353a e048a824392caa21 f4a91c594545b8f8
fa2f57cc050f06a5 fd5384f2a4188f68 fffb807f3fb445bc'''.split())
# The owner's own tracker is deliberately not edited by these work orders (see README).
SKIP_FILES = {'project-1526/PHASE1-1526-TRACKER.csv'}


def h(value):
    return hashlib.sha256((SALT + value.lower()).encode()).hexdigest()[:16]


def email_ok(addr):
    a = addr.lower()
    dom = a.rsplit('@', 1)[1]
    return (dom.endswith(FIXTURE_TLDS) or dom in FIXTURE_DOMAINS or dom in PRODUCT_DOMAINS
            or dom in PLACEHOLDER_DOMAINS or a in TOOLING_ADDRESSES)


def fake_number(digits):
    # Obviously fake: one digit repeated, or a straight run of digits counting down or up.
    d = digits[-10:]
    down = ''.join(str(i) for i in range(9, -1, -1)) * 2
    return len(set(d)) == 1 or d in down or d in down[::-1]


def contact_hits(text):
    # Returns a list of (line_number, kind) for every contact-like value; never the value.
    hits = []
    for n, line in enumerate(text.split('\n'), 1):
        for m in EMAIL.finditer(line):
            if not email_ok(m.group(0)):
                hits.append((n, 'e-mail address'))
        for m in CUT_OFF.finditer(line):
            if m.group(1) not in CUT_OFF_OK and not EMAIL.match(line, m.start()):
                hits.append((n, 'cut-off address'))
        for m in TOKEN.finditer(line):
            parts = {m.group(0).rstrip('.'), *m.group(0).rstrip('.').split('@')}
            if any(h(p) in REMOVED_TOKENS for p in parts if p):
                hits.append((n, 'removed mailbox name or personal name'))
        for m in NAME_PAIR.finditer(line):
            if h(m.group(1) + ' ' + m.group(2)) in REMOVED_TOKENS:
                hits.append((n, 'removed mailbox name or personal name'))
        for m in TEN.finditer(line):
            d = re.sub(r'\D', '', m.group(0))[-10:]
            if h(d) not in REVIEWED_NUMBERS and not fake_number(d):
                hits.append((n, 'ten-digit mobile number'))
        for pat, kind in ((SPLIT, 'split mobile number'), (PREFIXED, '+91 or wa.me number'),
                          (PARTIAL, 'partial mobile number')):
            for m in pat.finditer(line):
                if kind != 'partial mobile number' and fake_number(re.sub(r'\D', '', m.group(0))):
                    continue
                hits.append((n, kind))
    return hits


def self_test():
    # Made-up values only, built at run time so this file holds no address or number.
    at, ok = '@', True
    cases = [
        ('person.one' + at + 'some-mail' + '.com', True),        # outside domain: flagged
        ('team' + at + 'demo' + '.test', False),                  # fixture domain: allowed
        ('hello' + at + 'corporatetambola' + '.com', False),      # product mailbox: allowed
        ('a' + at + 'x' + '.com', False),                         # old placeholder: allowed
        ('only via someone' + at + 'abcd' + '",', True),          # cut-off address: flagged
        ('see ' + at + 'types/node and name' + at + 'company', False),
        ('call ' + '9' + '1234' + '5678' + '3', True),            # ten digits starting 9
        ('call +' + '91 ' + '7' + '0123' + '45678', True),        # +91 form
        ('call ' + '8' + '1234 ' + '56789', True),                # 5+5 split form
        ('call ' + '6' + '12 345 ' + '6789', True),               # 3+3+4 split form
        ('search words `' + '9' + '1234' + '`', True),            # partial in backticks
        ('words "' + '123' + ' 456' + '"', True),                      # partial "ddd ddd"
        ('masked ' + '98' + 'x' * 8, True),                       # masked number
        ('fixture ' + '9' * 10, False),                           # one digit repeated
        ('fixture +' + '91' + '9' * 10, False),                   # +91 with one digit repeated
        ('fixture ' + '98765' + '43210', False),                  # straight run
        ('version 2026-12-23 and run 1234567890', False),          # date and id starting 1
        ('[contact removed] and [number removed] and [name removed]', False),
    ]
    for text, want in cases:
        got = bool(contact_hits(text))
        print(('PASS ' if got == want else 'FAIL ') + f'self-test: {"flags" if want else "allows"} case {cases.index((text, want)) + 1}')
        ok &= got == want
    print('self-test ' + ('PASS' if ok else 'FAIL'))
    sys.exit(0 if ok else 1)


if SELF_TEST:
    self_test()


def text_files():
    # Yield (path, text) for every text file in the working tree or in REV.
    if REV:
        ls = subprocess.run(['git', 'ls-tree', '-r', '-z', REV], capture_output=True).stdout.decode('utf-8').split('\0')
        items = [(l.split('\t', 1)[1], l.split()[2]) for l in ls if l and l.split()[1] == 'blob']
        inp = ''.join(oid + '\n' for _, oid in items).encode()
        out = subprocess.run(['git', 'cat-file', '--batch'], input=inp, capture_output=True).stdout
        pos = 0
        for path, _ in items:
            nl = out.index(b'\n', pos)
            size = int(out[pos:nl].split()[2])
            data = out[nl + 1:nl + 1 + size]
            pos = nl + 1 + size + 1
            yield path, data
    else:
        for path in [p for p in subprocess.run(['git', 'ls-files', '-z'], capture_output=True).stdout.decode('utf-8').split('\0') if p]:
            try:
                yield path, open(path, 'rb').read()
            except OSError:
                continue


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

# 5b. Wider contact scan (WO-01B, audit of PR 371 finding M1): every text file is read and
# every e-mail address, cut-off address, removed mailbox name and mobile-like number is
# reported by file and line only. Binary files (PDF, images) are not read.
found = {}
for path, data in text_files():
    if path in SKIP_FILES or b'\0' in data[:8192]:
        continue
    for n, kind in contact_hits(data.decode('utf-8', 'replace')):
        found.setdefault(kind, []).append(f'{path}:{n}')
for kind in ['e-mail address', 'cut-off address', 'removed mailbox name or personal name',
             'ten-digit mobile number', 'split mobile number', '+91 or wa.me number', 'partial mobile number']:
    where = found.get(kind, [])
    check(f'no {kind} outside the allowed role mailboxes and fixtures'
          + (f' (found at {", ".join(sorted(set(where)))})' if where else ''), not where)

# 6. STEPS-1000 mirror rows carry the same words as the rule or checklist point they copy
# (WO-01B, audit of PR 371 finding M2). The step text must be "<id>: <source text>".
MIRROR_RULES = {'S0442': 'W3', 'S0447': 'W8', 'S0452': 'W13', 'S0454': 'W15', 'S0458': 'F3',
                'S0461': 'F6', 'S0466': 'F11', 'S0497': 'L4', 'S0498': 'L5'}
for sid, rid in MIRROR_RULES.items():
    src = [l.split(' ', 2)[2] for l in ts.split('\n') if re.match(r'^\d+\. ' + rid + ' ', l)]
    check(f'{sid} mirrors Tambola Standard rule {rid}', len(src) == 1 and st.get(sid, {}).get('step') == f'{rid}: {src[0]}')
MIRROR_POINTS = {'S0603': ('CL-MONEYPENNY-PAYMENTS', 'CL-MONEYPENNY-PAYMENTS-07'), 'S0611': ('CL-ITSERVICES', 'CL-ITSERVICES-04'),
                 'S0633': ('CL-RULES-WORDS', 'CL-RULES-WORDS-01'), 'S0634': ('CL-RULES-WORDS', 'CL-RULES-WORDS-02'),
                 'S0635': ('CL-RULES-WORDS', 'CL-RULES-WORDS-03'), 'S0638': ('CL-RULES-WORDS', 'CL-RULES-WORDS-06'),
                 'S0640': ('CL-RULES-WORDS', 'CL-RULES-WORDS-08'), 'S0643': ('CL-RULES-WORDS', 'CL-RULES-WORDS-11')}
for sid, (cl, pid) in MIRROR_POINTS.items():
    p = rows(f'checklists/{cl}.csv', 'point_no').get(pid, {})
    r = st.get(sid, {})
    check(f'{sid} mirrors checklist point {pid}', p and r.get('step') == f'{pid}: {p["point"]}'
          and r.get('expected') == p['done_means_YES_when'])

bad = 0
for name, ok in results:
    print(('PASS ' if ok else 'FAIL ') + name)
    bad += not ok
print(f'{len(results) - bad} PASS, {bad} FAIL')
sys.exit(1 if bad else 0)
