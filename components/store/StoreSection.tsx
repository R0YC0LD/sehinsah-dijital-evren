import { EntropyBrain } from "@/components/easteregg/EntropyBrain";
import { StoreGrid } from "@/components/store/StoreGrid";
import { products } from "@/data/products";
import { siteConfig } from "@/data/site";
import styles from "./StoreSection.module.css";

export function StoreSection() {
  return (
    <section id="magaza" className={`section-shell ${styles.section}`} aria-label="Mağaza">

      <div className={`section-content ${styles.content}`}>
        <h1 className="sr-only">{siteConfig.store.title}</h1>
        <EntropyBrain id="store-grid-edge" />

        <StoreGrid products={products} />
      </div>
    </section>
  );
}
