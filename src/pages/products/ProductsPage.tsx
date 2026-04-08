import { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import ProductCard from "../../components/products/ProductCard";
import ProductFilter from "../../components/products/ProductFilter";
import SearchBar from "../../components/products/SearchBar";
import AppHeader from "../../components/layout/AppHeader";
import PageContainer from "../../components/layout/PageContainer";
import { useAuth } from "../../hooks/useAuth";
import { getAllProducts, getCategories } from "../../services/productService";
import type { Product } from "../../types/product";
import {
  addToCart,
  getCart,
  removeOneFromCart,
  subscribeToCartUpdates,
} from "../../utils/cart";
import styles from "./ProductsPage.module.css";

function ProductsPage() {
  const navigate = useNavigate();
  const { user, handleLogout } = useAuth();

  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [cartItems, setCartItems] = useState<number[]>([]);
  const [loading, setLoading] = useState(true);
  const [categoriesLoading, setCategoriesLoading] = useState(true);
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
        setError("Não foi possível carregar os produtos.");
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, []);

  useEffect(() => {
    async function loadCategories() {
      try {
        setCategoriesLoading(true);
        const data = await getCategories();
        setCategories(data);
      } catch {
        setCategories([]);
      } finally {
        setCategoriesLoading(false);
      }
    }

    loadCategories();
  }, []);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        selectedCategory === "all" || product.category === selectedCategory;

      const matchesSearch =
        product.title.toLowerCase().includes(search.toLowerCase()) ||
        product.description.toLowerCase().includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [products, search, selectedCategory]);

  const handleSearchChange = useCallback((value: string) => {
    setSearch(value);
  }, []);

  const handleCategoryChange = useCallback((value: string) => {
    setSelectedCategory(value);
  }, []);

  const handleViewDetails = useCallback(
    (productId: number) => {
      navigate(`/products/${productId}`);
    },
    [navigate]
  );

  const handleAddToCart = useCallback((productId: number) => {
    const updated = addToCart(productId);
    setCartItems(updated);
  }, []);

  const handleRemoveFromCart = useCallback((productId: number) => {
    const updated = removeOneFromCart(productId);
    setCartItems(updated);
  }, []);

  const getProductQuantityInCart = useCallback(
    (productId: number) => {
      return cartItems.filter((id) => id === productId).length;
    },
    [cartItems]
  );

  function handleGoToCart() {
    navigate("/cart");
  }

  function onLogout() {
    handleLogout();
    navigate("/login");
  }

  return (
    <PageContainer>
      <AppHeader
        badge="Projeto acadêmico em React"
        title="Minha Loja React"
        subtitle={`Bem-vindo${user?.firstName ? `, ${user.firstName}` : ""}! Explore os produtos, filtre por categoria e teste o fluxo completo da aplicação.`}
        primaryButtonLabel={`Carrinho (${cartItems.length})`}
        secondaryButtonLabel="Sair"
        onPrimaryClick={handleGoToCart}
        onSecondaryClick={onLogout}
      />

      <section className={styles.controls}>
        <SearchBar value={search} onChange={handleSearchChange} />

        <ProductFilter
          value={selectedCategory}
          categories={categories}
          loading={categoriesLoading}
          onChange={handleCategoryChange}
        />
      </section>

      <section className={styles.statePanel}>
        <h2 className={styles.stateTitle}>Estados exibidos na tela</h2>
        <div className={styles.stateGrid}>
          <p className={styles.stateText}>Usuário logado: {user?.username || "-"}</p>
          <p className={styles.stateText}>Busca atual: {search || "-"}</p>
          <p className={styles.stateText}>Categoria atual: {selectedCategory}</p>
          <p className={styles.stateText}>Produtos carregados: {products.length}</p>
          <p className={styles.stateText}>Produtos filtrados: {filteredProducts.length}</p>
          <p className={styles.stateText}>Itens no carrinho: {cartItems.length}</p>
          <p className={styles.stateText}>Carregando produtos: {loading ? "Sim" : "Não"}</p>
        </div>
      </section>

      {error && <div className={styles.errorBox}>{error}</div>}

      {loading ? (
        <div className={styles.loadingBox}>Carregando produtos...</div>
      ) : filteredProducts.length === 0 ? (
        <div className={styles.emptyBox}>
          Nenhum produto encontrado para os filtros informados.
        </div>
      ) : (
        <section className={styles.grid}>
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              quantityInCart={getProductQuantityInCart(product.id)}
              onViewDetails={handleViewDetails}
              onAddToCart={handleAddToCart}
              onRemoveFromCart={handleRemoveFromCart}
            />
          ))}
        </section>
      )}
    </PageContainer>
  );
}

export default ProductsPage;