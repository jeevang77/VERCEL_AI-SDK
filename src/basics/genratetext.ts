import { generateText } from "ai";
import {google} from "@ai-sdk/google"
import dotenv from "dotenv";
dotenv.config()

const model = google("gemini-3-flash-preview")
const prompt = "what is the capital of westbengal?"

const result = await generateText({model, prompt})

console.log(result.text)