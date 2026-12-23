import { generateText } from "ai";
import {google} from "@ai-sdk/google"
import dotenv from "dotenv";
dotenv.config()

const model = google("gemini-3-flash-preview")
const prompt = "what is kqv caching?"
const system_prompt = "you are an AI mentor , answer concisely and explain with examples."

const result = await generateText(
    {model,
     prompt,
     instructions : system_prompt
    })

console.log(result.text)