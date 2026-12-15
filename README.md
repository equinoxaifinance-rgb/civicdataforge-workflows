# CivicDataForge Workflows & Apify MCP Starter Pack

Free, production-ready **n8n JSON workflow templates** and **Apify MCP configs** for B2B lead generation, paid ad intelligence, Amazon FBA defect monitoring, and US public-record pipelines.

## 1-Click n8n Templates (`templates/`)
Import any `.json` file directly into n8n (**Workflows → Import from File**) and connect native n8n Credentials:

1. [`01-reddit-buying-intent-to-slack.json`](./templates/01-reddit-buying-intent-to-slack.json) — **Reddit Buying-Intent Lead Radar: Pre-Scored AI Replies, Sheets CRM & Slack** (`$0.90/1k` raw · `+$1.00/1k` deterministic intent classifier before OpenAI runs, server-side `watchlist` dedup + comment-grounded reply drafting + Hot/Warm Sheets logging + `Error Trigger`)
2. [`02-amazon-fba-defect-spike-to-slack.json`](./templates/02-amazon-fba-defect-spike-to-slack.json) — **Weekly Amazon FBA Defect-Spike Early Warning → Slack** (Zero login cookies required; tracks 5★ histogram + aspect pos/neg jumps)
3. [`03-high-ticket-building-permits-10-cities.json`](./templates/03-high-ticket-building-permits-10-cities.json) — **Daily $50k+ US Building Permit Leads (10 Cities) → CRM/Slack** (`$2.00/1k` across NYC, Chicago, LA, Dallas, Austin, Seattle, SF, DC Metro, New Orleans, Cincinnati)
4. [`04-competitor-ads-google-linkedin-spy.json`](./templates/04-competitor-ads-google-linkedin-spy.json) — **Weekly Competitor Ad & Tech-Stack Spy (Google + LinkedIn) → Slack** (`$1.20–$1.50/1k` flat all-in)
5. [`05-daily-new-ats-jobs-5-platforms.json`](./templates/05-daily-new-ats-jobs-5-platforms.json) — **Daily New ATS Tech & Sales Jobs (5 Platforms) → Slack** (`$1.00/1k`, Greenhouse/Lever/Ashby/SmartRecruiters/Workable)

## AI Agent / MCP Setup
See [`MCP-INTEGRATION-GUIDE.md`](./MCP-INTEGRATION-GUIDE.md) for Claude Desktop, Cursor, and n8n AI Agent configs across all 20 MCP-tagged `civicdataforge` Actors.

---
*Built by [Steel Lantern](https://steellantern.com) · Need a custom enterprise data feed or 24/7 AI receptionist? Check out [Neverclosed](https://tryneverclosed.com) and [CivicDataForge](https://civicdataforge.steellantern.com).*
