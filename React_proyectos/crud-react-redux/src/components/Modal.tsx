import { Button, Modal, ModalHeader, ModalBody, ModalFooter, Label, Input } from 'reactstrap';
import { User } from '../store/users/slice';
import { useUsersActions } from '../hooks/useUsersActions';
import { useState, useEffect } from 'react';
import { toast } from 'sonner';

interface Props {
  modal: boolean;
  toggle: () => void;
  user: User;
}

function ModalComponent({ modal, toggle, user }: Props) {
  const { editUser } = useUsersActions();
  
  // State variables with default empty string to prevent "undefined" issues
  const [email, setEmail] = useState(user.email || "");
  const [name, setName] = useState(user.name || "");
  const [github, setGithub] = useState(user.github || "");

  // Update state when user prop changes
  useEffect(() => {
    setEmail(user.email || "");
    setName(user.name || "");
    setGithub(user.github || "");
  }, [user]);

  // Handle input changes
  const handleChangeEmail = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
  };

  const handleChangeName = (e: React.ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value);
  };

  const handleChangeGithub = (e: React.ChangeEvent<HTMLInputElement>) => {
    setGithub(e.target.value);
  };

  // Handle form submission
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Create the user object to send
    const updatedUser = {
      id: user.id, // Assuming 'user' has an 'id' field
      email,
      name,
      github
    };

    editUser(updatedUser); // Call editUser with the updated data
    toast.success(`Usuario ${updatedUser.name} modificado correctamente`)
    toggle(); // Close the modal
  };

  return (
    <div>
      <Modal centered isOpen={modal} toggle={toggle}>
        <ModalHeader toggle={toggle}>Edición de datos del usuario</ModalHeader>
        <form onSubmit={handleSubmit}>
          <ModalBody style={{display: 'flex', width: '100%', flexDirection: 'column'}}>
            <Label>
              Nombre
              <Input
                onChange={handleChangeName}
                name='name'
                type="text"
                placeholder='Editar nombre'
                value={name}
                autoComplete="name"
              />
            </Label>
            <br />
            <Label>
              Email
              <Input
                onChange={handleChangeEmail}
                name='email'
                type="text"
                placeholder='Editar email'
                value={email}
                autoComplete="email"
              />
            </Label>
            <br />
            <Label>
              Github
              <Input
                onChange={handleChangeGithub}
                name='github'
                type="text"
                placeholder='Editar github'
                value={github}
                autoComplete="github"
              />
            </Label>
          </ModalBody>
          <ModalFooter>
            <Button color="danger" onClick={toggle}>
              Cancelar
            </Button>
            <Button color="success" type='submit'>
              Editar usuario
            </Button>
          </ModalFooter>
        </form>
      </Modal>
    </div>
  );
}

export default ModalComponent;
