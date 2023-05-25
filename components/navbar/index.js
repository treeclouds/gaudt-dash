import "bootstrap/dist/css/bootstrap.min.css"
import Image from "next/image"
import { useRouter } from "next/router"
import useTranslation from "next-translate/useTranslation";

export const Navbar = (props) => {
  const router = useRouter()
  let { t } = useTranslation();
  return (
    <nav className="navbar " style={{ backgroundColor: "#141049" }}>
      <div className="d-flex">
        <div className="navbar-brand mx-3 my-2 pe-3 border-end">
          <a href={`/dashboard?user=${router.query.user}`}>
            <Image
              alt="/icons/menu.svg"
              src={"/icons/menu.png"}
              width={30}
              height={30}
            />
          </a>
        </div>

        <div className="navbar-brand mx-3 my-2">
          <a href={`/dashboard?user=${router.query.user}`}>
            <Image
              alt="/icons/gaudt-logo.svg"
              src={"/icons/gaudt-logo.svg"}
              width={30}
              height={30}
            />
          </a>
        </div>
        <div className="navbar-brand my-2 text-white fw-bold fs-4">
          GauD<span className="fs-5 fw-bolder ms-1">T</span>
        </div>
        <div className="navbar-brand fs-6 my-3 text-white">
          {t("common:title")}
        </div>
      </div>
    </nav>
  )
}
