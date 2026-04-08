import React from "react";
import type { Product } from "../../types/product";
import styles from "./ProductCard.module.css";

interface ProductCardProps {
  product: Product;
  quantityInCart: number;
  onViewDetails: (productId: number) => void;
  onAddToCart: (productId: number) => void;
  onRemoveFromCart: (productId: number) => void;
}

function ProductCard({
  product,
  quantityInCart,
  onViewDetails,
  onAddToCart,
  onRemoveFromCart,
}: ProductCardProps) {
  return (
    <article className={styles.card}>
      <div className={styles.imageWrap}>
        <img
          src={product.thumbnail}
          alt={product.title}
          className={styles.image}
        />
      </div>

      <div className={styles.cardBody}>
        <span className={styles.category}>{product.category}</span>

        <h3 className={styles.productTitle}>{product.title}</h3>

        <p className={styles.description}>{product.description}</p>

        <div className={styles.metaRow}>
          <p className={styles.price}>R$ {product.price.toFixed(2)}</p>
          <p className={styles.stock}>Estoque: {product.stock}</p>
        </div>

        <p className={styles.cartInfo}>
          Quantidade no carrinho: {quantityInCart}
        </p>

        <div className={styles.cardActions}>
          <button
            className={styles.detailsButton}
            onClick={() => onViewDetails(product.id)}
          >
            Ver detalhes
          </button>

          <button
            className={styles.addButton}
            onClick={() => onAddToCart(product.id)}
          >
            Adicionar
          </button>

          <button
            className={styles.removeButton}
            onClick={() => onRemoveFromCart(product.id)}
            disabled={quantityInCart === 0}
          >
            Remover
          </button>
        </div>
      </div>
    </article>
  );
}

export default React.memo(ProductCard);