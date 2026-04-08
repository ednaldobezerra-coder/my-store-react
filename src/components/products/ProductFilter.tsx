import styles from "./ProductFilter.module.css";

interface ProductFilterProps {
  value: string;
  categories: string[];
  loading?: boolean;
  onChange: (value: string) => void;
}

function ProductFilter({
  value,
  categories,
  loading = false,
  onChange,
}: ProductFilterProps) {
  return (
    <div className={styles.controlGroup}>
      <label htmlFor="category" className={styles.label}>
        Categoria
      </label>
      <select
        id="category"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={styles.select}
        disabled={loading}
      >
        <option value="all">Todas</option>
        {categories.map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>
    </div>
  );
}

export default ProductFilter;