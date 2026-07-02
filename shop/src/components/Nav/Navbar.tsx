import {NavLink} from "react-router-dom";
import styles from './Navbar.module.css'

export function Navbar() {
    const navLinkClass = ({ isActive }: { isActive: boolean }) =>
        isActive ? styles.active : styles.link;
    return (
        <nav className={styles.navbar}>
            <NavLink className={styles.logo} to="/">ShopIT</NavLink>
            <div className={styles.links}>
                <NavLink className={navLinkClass} to="/home">Home</NavLink >
                <NavLink className={navLinkClass} to="/products">Products</NavLink >
                <NavLink className={navLinkClass} to="/categories">Categories</NavLink >
                <div className={styles.rightSide}>
                    <NavLink className={navLinkClass} to="/cart">Cart</NavLink >
                    <NavLink className={navLinkClass} to="/login">Login</NavLink >
                </div>
            </div>
        </nav>
    )
}