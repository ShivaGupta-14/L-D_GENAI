# Assignment 03 - AI Career Research Assistant

Agent made with LangChain createAgent and Tavily search. It searches current job requirements for a role, compares them with the student's skills and gives a learning roadmap with sources.

## Run

```
npm run career
```

Needs GEMINI_API_KEY and TAVILY_API_KEY in .env.

## Endpoint

POST /career/analyze

```json
{
  "targetRole": "Backend Developer",
  "currentSkills": ["JavaScript", "Node.js", "Express", "MongoDB"],
  "experienceLevel": "Fresher",
  "location": "India",
  "weeksAvailable": 4
}
```

weeksAvailable is optional (bonus), default is 4. currentSkills can be an empty array.

Response (200):

```json
{
  "response": "1. Current market requirements ... 6. Sources ..."
}
```

Errors:
- 400 if targetRole, experienceLevel or location is missing, or currentSkills is not an array of strings
- 502 if Gemini or Tavily fails

The terminal prints every tool call ([tool call] and [tool result]) so you can check that the search actually happened. The client only gets the final answer.

## Test cases

1. Frontend Developer with React skills
2. Backend Developer with Node.js skills
3. AI Engineer with empty skills array
4. Same role but location Germany instead of India
5. Wrong TAVILY_API_KEY to check search failure
6. Missing targetRole (400)

## Screenshots

Screenshots of all the test requests are in the screenshots folder.
