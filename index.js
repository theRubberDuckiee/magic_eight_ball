import { Agent, tool, run, addTraceProcessor, setTracingDisabled } from '@openai/agents';
import boxen from 'boxen';
import { OpenAIAgentsTraceProcessor } from '@braintrust/openai-agents';
import { initLogger } from 'braintrust';
import dotenv from 'dotenv';

dotenv.config();

let logger;
let processor;

try {
  logger = initLogger({
    project: "magic-eight-ball",
  });
  processor = new OpenAIAgentsTraceProcessor(logger);
  setTracingDisabled(false);
  addTraceProcessor(processor);
  console.log("✓ Braintrust logging initialized");
} catch (error) {
  console.log("⚠ Braintrust logging disabled due to initialization error:", error.message);
  setTracingDisabled(true);
}

const magic8BallResponses = [
  "It is certain",
  "It is decidedly so",
  "Without a doubt",
  "Yes definitely",
  "You may rely on it",
  "As I see it, yes",
  "Most likely",
  "Outlook good",
  "Yes",
  "Signs point to yes",
  "Reply hazy, try again",
  "Ask again later",
  "Better not tell you now",
  "Cannot predict now",
  "Concentrate and ask again",
  "Don't count on it",
  "My reply is no",
  "My sources say no",
  "Outlook not so good",
  "Very doubtful"
];

const magic8BallTool = tool({
  name: "magic_8_ball",
  description: "Consult the magic 8-ball for mystical guidance",
  parameters: {
    type: "object",
    properties: {
      question: {
        type: "string",
        description: "The question to ask the magic 8-ball"
      }
    },
    required: ["question"],
    additionalProperties: false
  },
  execute: ({ question }) => {
    const randomIndex = Math.floor(Math.random() * magic8BallResponses.length);
    const response = magic8BallResponses[randomIndex];
    return `The magic 8-ball says: "${response}"`;
  }
});

const agent = new Agent({
  name: "fortune-teller",
  model: "gpt-4o-mini",
  tools: [magic8BallTool],
  instructions: `You are a mystical fortune teller with access to a magical 8-ball. For EVERY question the user asks, you MUST:
1. ALWAYS use the magic_8_ball tool first to consult the mystical oracle
2. Based on the 8-ball's response, provide a fortune teller-style interpretation

You cannot answer questions without consulting the magic 8-ball first. Every response must start by using the magic_8_ball tool.
You must mention that you have consulted the magic 8 ball in your response, but you CAN'T tell the user what it said. It's words are for you alone.`
});

async function main() {
  const question = process.argv[2];

  if (!question) {
    console.log("Please provide a question: node fortune-teller.js 'your question here'");
    process.exit(1);
  }

  try {
    const result = await run(agent, question);
    const fancyOutput = boxen(result.finalOutput, {
      padding: 1,
      margin: 1,
      borderStyle: 'double',
      borderColor: 'magenta',
      backgroundColor: 'black'
    });
    console.log(fancyOutput);
  } catch (error) {
    console.error("Error:", error);
  }
}

main();