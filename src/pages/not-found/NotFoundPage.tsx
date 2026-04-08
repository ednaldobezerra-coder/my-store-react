import { useNavigate } from "react-router-dom";
import PageContainer from "../../components/layout/PageContainer";
import styles from "./NotFoundPage.module.css";

function NotFoundPage() {
  const navigate = useNavigate();

  function handleGoToLogin() {
    navigate("/login");
  }

  function handleGoToProducts() {
    navigate("/products");
  }

  return (
    <PageContainer>
      <section className={styles.wrapper}>
        <div className={styles.card}>
          <span className={styles.code}>404</span>
          <h1 className={styles.title}>Página não encontrada</h1>
          <p className={styles.description}>
            A rota que você tentou acessar não existe ou não está disponível no momento.
          </p>

          <div className={styles.actions}>
            <button className={styles.primaryButton} onClick={handleGoToProducts}>
              Ir para produtos
            </button>

            <button className={styles.secondaryButton} onClick={handleGoToLogin}>
              Ir para login
            </button>
          </div>
        </div>
      </section>
    </PageContainer>
  );
}

export default NotFoundPage;