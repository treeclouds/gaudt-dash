import Link from "next/link";
import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";
import Cookies from "universal-cookie";
import { LoadingScreen } from "../components";
import styles from "../styles/main.module.css";
export default function Home() {
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const cookies = new Cookies();
  const token = cookies.get('getUserInfo')
  const handleLogout = () => {
    cookies.remove("getUserInfo");
    router.push("/login");
  };

  useEffect(() => {
    if (token=== undefined) {
      router.push("/login");
    } else {
      setLoading(false);
    }
  }, [token]);

  if (loading) {
    return <LoadingScreen />;
  } else {
    return (
      <>
        <div className={`${styles.container}`}>
          <div className={`${styles.box} row`}>
            <div className="col">
              <Link
                className={`${styles.btn}`}
                href="/dashboard?user=A"
                locale="en"
              >
                Dashboard A English
              </Link>
            </div>
            <div className="col">
              <Link
                className={`${styles.btn}`}
                href="/dashboard?user=B"
                locale="en"
              >
                Dashboard B English
              </Link>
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
            <div className="col">
              <div className={`${styles.btn} cursor-pointer`} onClick={handleLogout}>
                Logout
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }
}
