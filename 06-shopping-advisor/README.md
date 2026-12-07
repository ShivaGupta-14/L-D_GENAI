# Assignment 06 - AI Shopping Advisor and Market Comparison Agent

Agent that uses our store catalogue (custom tools) and Tavily web search for online price comparison.

## Run

```
npm run shopping
```

Needs GEMINI_API_KEY and TAVILY_API_KEY in .env.

## Tools

| Tool | Type | What it does |
| --- | --- | --- |
| search_product | custom | find one product by name (exact, then partial match) |
| filter_products | custom | filter by category, maxPrice (inclusive) and minRamGB, includes stock info |
| check_stock | custom | availability of a product |
| calculate_total | custom (bonus) | total price of selected products and quantities, checks the budget |
| Tavily search | external | online prices and specs |

RAM is stored like "16GB" so I convert it to a number with parseInt. Accessories have no RAM, so they are left out when minRamGB is given.

Out of stock products are still returned by filter_products (with inStock: false) but the agent is told not to recommend them as buyable.

## Endpoint

POST /shopping/chat

```json
{ "prompt": "I am a software engineering student looking for a laptop within 60000 with at least 16GB RAM. What should I buy from your store?" }
```

Response (200):

```json
{ "response": "From our store the ASUS Vivobook (16GB RAM, INR 55,000) is the best option..." }
```

Errors: 400 for empty prompt, 502 if the agent fails.

## Test cases

| Prompt | Expected |
| --- | --- |
| Price of MacBook Air? | INR 90,000 from store tool |
| Laptops under or equal to INR 60,000? | Lenovo, ASUS, Dell (Dell out of stock) |
| Is Dell Inspiron available? | Out of stock |
| Recommend an available 16GB laptop within INR 60,000 | ASUS Vivobook |
| Compare ASUS Vivobook with online prices | store tool + Tavily, says model may differ |
| Laptop and accessories within INR 60,000 | multiple tools + calculate_total |
| What is an operating system? | direct answer, no tools |

## Screenshots

Screenshots of all the test requests are in the screenshots folder.
