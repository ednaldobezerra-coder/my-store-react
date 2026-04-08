import styles from "./SearchBar.module.css";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <div className={styles.controlGroup}>
      <label htmlFor="search" className={styles.label}>
        Buscar produto
      </label>
      <input
        id="search"
        type="text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Digite nome ou descrição"
        className={styles.input}
      />
    </div>
  );
}

export default SearchBar;