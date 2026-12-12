# Risk register

Score: likelihood (L) and impact (I), each High, Medium or Low. Owner of each risk is named. Review at each session end.

| ID | Risk | L | I | Owner | Mitigation | Status |
|---|---|---|---|---|---|---|
| RSK-001 | Public payment key hash is abused before rotation | Medium | High | Owner | Rotate key; check payment logs | Open |
| RSK-002 | Projexa edge function stays at v24, so the PM gate is missing on percentage changes | High | High | Owner | Owner redeploys edge; release notes state the gap | Open |
| RSK-003 | Payment switches on live disagree with records (VERSIONS says live; checklist says OFF) | Medium | High | Owner and builder | Read live state (GET); fix the record | Open |
| RSK-004 | Counts for the same product disagree across sources (Vastu, LALKTB, Games) | High | Medium | Builder | Reconcile to one count set with evidence | Open |
| RSK-005 | Registry facts are stale (REG-REPOS dated 2 Dec) | High | Medium | Builder | Re-read repos and live versions before each release | Open |
| RSK-006 | Personal data remains in public git history (jyotish-engine, Vastu Draw) | Medium | Medium | Owner | Owner decides on any rewrite | Accepted; open |
| RSK-007 | Laptop RAM limit stops test suites from running | High | Medium | Builder | One heavy job at a time; lock file; CI on PRs | Open |
| RSK-008 | Owner is a single approver for money, keys and deploys; delay blocks releases | High | High | Owner | Standing approval for recommended options (no money or keys); batch questions | Open |
| RSK-009 | Source missing for a live version (DPDP 0.2.3) | Medium | High | Builder and owner | Find or rebuild source; ACCESS REQUIRED | Open |
| RSK-010 | Projects not registered (P02, P03) get work without a lock | Medium | Medium | Owner | Register codes before work | Open |
| RSK-011 | Two repos hold the same product (DPDP copy; marketing records in two repos) | Medium | Medium | Owner | Decide canonical copy | Open |
| RSK-012 | A session reads an old note as current | Medium | Medium | All | Gate 0 start protocol; live GET check | Open |
