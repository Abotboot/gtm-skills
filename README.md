# Firmable GTM skills

A Claude Code plugin marketplace with the 22 GTM skills published on the [Firmable developer marketplace](https://developer.firmable.ai/marketplace). Every skill works with the [Firmable MCP](https://developer.firmable.ai/products/mcp), so connect it first.

## Install

In Claude Code:

```
/plugin marketplace add Firmable/gtm-skills
/plugin install firmable-account-intel@firmable-gtm-skills
```

Install whichever plugins you need:

| Plugin | What it covers |
| --- | --- |
| `firmable-account-intel` | Research, brief and expand accounts with Firmable data: briefs, meeting prep, tech stacks, buying committees, expansion signals and job changes. |
| `firmable-prospecting` | Find and reach the right accounts and people: lookalikes, ABM lists, hiring signals, contact recommendations and personalised outreach. |
| `firmable-crm-hygiene` | Get Firmable lists CRM-ready: find gaps, check readiness and prepare a clean push. |
| `firmable-market-planning` | Size markets, map territory white space, track ICP drift and understand Firmable signal agents. |

In Claude.ai or Cowork, download a skill's `SKILL.md` folder and upload it under Settings, Capabilities, Skills.

## Skills

| Skill | Plugin | What it does | Marketplace page |
| --- | --- | --- | --- |
| [Account Brief](plugins/firmable-account-intel/skills/account-brief/SKILL.md) | `firmable-account-intel` | A full structured overview of an account: description, size, tech footprint, org registers, and ICP fit, in one call. | [View](https://developer.firmable.ai/marketplace/account-brief) |
| [Meeting Prep Brief](plugins/firmable-account-intel/skills/meeting-prep-brief/SKILL.md) | `firmable-account-intel` | Give it a named contact and their company, and it builds a structured pre-call brief: role, career highlights, company profile, tech stack, and conversation hooks tied to real data points. | [View](https://developer.firmable.ai/marketplace/meeting-prep-brief) |
| [Tech Stack Snapshot](plugins/firmable-account-intel/skills/tech-stack-snapshot/SKILL.md) | `firmable-account-intel` | See the full technology stack a company runs, by category, with grounded conversation hooks. | [View](https://developer.firmable.ai/marketplace/tech-stack-snapshot) |
| [Buying Committee Mapper](plugins/firmable-account-intel/skills/buying-committee-mapper/SKILL.md) | `firmable-account-intel` | Maps a target account's likely decision-maker, economic buyer, champion, technical evaluator, and blockers, grounded in real Firmable contacts and weighted by what you're selling. | [View](https://developer.firmable.ai/marketplace/buying-committee-mapper) |
| [Account Expansion Mapper](plugins/firmable-account-intel/skills/account-expansion-mapper/SKILL.md) | `firmable-account-intel` | Maps an existing account's org structure to show which departments and personas you've already engaged, which you haven't, and where the next expansion angle actually is. | [View](https://developer.firmable.ai/marketplace/account-expansion-mapper) |
| [Account Expansion Signals](plugins/firmable-account-intel/skills/account-expansion-signals/SKILL.md) | `firmable-account-intel` | Checks your managed CRM accounts against Firmable's signal data for headcount growth, new office openings, and funding raised this quarter, the leading indicators of who's ready for more seats or a higher plan. | [View](https://developer.firmable.ai/marketplace/account-expansion-signals) |
| [Account Job Change Check](plugins/firmable-account-intel/skills/annual-account-job-change-check/SKILL.md) | `firmable-account-intel` | Checks every active contact on your closed-won annual accounts against Firmable's current employment data, and flags anyone who's changed companies or gone quiet in the last 90 days. | [View](https://developer.firmable.ai/marketplace/account-job-change-check) |
| [ABM Lookalike Targeting](plugins/firmable-prospecting/skills/abm-lookalike-targeting/SKILL.md) | `firmable-prospecting` | Build a tiered ABM target list from your best customers. Takes the top closed-won accounts and expands each into lookalike companies. | [View](https://developer.firmable.ai/marketplace/account-research) |
| [Build Prospecting List](plugins/firmable-prospecting/skills/build-prospecting-list/SKILL.md) | `firmable-prospecting` | Build and save a targeted account list from Firmable's database by industry, size, location and more. | [View](https://developer.firmable.ai/marketplace/build-prospecting-list) |
| [Find Lookalike Accounts](plugins/firmable-prospecting/skills/find-lookalike-accounts/SKILL.md) | `firmable-prospecting` | Find more companies like a strong customer or recent win, using Firmable's similarity engine. | [View](https://developer.firmable.ai/marketplace/find-lookalike-accounts) |
| [Hiring-Based Sales Motion](plugins/firmable-prospecting/skills/hiring-based-sales-motion/SKILL.md) | `firmable-prospecting` | Find companies hiring for roles that signal they need what you sell, an active buying motion without waiting for signal agents. | [View](https://developer.firmable.ai/marketplace/hiring-based-sales-motion) |
| [Low-Hanging Fruit Finder](plugins/firmable-prospecting/skills/low-hanging-fruit-finder/SKILL.md) | `firmable-prospecting` | Pick the easiest, highest-fit wins to work first, from a list or a segment. | [View](https://developer.firmable.ai/marketplace/low-hanging-fruit-finder) |
| [Recommend Contacts](plugins/firmable-prospecting/skills/recommend-contacts/SKILL.md) | `firmable-prospecting` | Get a shortlist of the right people to contact at an account, by seniority and department, matched to what you sell. | [View](https://developer.firmable.ai/marketplace/recommend-contacts) |
| [Persona Coverage Audit](plugins/firmable-prospecting/skills/persona-coverage-audit/SKILL.md) | `firmable-prospecting` | Builds an accounts-by-personas coverage matrix so gaps are obvious at a glance instead of buried in a spreadsheet. | [View](https://developer.firmable.ai/marketplace/persona-coverage-audit) |
| [Personalized Outreach Draft](plugins/firmable-prospecting/skills/personalized-outreach/SKILL.md) | `firmable-prospecting` | Draft a personalized first-touch message grounded in real company and contact context. | [View](https://developer.firmable.ai/marketplace/personalised-outreach) |
| [CRM Gap Finder](plugins/firmable-crm-hygiene/skills/crm-gap-finder/SKILL.md) | `firmable-crm-hygiene` | Find records in a Firmable list that are missing key data like email or phone before you push to CRM. | [View](https://developer.firmable.ai/marketplace/crm-gap-finder) |
| [List-to-CRM Readiness Check](plugins/firmable-crm-hygiene/skills/list-to-crm-readiness/SKILL.md) | `firmable-crm-hygiene` | Check which records in a Firmable list have email or phone, and which are missing critical fields, before a CRM push or bulk outreach. | [View](https://developer.firmable.ai/marketplace/list-to-crm-readiness) |
| [CRM Push Prep](plugins/firmable-crm-hygiene/skills/crm-push-prep/SKILL.md) | `firmable-crm-hygiene` | Previews exactly what will be created versus updated, how duplicates are handled, and the estimated cost, then requires you to confirm the list by name before anything gets written. | [View](https://developer.firmable.ai/marketplace/crm-push-prep) |
| [TAM / Market Sizer](plugins/firmable-market-planning/skills/tam-market-sizer/SKILL.md) | `firmable-market-planning` | Get a defensible market-size number for a territory plan or business case: a real count from Firmable's database, not an AI estimate. | [View](https://developer.firmable.ai/marketplace/tam-market-sizer) |
| [Territory White Space Finder](plugins/firmable-market-planning/skills/territory-white-space/SKILL.md) | `firmable-market-planning` | See the ICP-fit accounts in your territory that are not already in any of your Firmable lists: your uncovered market. | [View](https://developer.firmable.ai/marketplace/territory-white-space) |
| [ICP Drift Detector](plugins/firmable-market-planning/skills/icp-drift-detector/SKILL.md) | `firmable-market-planning` | See how many accounts in a list still fit your ICP and which have drifted out. | [View](https://developer.firmable.ai/marketplace/icp-drift-detector) |
| [Signal Agent Explainer](plugins/firmable-market-planning/skills/signal-agent-explainer/SKILL.md) | `firmable-market-planning` | Understand which Firmable signal agents are configured, what each monitors, and what action a hit calls for. | [View](https://developer.firmable.ai/marketplace/signal-agent-explainer) |

## Source

The skill text is generated from `content/marketplace/items` in [Firmable/firmable-developer](https://github.com/Firmable/firmable-developer). Change a skill there first, then regenerate here, so the site and this repo stay the same.
