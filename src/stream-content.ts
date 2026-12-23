import { streamText } from "ai";
import {google} from "@ai-sdk/google"
import dotenv from "dotenv";
dotenv.config()

const model = google("gemini-3-flash-preview")
const prompt = "what is multi head attention?"

const result =  streamText({model, prompt})

for await (const chunk of result.textStream){
    process.stdout.write(chunk)
}