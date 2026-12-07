# Assignment 05 - AI Smart Expense Assistant

Agent with four custom tools for answering questions about monthly expenses. All the maths is done in JavaScript (expenseData.js), the LLM only explains the results.

## Run

```
npm run expenses
```

Needs GEMINI_API_KEY in .env.

## Tools

| Tool | Input | What it returns |
| --- | --- | --- |
| get_total_expenses | nothing | total spent |
| get_category_expenses | category | total for that category or not found |
| get_expense_breakdown | nothing | spending per category, highest first |
| get_budget_status | proposedAmount (optional) | budget, spent, remaining, and if the new amount fits |

I added the optional proposedAmount to the budget tool so questions like "can I spend 8000 more" are calculated in JS and not by the model.

## Endpoint

POST /expenses/chat

```json
{ "prompt": "How much budget remains?" }
```

Response (200):

```json
{ "response": "You have INR 6,500 remaining from your budget of INR 20,000." }
```

Errors: 400 for empty prompt, 502 if the agent fails.

## Expected values (checked by running the functions directly)

| Question | Answer |
| --- | --- |
| How much have I spent? | INR 13,500 |
| How much did I spend on food? | INR 2,200 |
| Which category is highest? | shopping (INR 5,500) |
| How much budget remains? | INR 6,500 |
| Can I spend another INR 8,000? | No, exceeds by INR 1,500 |
| How can I reduce expenses? | suggestions based on breakdown |
| How much did I spend on rent? | no rent category recorded |

## Screenshots

Screenshots of all the test requests are in the screenshots folder.
