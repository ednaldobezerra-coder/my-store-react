import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import AppHeader from "../../components/layout/AppHeader";
import PageContainer from "../../components/layout/PageContainer";
import { getAllProducts } from "../../services/productService";
import type { Product } from "../../types/product";
import {
  clearCart,
  getCart,
  removeAllFromCart,
  removeOneFromCart,
  addToCart,
  subscribeToCartUpdates,
} from "../../utils/cart";
import styles from "./CartPage.module.css";

interface CartItemGroup {
  product: Product;
  quantity: number;
  subtotal: number;
}

function CartPage() {
  const navigate = useNavigate();

  const [cartItems, setCartItems] = useState<number[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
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
    async function loadProducts() {
      try {
        setLoading(true);
        setError("");

        const data = await getAllProducts();
        setProducts(data);
      } catch {
        setError("Não foi possível carregar os dados do carrinho.");
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, []);

  const groupedItems = useMemo<CartItemGroup[]>(() => {
    const quantityMap = new Map<number, number>();

    cartItems.forEach((id) => {
      quantityMap.set(id, (quantityMap.get(id) || 0) + 1);
    });

    return Array.from(quantityMap.entries())
      .map(([productId, quantity]) => {
        const product = products.find((item) => item.id === productId);
        if (!product) return null;

        return {
          product,
          quantity,
          subtotal: product.price * quantity,
        };
      })
      .filter((item): item is CartItemGroup => item !== null);
  }, [cartItems, products]);

  const totalItems = useMemo(() => cartItems.length, [cartItems]);

  const totalPrice = useMemo(() => {
    return groupedItems.reduce((acc, item) => acc + item.subtotal, 0);
  }, [groupedItems]);

  function handleGoBack() {
    navigate("/products");
  }

  function handleViewDetails(productId: number) {
    navigate(`/products/${productId}`);
  }

  function handleAddOne(productId: number) {
    const updated = addToCart(productId);
    setCartItems(updated);
  }

  function handleRemoveOne(productId: number) {
    const updated = removeOneFromCart(productId);
    setCartItems(updated);
  }

  function handleRemoveAll(productId: number) {
    const updated = removeAllFromCart(productId);
    setCartItems(updated);
  }

  function handleClearCart() {
    clearCart();
    setCartItems([]);
  }

  return (
    <PageContainer>
      <AppHeader
        variant="highlight"
        badge="Resumo da compra"
        title="Meu Carrinho"
        subtitle="Confira os produtos adicionados, ajuste as quantidades e acompanhe o valor total."
        primaryButtonLabel="Voltar para produtos"
        secondaryButtonLabel="Limpar carrinho"
        onPrimaryClick={handleGoBack}
        onSecondaryClick={handleClearCart}
      />

      <section className={styles.statePanel}>
        <h2 className={styles.stateTitle}>Estados exibidos na tela</h2>
        <p className={styles.stateText}>Total bruto de itens no carrinho: {totalItems}</p>
        <p className={styles.stateText}>Total de produtos agrupados: {groupedItems.length}</p>
        <p className={styles.stateText}>Valor total: R$ {totalPrice.toFixed(2)}</p>
        <p className={styles.stateText}>Carregando: {loading ? "Sim" : "Não"}</p>
      </section>

      {error && <div className={styles.errorBox}>{error}</div>}

      {loading ? (
        <div className={styles.infoBox}>Carregando carrinho...</div>
      ) : groupedItems.length === 0 ? (
        <div className={styles.emptyBox}>
          <p className={styles.emptyTitle}>Seu carrinho está vazio.</p>
          <p className={styles.emptyText}>Adicione produtos para vê-los aqui.</p>
          <button className={styles.primaryButton} onClick={handleGoBack}>
            Ir para produtos
          </button>
        </div>
      ) : (
        <div className={styles.content}>
          <section className={styles.list}>
            {groupedItems.map((item) => (
              <article key={item.product.id} className={styles.card}>
                <img
                  src={item.product.thumbnail}
                  alt={item.product.title}
                  className={styles.image}
                />

                <div className={styles.cardBody}>
                  <div className={styles.cardHeader}>
                    <div>
                      <span className={styles.category}>{item.product.category}</span>
                      <h3 className={styles.productTitle}>{item.product.title}</h3>
                    </div>

                    <button
                      className={styles.linkButton}
                      onClick={() => handleViewDetails(item.product.id)}
                    >
                      Ver detalhes
                    </button>
                  </div>

                  <p className={styles.description}>{item.product.description}</p>

                  <div className={styles.meta}>
                    <p className={styles.metaText}>
                      Preço unitário: R$ {item.product.price.toFixed(2)}
                    </p>
                    <p className={styles.metaText}>Quantidade: {item.quantity}</p>
                    <p className={styles.subtotal}>
                      Subtotal: R$ {item.subtotal.toFixed(2)}
                    </p>
                  </div>

                  <div className={styles.actions}>
                    <button
                      className={styles.primaryButton}
                      onClick={() => handleAddOne(item.product.id)}
                    >
                      + Adicionar
                    </button>

                    <button
                      className={styles.secondaryButton}
                      onClick={() => handleRemoveOne(item.product.id)}
                    >
                      - Remover 1
                    </button>

                    <button
                      className={styles.dangerButton}
                      onClick={() => handleRemoveAll(item.product.id)}
                    >
                      Remover tudo
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </section>

          <aside className={styles.summary}>
            <h2 className={styles.summaryTitle}>Resumo</h2>

            <div className={styles.summaryRow}>
              <span>Itens no carrinho</span>
              <strong>{totalItems}</strong>
            </div>

            <div className={styles.summaryRow}>
              <span>Produtos diferentes</span>
              <strong>{groupedItems.length}</strong>
            </div>

            <div className={styles.summaryRow}>
              <span>Total</span>
              <strong>R$ {totalPrice.toFixed(2)}</strong>
            </div>

            <button className={styles.primaryButton} onClick={handleGoBack}>
              Continuar comprando
            </button>
          </aside>
        </div>
      )}
    </PageContainer>
  );
}

export default CartPage;