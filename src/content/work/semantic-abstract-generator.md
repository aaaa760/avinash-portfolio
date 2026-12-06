---
title: Semantic Abstract Generator
summary: Fine-tuning T5 to generate research abstracts and evaluating outputs against human-written references.
area: Applied ML
order: 2
tools: [T5, PyTorch Lightning, Hugging Face]
repository: https://github.com/aaaa760/Semantic-Abstract-Generator
---
## The problem

Generating an abstract requires condensing a long technical document while retaining its main ideas. I explored whether fine-tuning T5 could produce abstracts that stayed semantically close to reference summaries.

## What I built

I used Hugging Face Transformers and PyTorch Lightning to fine-tune T5-base for abstract generation. The project covers model training and evaluation against human-written reference abstracts.

## Evaluation

I used cosine similarity and semantic scoring to compare generated text with the references. Semantic similarity captures whether the texts are close in meaning. Factual consistency would need a separate check against the source paper.
