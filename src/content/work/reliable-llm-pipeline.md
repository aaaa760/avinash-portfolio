---
title: Reliable LLM pipeline
summary: Turning business rules into structured, searchable records with a four-stage pipeline and automatic recovery.
area: Production AI
order: 1
tools: [Python, FastAPI, SQS, OpenAI, Prometheus]
---
## The problem

Business rules arrive as documents, while search needs a consistent representation. The pipeline had to translate those rules into a common schema and recover when background processing failed.

## What I built

I built the Rule Processor, a four-stage pipeline that used an LLM to transform rule descriptions into structured records. The resulting records used a common ontology and embeddings made them discoverable through semantic search.

## Handling failures

I implemented automatic retries with exponential backoff around the dead-letter queue. Monitoring through Prometheus, Grafana, and CloudWatch gave the team visibility into processing failures and recovery.

The design treated recovery as part of the processing flow. Splitting the job into stages also made it easier to reason about where work failed and what needed attention.
