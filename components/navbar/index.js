import "bootstrap/dist/css/bootstrap.min.css";
import Image from "next/image";
import { useRouter } from "next/router";
import useTranslation from "next-translate/useTranslation";
import styles from "./navbar.module.css";
import moment from 'moment';
import 'moment-timezone';
export const Navbar = ({ title }) => {
  const router = useRouter();
  let { t } = useTranslation();
  const currentTime = moment().tz("Asia/Jakarta").format("h:mm A");
  const jakartaTime = `${currentTime} Jakarta Time (UTC/GMT +7 hours)`;

  return (
    <div className={`${styles.navbar}`} style={{ backgroundColor: "#141049" }}>
      <div className={`${styles.container}`}>
        <div className={`${styles.logo}`}>
          <a href={`/dashboard?user=${router.query.user}`}>
            <Image
              alt="/icons/menu.svg"
              src={"/icons/menu.svg"}
              width={24}
              height={24}
            />
          </a>
        </div>
        <div className={`${styles.verticalDivider}`} />
        <div className={`${styles.navContent}`}>
          <div className={`${styles.navLogo}`}>
            <a href={`/dashboard?user=${router.query.user}`}>
              <Image
                alt="/icons/goudt.svg"
                src={"/icons/goudt.svg"}
                width={107.49}
                height={24}
              />
            </a>
          </div>
          {title ? (
            <div className={`${styles.navText}`}>{title}</div>
          ) : (
            <div className={`${styles.navText}`}>{t("common:title")}</div>
          )}
        </div>
        <div className={`${styles.rightNav}`}>
          <div className={`${styles.time}`}>{jakartaTime}</div>
          <div className={`${styles.notif}`}>
            <Image
              alt="/icons/notifications.svg"
              src={"/icons/notifications.svg"}
              width={20}
              height={20}
            />
          </div>
          <div className={`${styles.profile}`}>
            <div className={`${styles.nickname}`}>ZM</div>
          </div>
          <div className={`${styles.iconOption}`}>
            <Image
              alt="/icons/optionsWhite.svg"
              src={"/icons/optionsWhite.svg"}
              width={15}
              height={15}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
