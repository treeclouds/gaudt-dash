import styles from "../styles/main.module.css";
import Link from "next/link";

export default function Home() {
  return (
    <div className={`${styles.container}`}>
      <div className={`${styles.box} row`}>
        <div className="col">
          <Link className={`${styles.btn}`} href="/dashboard?user=A" locale="en">
            Dashboard A English
          </Link>
        </div>
        <div className="col">
          <Link className={`${styles.btn}`} href="/dashboard?user=B" locale="en">Dashboard B English</Link>
        </div>
        <div className="col">
          <Link
            className={`${styles.btn}`}
            href="/dashboard?user=A"
            locale="id"
          >
            Dashboard A Indonesian
          </Link>
        </div>
        <div className="col">
          <Link
            className={`${styles.btn}`}
            href="/dashboard?user=B"
            locale="id"
          >
            Dashboard B Indonesian
          </Link>
        </div>
        <div className="col">
          <Link className={`${styles.btn}`} href="/home" locale="en">
           Home
          </Link>
        </div>
      </div>
    </div>
  )
}
