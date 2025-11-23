import { create } from "zustand";
import { type Question } from "../types";
import confetti from 'canvas-confetti'
import { persist } from "zustand/middleware";

interface State {
  questions: Question[];
  currentQuestion: number;
  fetchQuestions: (limit: number) => Promise<void>;
  selectAnswer: (questionId: number, answerIndex: number) => void;
  goNextQuestion: () => void
  goPreviousQuestion: () => void
}

export const useQuestionsStore = create<State>()(persist((set, get) => {
  return {
    questions: [],
    currentQuestion: 0,

    fetchQuestions: async (limit) => {
      const res = await fetch("http://localhost:5173/data.json");
      const json = await res.json();

      const questions = json.sort(() => Math.random() - 0.5).slice(0, limit);
      set({ questions });
    },

    selectAnswer: (questionId, answerIndex) => {
      const { questions } = get();
      const newQuestions = structuredClone(questions);
      const indexQuestion = newQuestions.findIndex(
        (question) => question.id === questionId
      );
      const questionInfo = newQuestions[indexQuestion];
      const isCorrectSelectAnswer = questionInfo.correctAnswer === answerIndex;
      if (isCorrectSelectAnswer) confetti()
      newQuestions[indexQuestion] = {
        ...questionInfo,
        isCorrectUserAnswer: isCorrectSelectAnswer,
        userSelectedAnswer: answerIndex,
      };
      set({ questions: newQuestions });
    },

    goNextQuestion: () => {
      const { currentQuestion, questions } = get()
      const nextQuestion = currentQuestion + 1

      if(nextQuestion < questions.length) { 
        set({
          currentQuestion: nextQuestion
        })
      }
    }, 

    goPreviousQuestion: () => {
      const { currentQuestion } = get()
      const nextQuestion = currentQuestion - 1
      
      if(nextQuestion >= 0) { 
        set({
          currentQuestion: nextQuestion
        })
      }
    },

    reset: () => {
      set({ currentQuestion: 0, questions: [] })
    }
  };
}, {
  name: 'questions'
}
));
