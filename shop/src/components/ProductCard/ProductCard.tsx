import styles from './ProductCard.module.css'
import {Link} from "react-router-dom";

function ProductCard({product}) {
    return (
        <Link className={styles.link} to={`/product/${product.id}`}>
        <div className={styles.card}>
            <img className={styles.image} src={product.image} alt={product.name}/>
            <div className={styles.body}>
                <p className={styles.category}>{product.category}</p>
                <h3 className={styles.name}>{product.name}</h3>
                <p className={styles.description}>{product.description}</p>
                <p className={styles.price}>${product.price}</p>
                {/*<p className={styles.stock}>{product.stock}</p>*/}
            </div>
        </div>
        </Link>
    )
}

export default ProductCard