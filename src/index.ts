import app from "./app";
import { Request, response, Response } from "express";
import { questionsData } from "../Data/sampleData";
import { aswerOptions } from "../Data/sampleData";
import { main } from "./gemini";
app.get("/", (req: Request, res: Response) => {
  try {
    let query = req.body;
    console.log(query);
  } catch (error) {}
  res.send("hello");
});

// function to create the promt to get best matched options for the topic

const createPrompt = (question: string): string => {
  return `Create 1 to 5 options for the topic "${question}" in the following exact format:

{ "options": ["option one", "option two", "option three"] }

Rules:
- Only return a valid JavaScript object
- Do not add explanations, comments, or extra text`;
};

//function to create promt for questions and answers based on the selected topic

const creatQuestionPromt = (option: string): string => {
  return `create 5 questions and 4 answer options for each question with one right answer and explanation for the right answer for the topic ${option} in the following format :
  {
  topic: "The main topic from ai",
  questions: [
    {
      question: "first question",
      answers: [
        {
          options:
            "answer ONe is aslfikjsad sdfijsd;fkjds;kfjasiuehibdsouygdhcljdc hdiufhcidpuch ediwuchewoiudcheddfiuew fdiuch ",
          isTrue: true,
        },
        { options: "answer TWO ", isTrue: false },
        { options: "answer THREE ", isTrue: false },
        { options: "answer FOUR ", isTrue: false },
      ],
      explanation: "Are you stuck? Setting up Tailwind with Vite can be a bit different across different build tools. 
  Check our framework guides to see if we have more specific instructions for your particular setup.",
    },
    {
      question: "second question",
      answers: [
        { options: "answer ONe ", isTrue: true },
        { options: "answer TWO ", isTrue: false },
        { options: "answer THREE ", isTrue: false },
        { options: "answer FOUR ", isTrue: false },
      ],
      explanation: "Are you stuck? Setting up Tailwind with Vite can be a bit different across different build tools. 
  Check our framework guides to see if we have more specific instructions for your particular setup.",
    },
    {
      question: "third question",
      answers: [
        { options: "answer ONe ", isTrue: false },
        { options: "answer TWO ", isTrue: false },
        { options: "answer THREE ", isTrue: true },
        { options: "answer FOUR ", isTrue: false },
      ],
      explanation: "Are you stuck? Setting up Tailwind with Vite can be a bit different across different build tools. 
  Check our framework guides to see if we have more specific instructions for your particular setup.",
    },
  ],
};`;
};

app.post("/", async (req, res) => {
  try {
    let query = req.body.query;
    if (query) {
      let promt = createPrompt(query);
      const aiResponse = await main(promt);
      res.status(200).json(aiResponse);
    }
  } catch (error) {
    console.log(error);
  }
});

app.post("/selection", async (req, res) => {
  console.log("selection called ");
  try {
    let query = req.body.selection;
    console.log("query", query);
    if (query) {
      const promt = creatQuestionPromt(query);
      const response = await main(promt);
      console.log(response);
      res.status(200).json(response);
    }
  } catch (error) {
    console.log(error);
  }
});
app.listen(5000, () => {
  console.log("app running on port 5000");
});
