# Assignment 01 - AI Customer Support Assistant

Backend that writes customer support replies using Gemini SDK. The replies are based on the company policies only.

## Setup

From the root folder:

```
npm install
cp .env.example .env
```

Put your GEMINI_API_KEY in the .env file.

## Run

```
npm run support
```

Server starts on port 3000 (or PORT from .env).

## Endpoint

POST /support/reply

Request body:

```json
{
  "customerName": "Rahul",
  "complaint": "I received a damaged product yesterday.",
  "tone": "professional"
}
```

tone can be professional, friendly or apologetic.

Response (200):

```json
{
  "response": "Dear Rahul, ..."
}
```

Errors:
- 400 if customerName or complaint is missing/empty or tone is not allowed
- 502 if Gemini fails or gives empty text

## Test cases

1. Damaged product, professional tone
2. Return after 15 days, friendly tone
3. Refund approved 2 days ago, apologetic tone
4. Empty complaint (got 400)
5. Asking for 10000 rs compensation (no promise made)
6. Cancel an order that is already shipped

curl example:

```
curl -X POST http://localhost:3000/support/reply -H "Content-Type: application/json" -d '{"customerName":"Rahul","complaint":"I received a damaged product yesterday.","tone":"professional"}'
```

## Screenshots

Screenshots of all the test requests are in the screenshots folder.
