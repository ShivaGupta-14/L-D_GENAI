import { getText } from "./llm.js";

// prints which tools the agent actually called, so we can see it in terminal
export function logToolCalls(messages) {
  for (const msg of messages) {
    if (msg.tool_calls && msg.tool_calls.length > 0) {
      for (const call of msg.tool_calls) {
        console.log("[tool call]", call.name, JSON.stringify(call.args));
      }
    }
    if (msg.type === "tool" || msg._getType?.() === "tool") {
      const preview = String(msg.content).slice(0, 150).replace(/\s+/g, " ");
      console.log("[tool result]", msg.name, ":", preview);
    }
  }
}

// last message of the agent is the final answer
export function getFinalAnswer(result) {
  const messages = result?.messages ?? [];
  return getText(messages.at(-1));
}
