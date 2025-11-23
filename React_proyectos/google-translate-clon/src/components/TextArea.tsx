/* eslint-disable react/react-in-jsx-scope */
import { Form } from "react-bootstrap";
import { SectionType } from "../types.d";

interface Props {
  type: SectionType
  value: string
  loading?: boolean
  onChange: (language: string) => void
}

const commonStyles = { border: 0, height: '200px' }

const getPlaceholder = ({ type, loading }: { type: SectionType, loading?: boolean }) => {
  if (type === SectionType.From) return 'Introducir texto'
  if (loading) return 'Cargando...'
  return 'Traduccion'
}

export const TextArea = ({ type, onChange, loading, value }: Props) => {
  const styles = type === SectionType.From
    ? commonStyles
    : { ...commonStyles, backgroundColor: '#f5f5f5'}

  const handleChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    onChange(event.target.value)
  }

  return (
    <Form.Control
      autoFocus={type === SectionType.From }
      as="textarea"
      placeholder={getPlaceholder({ type, loading })}
      disabled={type === SectionType.To}
      onChange={handleChange}
      style={styles}
      value={value}
    />
  );
};
