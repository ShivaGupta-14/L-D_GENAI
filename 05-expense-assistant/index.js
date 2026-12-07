import express from "express";
import * as z from "zod";
import { createAgent, tool } from "langchain";
import { createLLM, isValidText } from "../common/llm.js";
import { logToolCalls, getFinalAnswer } from "../common/agentHelpers.js";
import {
  getTotalExpenses,
  getCategoryExpenses,
  getExpenseBreakdown,
  getBudgetStatus,
} from "./expenseData.js";

const app = express();
app.use(express.json());

const llm = createLLM(0.2);

const totalTool = tool(
  async () => {
    console.log("Tool get_total_expenses called");
    return JSON.stringify(getTotalExpenses());
  },
  {
    name: "get_total_expenses",
    description: "Returns the total amount spent this month in INR.",
    schema: z.object({}),
  }
);

const categoryTool = tool(
  async ({ category }) => {
    console.log("Tool get_category_expenses called with category:", category);
    return JSON.stringify(getCategoryExpenses(category));
  },
  {
    name: "get_category_expenses",
    description:
      "Returns how much was spent in one category (like food or travel). " +
      "Tells if the category has no recorded expenses.",
    schema: z.object({
      category: z.string().min(1).describe("expense category name, for example food"),
    }),
  }
);

const breakdownTool = tool(
  async () => {
    console.log("Tool get_expense_breakdown called");
    return JSON.stringify(getExpenseBreakdown());
  },
  {
    name: "get_expense_breakdown",
    description:
      "Returns spending grouped by category, sorted from highest to lowest. " +
      "Use it to find the highest category or to give saving suggestions.",
    schema: z.object({}),
  }
);

const budgetTool = tool(
  async ({ proposedAmount }) => {
    console.log("Tool get_budget_status called with proposedAmount:", proposedAmount);
    return JSON.stringify(getBudgetStatus(proposedAmount));
  },
  {
    name: "get_budget_status",
    description:
      "Returns the monthly budget, total spent and remaining balance. " +
      "If the user wants to know if they can spend some amount, pass it as proposedAmount " +
      "and it will calculate if it fits and by how much it exceeds.",
    schema: z.object({
      proposedAmount: z
        .number()
        .optional()
        .describe("optional new amount in INR the user wants to spend"),
    }),
  }
);

const agent = createAgent({
  model: llm,
  tools: [totalTool, categoryTool, breakdownTool, budgetTool],
  systemPrompt: `
You are a personal expense assistant. All amounts are in INR for one month.

- Always use the tools to get numbers. Never calculate totals yourself and never guess.
- Use more than one tool if the question needs it.
- If a category has no recorded expenses, say so and mention the categories that exist.
- When giving saving suggestions, base them on the actual breakdown from the tool.
  Make it clear that suggestions are your advice, while the numbers come from the data.
- Write amounts like INR 13,500.
`,
});

app.post("/expenses/chat", async (req, res) => {
  const { prompt } = req.body ?? {};

  if (!isValidText(prompt)) {
    return res.status(400).json({ error: "A non-empty prompt is required" });
  }

  try {
    const result = await agent.invoke({
      messages: [{ role: "user", content: prompt.trim() }],
    });

    logToolCalls(result.messages);

    const answer = getFinalAnswer(result);
    if (!answer) {
      return res.status(502).json({ error: "AI returned an empty response" });
    }
    return res.status(200).json({ response: answer });
  } catch (error) {
    console.error("Agent failed:", error.message);
    return res.status(502).json({ error: "AI service failed" });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Expense assistant running on port " + PORT);
});
