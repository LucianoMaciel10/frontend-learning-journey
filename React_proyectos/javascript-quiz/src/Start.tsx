import { Button } from "@mui/material";
import { useQuestionsStore } from "./store/questions";

function Start() {
  const fetchQuestions = useQuestionsStore(state => state.fetchQuestions)

  const handleClick = () => {
    fetchQuestions(5)
  }

  return (
    <Button onClick={handleClick} variant="contained" sx={{marginTop:'20px'}}>
      ¡Empezar!
    </Button>
  )
}

export default Start;
