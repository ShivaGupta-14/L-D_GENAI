# Assignment 04 - AI University Helpdesk Agent

Agent with one custom tool (get_university_information) that reads from fictional university data. No Tavily here, all answers come from the tool.

## Run

```
npm run helpdesk
```

Needs GEMINI_API_KEY in .env.

## Files

- universityData.js: the data and the normal lookup function (handles case, spaces and a few other words like "exam" or "fee")
- index.js: the tool (with zod schema), the agent and the express route

## Endpoint

POST /helpdesk/chat

```json
{ "prompt": "What happens if my attendance is 70%?" }
```

Response (200):

```json
{ "response": "The minimum attendance required is 75%, so 70% is below the requirement..." }
```

Errors: 400 for empty prompt, 502 if the agent fails.

Every time the tool runs it prints the topic in the terminal.

## Test cases

1. Can I enter the library at 9 PM?
2. When must I pay fees?
3. Is 70% attendance enough?
4. When are exams and fees due? (tool called two times)
5. What is the hostel Wi-Fi password? (not available)
6. Am I guaranteed a scholarship with 9.2 CGPA? (eligible to apply, not guaranteed)

## Screenshots

Screenshots of all the test requests are in the screenshots folder.
