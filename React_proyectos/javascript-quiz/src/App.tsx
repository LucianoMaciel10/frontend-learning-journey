import { Container, Stack, Typography } from "@mui/material";
import "./App.css";
import LogoJS from "./component/LogoJS";
import Start from "./Start";
import { useQuestionsStore } from "./store/questions";
import { Game } from "./Game";

function App() {
  const questions = useQuestionsStore(state => state.questions)
  console.log(questions);
  

  return (
    <main>
      <Container maxWidth='sm'>
        <Stack direction='row' gap='2' alignItems={'center'} justifyContent={'center'}>
          <LogoJS />
          <Typography variant="h2" component='h1' sx={{marginLeft:'15px'}}>JavaScript Quiz</Typography>
        </Stack>

        {questions.length === 0 && <Start />}
        {questions.length > 0 && <Game />}
      </Container>
    </main>
  );
}

export default App;
