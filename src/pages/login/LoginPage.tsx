import { useMemo, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { validateLogin } from "../../utils/validators";
import styles from "./LoginPage.module.css";

function LoginPage() {
  const navigate = useNavigate();
  const { handleLogin, isAuthenticated, loading } = useAuth();

  const [username, setUsername] = useState("emilys");
  const [password, setPassword] = useState("emilyspass");
  const [errors, setErrors] = useState<{ username?: string; password?: string }>({});
  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isFormValid = useMemo(() => {
    return username.trim().length >= 3 && password.trim().length >= 4;
  }, [username, password]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitError("");

    const validationErrors = validateLogin(username, password);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    try {
      setIsSubmitting(true);

      await handleLogin({
        username: username.trim(),
        password: password.trim(),
      });

      navigate("/products");
    } catch {
      setSubmitError("Usuário ou senha inválidos.");
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleUsernameChange(event: React.ChangeEvent<HTMLInputElement>) {
    setUsername(event.target.value);

    if (errors.username) {
      setErrors((prev) => ({ ...prev, username: undefined }));
    }
  }

  function handlePasswordChange(event: React.ChangeEvent<HTMLInputElement>) {
    setPassword(event.target.value);

    if (errors.password) {
      setErrors((prev) => ({ ...prev, password: undefined }));
    }
  }

  if (!loading && isAuthenticated) {
    return <Navigate to="/products" replace />;
  }

  return (
    <main className={styles.page}>
      <section className={styles.card}>
        <div className={styles.header}>
          <h1 className={styles.title}>Minha Loja React</h1>
          <p className={styles.subtitle}>Faça login para acessar a aplicação</p>
        </div>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.field}>
            <label htmlFor="username" className={styles.label}>
              Usuário
            </label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={handleUsernameChange}
              placeholder="Digite seu usuário"
              className={`${styles.input} ${errors.username ? styles.inputError : ""}`}
            />
            {errors.username && <span className={styles.errorText}>{errors.username}</span>}
          </div>

          <div className={styles.field}>
            <label htmlFor="password" className={styles.label}>
              Senha
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={handlePasswordChange}
              placeholder="Digite sua senha"
              className={`${styles.input} ${errors.password ? styles.inputError : ""}`}
            />
            {errors.password && <span className={styles.errorText}>{errors.password}</span>}
          </div>

          {submitError && <div className={styles.submitError}>{submitError}</div>}

          <button
            type="submit"
            disabled={!isFormValid || isSubmitting}
            className={styles.button}
          >
            {isSubmitting ? "Entrando..." : "Entrar"}
          </button>
        </form>

        <div className={styles.infoBox}>
          <p className={styles.infoTitle}>Credenciais de teste</p>
          <p className={styles.infoText}>
            Usuário: <strong>emilys</strong>
          </p>
          <p className={styles.infoText}>
            Senha: <strong>emilyspass</strong>
          </p>
        </div>

        <div className={styles.stateBox}>
          <p className={styles.stateTitle}>Estados exibidos na tela</p>
          <p className={styles.stateText}>Username atual: {username || "-"}</p>
          <p className={styles.stateText}>Senha preenchida: {password ? "Sim" : "Não"}</p>
          <p className={styles.stateText}>Formulário válido: {isFormValid ? "Sim" : "Não"}</p>
          <p className={styles.stateText}>Enviando formulário: {isSubmitting ? "Sim" : "Não"}</p>
        </div>
      </section>
    </main>
  );
}

export default LoginPage;