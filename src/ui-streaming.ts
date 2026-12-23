import { streamText, toUIMessageStream, readUIMessageStream } from "ai";
import {google} from "@ai-sdk/google"
import dotenv from "dotenv";
dotenv.config()


const model = google("gemini-3-flash-preview")
const prompt = "what is multi head attention?"

const result =  streamText({model, prompt})

for await (const chunk of readUIMessageStream({
    stream : toUIMessageStream({stream : result.stream}),
})) {
    console.log(chunk)
}