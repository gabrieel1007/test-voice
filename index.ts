import OpenAI from "openai";
import { instructions } from "./instructions";
import { apikey } from "./secrets";

const text = `A Polícia Federal deflagrou, nesta terça-feira, 18, operação para apurar a atuação de uma organização criminosa 
envolvida em lavagem de dinheiro mediante operador financeiro`;

const client = new OpenAI({
  apiKey: apikey,
});

const run = async () => {
  const response = await client.audio.speech.create({
    model: "gpt-4o-mini-tts",
    voice: "alloy",
    input: text,
    instructions,
    response_format: "mp3",
  });

  const audio = Buffer.from(await response.arrayBuffer());
  await Bun.write("output.mp3", audio);
};

run();
