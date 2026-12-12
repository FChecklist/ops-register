# Project constitution: <PROJECT NAME> (<PROJ_CODE>)

Copy this file into the product repo at `docs/product/CONSTITUTION.md`. Fill every section. Write `UNKNOWN` or `ACCESS REQUIRED` where a fact is missing. Do not guess.

| Field | Value |
|---|---|
| Project code | <PROJ_CODE> (from PROJECTS.json; owner-confirmed? yes / no) |
| Version of this document | 0.1.0 |
| Date | YYYY-MM-DD |
| Owner | <name or role> |

## A. Identity
Name, brand, short description (two sentences), product type (website, webapp, product, marketing campaign), repo name, live URL.

## B. Objective
One sentence: what success looks like for the owner. Then the measurable goal, if any.

## C. Customers
Who pays, who uses, who is affected. Plain words.

## D. User types
| User type | What they can do | What they must not do |
|---|---|---|

## E. Scope
What is in scope for this version. What is out of scope. Name the source list (for example "owner's 111 requirements only").

## F. Features
Numbered list. Each feature has a status word (Built, Audited, Live, Proven, Open, Blocked).

## G. Business model
How money or value comes in. "None" if none.

## H. Pricing
Prices with the approval status: owner-approved yes / no. Never publish an unapproved price.

## I. Journeys
Name the main journeys (sign up, buy, book, play, submit). One line each. Detail goes to the E2E template.

## J. Functional requirements
Numbered, one per line, each with a requirement id (for example `REQ-<PROJ>-001`) and a link to its rule id in `business-rules/`.

## K. Non-functional requirements
Speed, accessibility, languages, browsers, phones, uptime target, data retention. Each with a measurable target or `UNKNOWN`.

## L. Integrations
Each external service: name, purpose, owner of the account, env variable NAME only, status.

## M. Security
Login method, roles, where secrets are kept (names only), personal data held, public or private repo.

## N. Data ownership
What data is stored, where (database name or D1 or Supabase project), who owns it, how long it is kept, how it is deleted on request.

## O. Limitations
What the product cannot do yet. Be honest.

## P. Roadmap
Next three steps, each with an owner and the decision needed. Link to the product's `NEXT_ACTIONS.md`.
