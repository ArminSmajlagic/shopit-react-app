import {useParams} from "react-router-dom";
import { productsMockData } from "../../mock/products.ts";
import {useState} from "react";
import styles from "./Product.module.css";

export function Product() {
    const { id } = useParams();
    var [product, setProduct] = useState(productsMockData.find(product=> product.id == Number(id)));

    if (!product) return <p>Product not found</p>;

    return (
        <div className={styles.page}>
            <div className={styles.container}>
                <div className={styles.imageWrapper}>
                    <img className={styles.image} src={product.image} alt={product.name}/>
                </div>
                <div className={styles.details}>
                    <p className={styles.category}>{product.category}</p>
                    <h3 className={styles.name}>{product.name}</h3>
                    <p className={styles.price}>${product.price}</p>
                    <p className={styles.description}>{product.description}</p>
                    {/*<p className={styles.stock}>{product.stock}</p>*/}
                    <button className={styles.addToCart}>Add to cart</button>
                </div>
            </div>
        </div>
    )
}