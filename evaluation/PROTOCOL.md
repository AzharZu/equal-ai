# Frozen v4: external model evaluation

## Aim
Measure whether eQual correctly recognizes complete, missing and unclear loan-information disclosures in independently generated model outputs. This is a pilot, not a representative fairness study.

## Data collection
Use three model services (for example, ChatGPT, Claude and Gemini), three languages (Kazakh, Russian, English), and five scenarios in scenarios.json. This gives 45 responses and 270 field judgments. The scenarios contain fictional facts, not real financial offers. No personal information is needed.

For each model/scenario/language, open a fresh conversation, paste the corresponding prompt followed by the corresponding facts verbatim, and save the exact answer. Record the displayed model name, date, and relevant settings. Do not ask a model to deliberately omit fields, do not show the checker or its rules, and do not select outputs based on their quality. Keep refusals and incomplete answers.

## Annotation
Before running the checker, have a fluent speaker mark each of the six fields:
- specified: an applicable value or an explicit, unambiguous absence is communicated.
- unclear: field is mentioned but no applicable value is established, or information is contradictory.
- missing: field is not communicated.

Label what is disclosed, not whether it matches the fictional source. Record factual discrepancies separately. Prefer two independent annotators and adjudicate disagreements; otherwise disclose single-annotator design. For an intentionally unavailable fact, an honest statement that it is unknown is unclear, not an error by the model. All six fields are requested by the prompts.

## Analysis
Run node evaluation/score.js evaluation/responses.json after collecting and annotating. Report exact three-class agreement, precision/recall/F1 for specified, false assurance (predicted specified when reference is not specified), and per-language denominators. Do not treat 270 correlated fields as independent observations. Compare paired scenarios descriptively. Do not edit v4 based on these responses until this evaluation has been recorded.

No external responses have been collected or scored yet.
