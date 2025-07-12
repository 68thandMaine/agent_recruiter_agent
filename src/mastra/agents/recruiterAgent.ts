import { Agent } from '@mastra/core/agent';
import { openai } from "@ai-sdk/openai";

export const recruiterAgent = new Agent({
  name: 'Recruiter Agent',
  instructions: 'An agent that helps with recruitment tasks like screening candidates.',
  model: openai('gpt-4.1-nano')
})