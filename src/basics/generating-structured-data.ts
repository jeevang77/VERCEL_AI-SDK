import { generateText, Output } from 'ai';
import { google } from "@ai-sdk/google";
import { z } from 'zod';
import dotenv from "dotenv"
dotenv.config()

const model = google("gemini-3-flash-preview")
const prompt = "what is the selfattention?"

const  result  = await generateText({
  model,
  prompt,
  output : Output.object({
    schema : z.object({
      facts: z
      .array(z.string())
      .describe(
        "facts about the self attention, write as you are a ai researcher"
      )
    })

  })
}) 

console.log(result.output)