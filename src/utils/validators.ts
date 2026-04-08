export interface LoginErrors {
  username?: string;
  password?: string;
}

export function validateLogin(username: string, password: string): LoginErrors {
  const errors: LoginErrors = {};

  if (!username.trim()) {
    errors.username = "O usuário é obrigatório.";
  } else if (username.trim().length < 3) {
    errors.username = "O usuário deve ter pelo menos 3 caracteres.";
  }

  if (!password.trim()) {
    errors.password = "A senha é obrigatória.";
  } else if (password.trim().length < 4) {
    errors.password = "A senha deve ter pelo menos 4 caracteres.";
  }

  return errors;
}