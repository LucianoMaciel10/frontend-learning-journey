import { Button } from "@mui/material"
import useQuestionsData from "./hooks/useQuestionsData"
import { useQuestionsStore } from "./store/questions"

export const Footer = () => {
  const { corrects, incorrects, noAnswers } = useQuestionsData()

  const reset = useQuestionsStore(state => state.reset)

  return (
    <footer style={{marginTop: '16px'}}>
      <strong>✅ {corrects} - ❌ {incorrects} incorrectas - ❓ {noAnswers} sin responder</strong>
      <div style={{ marginTop:'10px'}}>
        <Button
          onClick={() => reset()}
        >
          Resetear juego
        </Button>
      </div>
    </footer>
  )
}