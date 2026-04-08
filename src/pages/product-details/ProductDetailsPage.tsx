import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import AppHeader from "../../components/layout/AppHeader";
import PageContainer from "../../components/layout/PageContainer";
import { getProductById } from "../../services/productService";
import type { Product } from "../../types/product";
import {
  addToCart,
  getCart,
  removeOneFromCart,
  subscribeToCartUpdates,
} from "../../utils/cart";
import styles from "./ProductDetailsPage.module.css";

function ProductDetailsPage() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [product, setProduct] = useState<Product | null>(null);
  const [cartItems, setCartItems] = useState<number[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setCartItems(getCart());

    const unsubscribe = subscribeToCartUpdates(() => {
      setCartItems(getCart());
    });

    return unsubscribe;
  }, []);

  useEffect(() => {
    async function loadProduct() {
      if (!id) {
        setError("Produto inválido.");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError("");

        const data = await getProductById(Number(id));
        setProduct(data);
      } catch {
        setError("Não foi possível carregar os detalhes do produto.");
      } finally {
        setLoading(false);
      }
    }

    loadProduct();
  }, [id]);

  const quantityInCart = useMemo(() => {
    if (!product) return 0;
    return cartItems.filter((itemId) => itemId === product.id).length;
  }, [cartItems, product]);

  function handleGoBack() {
    navigate("/products");
  }

  function handleGoToCart() {
    navigate("/cart");
  }

  function handleAddCurrentProduct() {
    if (!product) return;
    const updated = addToCart(product.id);
    setCartItems(updated);
  }

  function handleRemoveCurrentProduct() {
    if (!product) return;
    const updated = removeOneFromCart(product.id);
    setCartItems(updated);
  }

  if (loading) {
    return (
      <PageContainer>
        <div className={styles.loadingBox}>Carregando detalhes do produto...</div>
      </PageContainer>
    );
  }

  if (error || !product) {
    return (
      <PageContainer>
        <div className={styles.errorBox}>{error || "Produto não encontrado."}</div>
        <button className={styles.backButton} onClick={handleGoBack}>
          Voltar para produtos
        </button>
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <AppHeader
        variant="highlight"
        badge={product.category}
        title={product.title}
        subtitle={product.description}
        primaryButtonLabel={`Ir para o carrinho (${cartItems.length})`}
        secondaryButtonLabel="Voltar"
        onPrimaryClick={handleGoToCart}
        onSecondaryClick={handleGoBack}
      />

      <section className={styles.card}>
        <div className={styles.imageWrapper}>
          <img
            src={product.thumbnail}
            alt={product.title}
            className={styles.image}
          />
        </div>

        <div className={styles.content}>
          <div className={styles.infoGrid}>
            <div className={styles.infoCard}>
              <span className={styles.infoLabel}>Preço</span>
              <strong className={styles.price}>R$ {product.price.toFixed(2)}</strong>
            </div>

            <div className={styles.infoCard}>
              <span className={styles.infoLabel}>Estoque</span>
              <strong className={styles.infoValue}>{product.stock}</strong>
            </div>

            <div className={styles.infoCard}>
              <span className={styles.infoLabel}>ID do produto</span>
              <strong className={styles.infoValue}>{product.id}</strong>
            </div>

            <div className={styles.infoCard}>
              <span className={styles.infoLabel}>Quantidade no carrinho</span>
              <strong className={styles.infoValue}>{quantityInCart}</strong>
            </div>
          </div>

          <div className={styles.statePanel}>
            <h2 className={styles.stateTitle}>Estados exibidos na tela</h2>
            <p className={styles.stateText}>ID da rota: {id}</p>
            <p className={styles.stateText}>Produto carregado: {product.title}</p>
            <p className={styles.stateText}>Categoria atual: {product.category}</p>
            <p className={styles.stateText}>Carregando: {loading ? "Sim" : "Não"}</p>
            <p className={styles.stateText}>Itens no carrinho: {cartItems.length}</p>
            <p className={styles.stateText}>
              Quantidade deste item no carrinho: {quantityInCart}
            </p>
          </div>

          <div className={styles.actions}>
            <button className={styles.addButton} onClick={handleAddCurrentProduct}>
              Adicionar ao carrinho
            </button>

            <button
              className={styles.removeButton}
              onClick={handleRemoveCurrentProduct}
              disabled={quantityInCart === 0}
            >
              Remover do carrinho
            </button>
          </div>
        </div>
      </section>
    </PageContainer>
  );
}

export default ProductDetailsPage;