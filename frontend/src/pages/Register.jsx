import { Link } from 'react-router-dom';
import { useAuth } from '../AuthContext.jsx';
import AuthPage from '../components/AuthPage.jsx';
import TextField from '../components/TextField.jsx';

export default function Register() {
  const { logIn } = useAuth();

  return (
    <AuthPage
      title="Eat what you like"
      button="Create account"
      onSubmit={(details) => logIn('/auth/register', details)}
      footer={<>Already registered? <Link to="/login" className="text-link">Log in</Link></>}
    >
      <TextField label="Name" name="name" autoComplete="name" maxLength="60" />
      <TextField label="Email" name="email" type="email" autoComplete="email" />
      <TextField
        label="Password"
        hint="at least 8 characters"
        name="password"
        type="password"
        minLength="8"
        maxLength="72"
        autoComplete="new-password"
      />
    </AuthPage>
  );
}
