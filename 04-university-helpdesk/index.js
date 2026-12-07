import express from "express";
import * as z from "zod";
import { createAgent, tool } from "langchain";
import { createLLM, isValidText } from "../common/llm.js";
import { logToolCalls, getFinalAnswer } from "../common/agentHelpers.js";
import { getUniversityInformation } from "./universityData.js";

const app = express();
app.use(express.json());

const llm = createLLM(0.2);

const universityTool = tool(
  async ({ topic }) => {
    console.log("Tool get_university_information called with topic:", topic);
    const result = getUniversityInformation(topic);
    return JSON.stringify(result);
  },
  {
    name: "get_university_information",
    description:
      "Gets official university information for one topic. " +
      "Available topics: attendance, examination, fees, library, assignments, scholarship. " +
      "Call it once for each topic the student asks about.",
    schema: z.object({
      topic: z
        .string()
        .describe("one topic, for example attendance, examination, fees, library, assignments or scholarship"),
    }),
  }
);

const agent = createAgent({
  model: llm,
  tools: [universityTool],
  systemPrompt: `
You are a helpdesk assistant for a university.

- For any question about university rules, dates or policies you MUST use the
  get_university_information tool. Do not answer these from your own knowledge.
- The known topics are: attendance, examination, fees, library, assignments, scholarship.
- If a question is about more than one topic, call the tool for each topic.
- If the tool says no information is available, tell the student that this
  information is not available and they should contact the university office.
- Only say what the tool result says. Do not invent extra consequences or rules.
- Answer the student's actual question. Compare their situation with the rule and
  say clearly yes or no. For example if they have 70% attendance, say it is below
  the required 75%, not just repeat the rule.
- Being eligible to apply for a scholarship does not mean it is guaranteed.
  If someone asks if they are guaranteed, say they can apply but it is not guaranteed.
- Keep answers short and simple.
`,
});

app.post("/helpdesk/chat", async (req, res) => {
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
  console.log("University helpdesk running on port " + PORT);
});
