# Week 1 Assignments - AI Engineering

All six week 1 assignments. Each one is a separate Express server in its own folder.

| # | Folder | Endpoint | Uses |
| --- | --- | --- | --- |
| 01 | 01-customer-support | POST /support/reply | Gemini SDK |
| 02 | 02-interview-evaluator | POST /interview/evaluate | LangChain invoke |
| 03 | 03-career-research | POST /career/analyze | Agent + Tavily |
| 04 | 04-university-helpdesk | POST /helpdesk/chat | Agent + 1 custom tool |
| 05 | 05-expense-assistant | POST /expenses/chat | Agent + 4 custom tools |
| 06 | 06-shopping-advisor | POST /shopping/chat | Agent + custom tools + Tavily |

The common folder has the shared LangChain model setup and helpers for logging tool calls and getting the final answer.

## Setup

```
npm install
cp .env.example .env
```

Then fill in .env:

```
GEMINI_API_KEY=...
GEMINI_MODEL=gemini-3.5-flash-lite
TAVILY_API_KEY=...   (only needed for 03 and 06)
PORT=3000
```

## Run

```
npm run support     # 01
npm run interview   # 02
npm run career      # 03
npm run helpdesk    # 04
npm run expenses    # 05
npm run shopping    # 06
```

All of them run on port 3000 by default, so run one at a time (or change PORT). I did not use 5000 because on Mac the AirPlay receiver already uses that port.

## Common behaviour

- 400 when the request body is invalid (checked before calling the model)
- 502 when Gemini or Tavily fails or the answer is empty
- 200 with `{ "response": "..." }` on success
- for the agents, tool calls are printed in the terminal but only the final answer is sent back

See the README inside each folder for request examples and test cases.
