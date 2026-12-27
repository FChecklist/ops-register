#!/usr/bin/env python3
"""Smoke matrix generator (project VERIDIAN / registry, ops-register 0.1.11, point REG-S1168,
change CHG-OPSREG-20261228-001, 28 Dec 2026).

Why: the matrix of MASTER-PLAN-100 item I1 is product x journey x device x market x state x role
on the live sites. The full product is about 20,000 combinations, too many to walk. This picks a
small set of cases in which every possible PAIR of values (for one product) appears at least once,
keeps the combinations that already have a recorded pass, and writes them as cases a person or a
browser session can run one at a time.

A case is PASS_RECORDED only when an existing record shows it (the proven cells of
project-1526/PHASE1-TRIAGE-2026-12-27.md, section 5). Nothing is walked by this script. Results written into the
CSV by a later walk (PASS, FAIL or NOT_RUN with a reason) are kept on rebuild.

Usage: python tools/smoke-matrix.py   (rewrites project-1526/SMOKE-MATRIX-S1168.csv)
"""
import csv
import itertools
import os
from collections import Counter

JOURNEY = ['visit', 'sign-in', 'create', 'pay', 'use', 'result', 'invoice', 'support']
DEVICE = ['phone', 'desktop']
MARKET = ['IN', 'US', 'UAE', 'BD']
STATE = ['free', 'paid', 'expired', 'refund', 'wrong-code', 'offline']
ROLE = ['organizer', 'host', 'player', 'owner']

PRODUCTS = {
    'Home': 'https://home.corporatetambola.com', 'Console': 'https://console.corporatetambola.com',
    'Housie': 'https://housie.corporatetambola.com', 'Bingo': 'https://bingo.corporatetambola.com',
    'Lucky Draw': 'https://luckydraw.corporatetambola.com',
    'IT Services': 'https://itservices-rajat-agarwal.pages.dev',
    'Moneypenny': 'https://moneypenny.corporatetambola.com', 'Townhall': 'https://home.townhall-records.com',
    'Voter List': 'https://voterlist.townhall-records.com',
    'Attendance': 'https://attendance.townhall-records.com', 'Rajat Sir': 'https://startup.rajatsir.com',
    'DPDP': 'https://app.veridian-aios.com', 'PROJEXA': 'https://projects.projexa-ai.com',
    'Vastu Draw': 'https://vastu-draw.pages.dev', 'Sumeet Vastu': 'https://sumeet-vastu.pages.dev',
}

# Cells with a recorded pass on the live site: (product, device, journey, state, role, tag).
# Role is given only where the record says who did it; "" means the record does not say.
# The market of every live record is taken as IN, as the triage note states.
RECORDED = [
    ('Console', 'desktop', 'sign-in', 'free', 'organizer', 'L3'),
    ('Housie', 'phone', 'visit', 'free', '', 'L1'),
    ('Housie', 'desktop', 'create', 'free', 'organizer', 'L3'),
    ('Housie', 'desktop', 'use', 'free', 'organizer', 'L3'),
    ('Housie', 'desktop', 'result', 'free', 'organizer', 'L3'),
    ('Bingo', 'phone', 'visit', 'free', '', 'L1'),
    ('Lucky Draw', 'phone', 'visit', 'free', '', 'L1'),
    ('DPDP', 'phone', 'visit', 'free', '', 'L1'),
    ('PROJEXA', 'desktop', 'create', 'offline', '', 'L6'),
    ('PROJEXA', 'desktop', 'use', 'offline', '', 'L6'),
    ('Vastu Draw', 'phone', 'visit', 'free', '', 'L2'),
    ('Vastu Draw', 'phone', 'use', 'free', '', 'L4'),
    ('Vastu Draw', 'phone', 'result', 'free', '', 'L4'),
    ('Vastu Draw', 'desktop', 'use', 'free', '', 'L4'),
    ('Vastu Draw', 'desktop', 'result', 'free', '', 'L4'),
    ('Sumeet Vastu', 'phone', 'use', 'free', '', 'L5'),
]

# Which journey steps each role takes. A player joins without creating or paying.
ROLE_STEPS = {
    'organizer': JOURNEY,
    'host': ['visit', 'sign-in', 'use', 'result', 'support'],
    'player': ['visit', 'use', 'result', 'support'],
    'owner': ['visit', 'sign-in', 'use', 'invoice', 'support'],
}

