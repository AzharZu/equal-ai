# eQual

A preliminary multilingual information-completeness checker for AI-generated loan answers.

Proposed by Azhar Zulkharnay for the NFTE World Series of Innovation Responsible AI challenge. Developed with substantial AI assistance.

## Run locally
Open docs/index.html in a browser. No API key or server required.
Run node tests/evaluate.js to reproduce the challenge-set evaluation.

## Scope
Six proposed Minimum Information Standard (MIS) topics: nominal interest rate, APR, additional fees, repayment term, late-payment penalties, total repayment amount. This is a research prototype, not a legally validated lending standard or financial advice.

The checker flags missing or unclear information and requests verified source material or human review. It cannot establish accuracy, regulatory compliance, or fairness. Synthetic examples are not independent human-labelled evidence. No customer data, production deployment or commercial validation.

## Next steps
Independent native-speaker annotations, comparable real model outputs, and evaluation against verified lender documents. Report precision and recall by language; do not infer fairness from aggregate accuracy alone.
