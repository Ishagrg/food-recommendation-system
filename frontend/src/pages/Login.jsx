import { Link } from 'react-router-dom';
import { useAuth } from '../AuthContext.jsx';
import AuthPage from '../components/AuthPage.jsx';
import TextField from '../components/TextField.jsx';

export default function Login() {
  const { logIn } = useAuth();

  return (
    <AuthPage
      title="Welcome back"
      button="Log in"
      onSubmit={(details) => logIn('/auth/login', details)}
      footer={<>New here? <Link to="/register" className="text-link">Create an account</Link></>}
    >
      <TextField label="Email" name="email" type="email" autoComplete="email" />
      <TextField label="Password" name="password" type="password" autoComplete="current-password" />
    </AuthPage>
  );
}
