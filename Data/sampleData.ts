export interface Answer {
  options: string;
  isTrue: boolean;
}
export interface Questions {
  question: string;
  answers: Answer[];
  explanation: string;
}

export interface QuestionData {
  topic: string;
  questions: Questions[];
}

export const questionsData: QuestionData = {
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
      explanation: `Are you stuck? Setting up Tailwind with Vite can be a bit different across different build tools. 
  Check our framework guides to see if we have more specific instructions for your particular setup.`,
    },
    {
      question: "second question",
      answers: [
        { options: "answer ONe ", isTrue: true },
        { options: "answer TWO ", isTrue: false },
        { options: "answer THREE ", isTrue: false },
        { options: "answer FOUR ", isTrue: false },
      ],
      explanation: `Are you stuck? Setting up Tailwind with Vite can be a bit different across different build tools. 
  Check our framework guides to see if we have more specific instructions for your particular setup.`,
    },
    {
      question: "third question",
      answers: [
        { options: "answer ONe ", isTrue: false },
        { options: "answer TWO ", isTrue: false },
        { options: "answer THREE ", isTrue: true },
        { options: "answer FOUR ", isTrue: false },
      ],
      explanation: `Are you stuck? Setting up Tailwind with Vite can be a bit different across different build tools. 
  Check our framework guides to see if we have more specific instructions for your particular setup.`,
    },
  ],
};

export interface AnswerOptions {
  options: string[];
}

export const aswerOptions: AnswerOptions = {
  options: ["option one", "option two", "option three"],
};
