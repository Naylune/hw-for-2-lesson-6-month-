import styles from "../styles/NotFoutd.module.scss"
import noteFoundImg from "../assets/images/NotFound.svg"

export const NotFound = () => {
    return (
        <div className={styles.not}>
             <div className={styles.img}>
                <img src={noteFoundImg} alt="" />
            </div>
            <div className={styles.text}>
                <h1>The page was not found, check the link is <br /> correct and try again</h1>
            </div>

           

            <div className={styles.btn}>
                <button className={styles.goHome}><a href="http://localhost:5173/">GET ME HOME</a></button>
            </div>
        </div>
    )
}