import { ChatOpenAI } from "@langchain/openai";
import express from "express";
//use for loading environment variables from a .env file
import dotenv from "dotenv";
dotenv.config();

const app = express();
const port = 3000;

//create a new instance of the ChatOpenAI model
// with the specified model name and API key
const model = new ChatOpenAI({
  modelName: "gpt-4o-mini",
  openAIApiKey: process.env.OPENAI_API_KEY,
});

async function chat() {
  const response = await model.invoke("top 5 fruits");
  //in content we will get the response from the model
  console.log(response.content);
}
chat();

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
