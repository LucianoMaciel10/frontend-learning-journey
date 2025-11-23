import { Badge, Button, Card, TextInput, Title } from "@tremor/react";
import { useUsersActions } from "../hooks/useUsersActions";
import { useState } from "react";

export function CreateNewUser() {
  const [result, setResult] = useState<'ok' | 'ko' | null>(null)
  const { addUser } = useUsersActions()
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    const form = e.target;
    const formData = new FormData(form);

    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const github = formData.get("github") as string;

    if (!name || !email || !github) {
      return setResult('ko')
    }

    addUser({ name, email, github })
    setResult('ok')
    form.reset()
  };

  return (
    <Card style={{ marginTop: "16px" }}>
      <Title>Create new user</Title>
      <br />

      <form onSubmit={handleSubmit}>
        <TextInput autoComplete="name" name="name" placeholder="Aqui el nombre" />
        <br />
        <TextInput autoComplete="email" name="email" placeholder="Aqui el email" />
        <br />
        <TextInput autoComplete="github" name="github" placeholder="Aqui el usuario de github" />

        <div>
          <Button type="submit" style={{ margin: "16px" }}>
            Crear usuario
          </Button>
          <span>
            {result === 'ok' && <Badge className="bg-green-500/30 text-green-700" style={{outline: 'none'}}>Usuario agregado correctamente</Badge>}
            {result === 'ko' &&  <Badge className="bg-red-500/30 text-red-500">Ingrese los datos necesarios</Badge>}
          </span>
        </div>
      </form>
    </Card>
  );
}
