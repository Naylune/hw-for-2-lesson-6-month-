import { Link, NavLink } from "react-router"
import styles from "../styles/Header.module.scss"
import logoHeader from "../assets/images/Logo 1.png"
import profileHeader from "../assets/icons/line-md_account.svg"

export const Header = () => {
    return (

        <header className={styles.header}>
            <div className={styles.logoHeader}>
                <img src={logoHeader} alt="" />
            </div>
            <nav>
                <ul>
                    <li><NavLink to="/" className={({ isActive }) => isActive ? styles.active : ""}>Home</NavLink></li>
                    <li><NavLink to="/people" className={({ isActive }) => isActive ? styles.active : ""}>Charasters</NavLink></li>
                    <li><NavLink to="/location" className={({ isActive }) => isActive ? styles.active : ""}>Location</NavLink></li>
                    <li><NavLink to="/episodes" className={({ isActive }) => isActive ? styles.active : ""}>Episodes</NavLink></li>
                </ul>
            </nav>

            <div className={styles.profileHeader}>
                <img src={profileHeader} alt="" />
            </div>
        </header>

    )
}