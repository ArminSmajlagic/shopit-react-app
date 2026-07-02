import {useState} from "react";
import { productsMockData } from "../../mock/products.ts";
import ProductCard from "../../components/ProductCard/ProductCard.tsx";
import styles from './Products.module.css'

export function Products() {
    var [products, setProducts] = useState(productsMockData);
    return (
        <div className={styles.page}>
            <div className={styles.header}>
                <h1 className={styles.title}>Our Products</h1>
                <p className={styles.subtitle}>Browse our collection...</p>
            </div>
            <div className={styles.grid}>{products.map((p)=>
                <ProductCard key={p.id} product={p}/>
            )}</div>
        </div>
    )
}