# Product: what the design must serve

Art direction decides how a product looks. This file decides what each screen must hold
and in what order, which no color or font can fix. It deliberately has no per-industry
templates: an "accounting look" would become the accounting template. The answers come
from who uses the product, how often, and what they came to do.

## 1. Type, in plain words

Name the product as a customer would file it: "B2B accounting workspace", "booking site
for one climbing gym", "online store for a single ceramics studio", "portfolio of a type
designer", "public dashboard of tide data". The type tells you which **job** the interface
has. Most products mix a few:

| Job | The interface must... | Typical failure |
|---|---|---|
| Persuade | explain the value fast to someone who has never seen it | a feature list nobody reads |
| Transact | get a choice made and paid with no doubt left | surprises at checkout |
| Operate | let someone work through many items quickly, again and again | a marketing page wrapped around a tool |
| Monitor | show state and change at a glance, flag what needs action | every number the same size |
| Read | carry a long text or media with no friction | widgets competing with the text |
| Showcase | let the work itself be the hero | the frame louder than the work |

A marketing site for a workspace tool persuades; the tool itself operates. Design them as
two pages with two goals, even if they share one DNA.

## 2. Frequency and expertise decide density

| | newcomer | mixed | expert |
|---|---|---|---|
| **once / occasional** | airy: one decision per screen, guide each step | balanced | balanced |
| **weekly** | balanced | balanced | balanced or compact |
| **daily / all-day** | balanced | compact | compact: many rows per screen, keyboard paths, small labels |

This is the default, not a rule. An expert tool can have an airy onboarding page; a
once-a-year tax form can be dense if every field is needed. When a page goes against the
table, say why in the Rationale. `designdna validate` warns when it does.

Compact is not cramped. It means more items per screen with a clear rhythm: aligned
columns, consistent row heights, numbers that line up, type small but never under 12px.

## 3. Journeys

A journey is a thing users come to do, from arrival to done, in 2 to 6 steps:

```yaml
journeys:
  - name: close-the-month
    user: Senior accountant
    goal: Reconcile every client account before the 5th
    steps: [See which clients are not reconciled, Open one, Match the open payments, Mark it done]
```

Write 2 to 5. Then ask of each step: where does it happen, what must the user see to take
it, and what tells them it worked? Those answers become the pages' `show` lists and actions.

## 4. Pages

For each page or screen this work covers:

- **goal**: one sentence, what must be true when the user leaves it.
- **primary**: the object they came for, in the product's words (it fills the composition's
  dominant area; see [layout.md](layout.md)).
- **show**: what must be visible without scrolling, most important first. Three to six
  items. Everything else can wait.
- **action**: the one main action, if the page has one. Others are secondary.
- **density**: from the table above.
- **journeys**: which journeys pass through it. A page no journey needs should be cut or
  merged; a journey step with no page is a missing page.

## 5. Two products, same industry words

"Dashboard" for an accounting firm's partners (monitor, weekly, expert): a short list of
clients at risk, sorted by what needs action, compact; the rest one click away.

"Dashboard" for a shop owner checking sales on a phone (monitor, daily, newcomer): today's
number very large, one comparison, three orders that need shipping; balanced.

Same word, different goal, density, primary object and first screen. That difference comes
from these answers, before any art direction.
