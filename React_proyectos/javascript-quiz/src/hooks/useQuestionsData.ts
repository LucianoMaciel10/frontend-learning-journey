import { useQuestionsStore } from "../store/questions";

function useQuestionsData() {
  const questions = useQuestionsStore(state => state.questions)
  
  const corrects = questions.filter(question => question.isCorrectUserAnswer).length
  const incorrects = questions.filter(question => question.isCorrectUserAnswer === false).length
  const noAnswers = questions.filter(question => question.userSelectedAnswer == null).length

  return { corrects, incorrects, noAnswers }
}

export default useQuestionsData;