ACTION = {
    'visit': 'Open the address', 'sign-in': 'Sign in with the e-mail code (the owner types the code)',
    'create': 'Create one new item (game, list, event, booking or project)',
    'pay': 'Start payment and stop before any real charge unless the owner has said go',
    'use': 'Do the main job of the product', 'result': 'Open the result or report',
    'invoice': 'Open the invoice or receipt', 'support': 'Find the support route and open it',
}
EXPECT = {
    'free': 'Step works on the free path; no payment is asked',
    'paid': 'Step works for a paid item; price and currency match the market',
    'expired': 'Expired item is refused with a plain message and a way forward',
    'refund': 'Refund or cancel wording matches the Terms; nothing is charged again',
    'wrong-code': 'A wrong code is refused with a plain message; a right code still works after',
    'offline': 'Network off: plain message, no lost or doubled data after reconnect',
}


def valid(j, s, r):
    """Drop combinations that cannot happen, so no case asks for the impossible."""
    if j not in ROLE_STEPS[r]:
        return False
    if s == 'wrong-code' and j not in ('sign-in', 'use', 'support'):
        return False
    if j in ('pay', 'invoice') and s in ('free', 'wrong-code'):
        return False
    return True


def pairs(case):
    return set(itertools.combinations(enumerate(case), 2))


def pick(seed):
    """Greedy all-pairs: keep adding the case that covers the most pairs not yet covered."""
    space = [(j, d, m, s, r) for j, d, m, s, r in itertools.product(JOURNEY, DEVICE, MARKET, STATE, ROLE)
             if valid(j, s, r)]
    wanted = set().union(*(pairs(c) for c in space))
    chosen = list(seed)
    for c in chosen:
        wanted -= pairs(c)
    while wanted:
        best = max(space, key=lambda c: len(pairs(c) & wanted))
        chosen.append(best)
        wanted -= pairs(best)
    return chosen


def main():
    here = os.path.dirname(os.path.abspath(__file__))
    out = os.path.join(here, '..', 'project-1526', 'SMOKE-MATRIX-S1168.csv')
    # Keep results already written into the matrix, so a rebuild never erases a walk.
    done = {}
    if os.path.exists(out):
        with open(out, encoding='utf-8', newline='') as old:
            for r in csv.DictReader(old):
                if r['status'] != 'PASS_RECORDED' and r['evidence']:
                    key = (r['product'], r['journey'], r['device'], r['market'], r['state'], r['role'])
                    done[key] = (r['status'], r['evidence'])
    n = 0
    with open(out, 'w', encoding='utf-8', newline='') as f:
        w = csv.writer(f, lineterminator='\n')
        w.writerow(['case_id', 'product', 'environment', 'url', 'journey', 'device', 'market', 'state',
                    'role', 'steps', 'expected', 'status', 'evidence'])
        for product, url in PRODUCTS.items():
            records = {}
            for p, d, j, s, r, tag in RECORDED:
                if p == product:
                    records[(j, d, 'IN', s, r)] = tag
            seed = [c for c in records if c[4]]
            rows = pick(seed) + [c for c in records if not c[4]]
            for i, c in enumerate(rows, 1):
                j, d, m, s, r = c
                tag = records.get(c, '')
                n += 1
                steps = f"{ACTION[j]} as {r or 'the person in the record'} on a {d}, market {m}, state {s}: {url}"
                status, evidence = done.get((product, j, d, m, s, r or 'not recorded'), (
                    'PASS_RECORDED' if tag else 'NOT_RUN',
                    f'PHASE1-TRIAGE-2026-12-27.md section 5, tag {tag} (that build only)' if tag else ''))
                w.writerow([f"SM-{product.upper().replace(' ', '')}-{i:03d}", product, 'live', url, j, d, m, s,
                            r or 'not recorded', steps, EXPECT[s], status, evidence])
    with open(out, encoding='utf-8', newline='') as f:
        counts = Counter(r['status'] for r in csv.DictReader(f))
    print(f'{n} cases: {dict(counts)}')


if __name__ == '__main__':
    main()
