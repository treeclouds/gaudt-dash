import "bootstrap/dist/css/bootstrap.min.css"
import Image from "next/image"
import { useRouter } from "next/router"
import useTranslation from "next-translate/useTranslation"
import styles from "./navbar.module.css"
import moment from "moment"
import Cookies from "universal-cookie";
import "moment-timezone";
import { useState } from "react";

import OutlinedInput from "@mui/material/OutlinedInput";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import ListItemText from "@mui/material/ListItemText";
import Select from "@mui/material/Select";
import Checkbox from "@mui/material/Checkbox";
import { useSharedState } from "../../context/SharedStateContext";
import { city } from "../../utils/config";
export const Navbar = ({ title, handleDrawerOpen }) => {
  const router = useRouter();
  let { t } = useTranslation();
  const cookies = new Cookies();
  const currentTime = moment().format("h:mm A");
  const storedDisplay = cookies.get("getUserCountry");
  const jakartaTime = `${currentTime} ${storedDisplay?.country}/${storedDisplay?.city} `;
  const { sharedValue, setSharedValue } = useSharedState();
  const names = [
    {
      id: 1,
      image: " /icons/flag/ID.svg",
      name: city.JAKARTA,
    },
    {
      id: 2,
      image: " /icons/flag/ID.svg",
      name: city.BALI,
    },
    {
      id: 3,
      image: " /icons/flag/GB.svg",
      name: city.MANCHESTER,
    },
    {
      id: 4,
      image: " /icons/flag/GB.svg",
      name: city.LONDON,
    },
    {
      id: 5,
      image: " /icons/flag/US.svg",
      name: city.NEW_YORK,
    },
    {
      id: 6,
      image: " /icons/flag/JP.svg",
      name: city.CHIYODA,
    },
    {
      id: 7,
      image: " /icons/flag/MY.svg",
      name: city.KUALA_LUMPUR,
    },
    {
      id: 8,
      image: " /icons/flag/SG.svg",
      name: city.SINGAPORE,
    },
    {
      id: 9,
      image: " /icons/flag/JP.svg",
      name: city.TOKYO,
    },
    {
      id: 10,
      image: " /icons/flag/PH.svg",
      name: city.MANILA,
    },
    {
      id: 11,
      image: " /icons/flag/VN.svg",
      name: city.HANOI,
    },
    {
      id: 12,
      image: " /icons/flag/global.jpg",
      name: city.GLOBAL,
    },
  ];

  const sortedNames = names.sort((a, b) => {
    if (a.image < b.image) {
      return -1;
    }
    if (a.image > b.image) {
      return 1;
    }
    return 0;
  });
  const [selectedCountry, setSelectedCountry] = useState(storedDisplay?.city);
  const handleChange = (e) => {
    setSharedValue(e.target.value);
    setSelectedCountry(e.target.value);
  };
  return (
    <div className={`${styles.navbar}`} style={{ backgroundColor: "#141049" }}>
      <div className={`${styles.container}`}>
        <div className={`${styles.logo}`}>
          <div onClick={handleDrawerOpen} style={{ cursor: "pointer" }}>
            <Image
              alt="/icons/menu.svg"
              src={"/icons/menu.svg"}
              width={24}
              height={24}
            />
          </div>
        </div>
        <div className={`${styles.verticalDivider}`} />
        <div className={`${styles.navContent}`}>
          <Image
            alt="/icons/goudt.svg"
            src={"/icons/goudt.svg"}
            width={107.49}
            height={24}
            onClick={() => router.push("/home")}
            style={{ cursor: "pointer" }}
          />
          {title ? (
            <div className={`${styles.navText}`}>{title}</div>
          ) : (
            <div className={`${styles.navText}`}>{t("common:title")}</div>
          )}
        </div>
        <div className={`${styles.rightNav}`}>
          <div className={`${styles.time}`}>
            <FormControl size="small" sx={{ m: 0, width: 200 }}>
              <Select
                value={sharedValue}
                onChange={handleChange}
                sx={{
                  backgroundColor: "white",
                  height: "32px", // Reduce height by approximately 10%
                  "& .MuiSelect-select": {
                    display: "flex",
                    fontFamily: "Inter, sans-serif",
                    alignItems: "center", // Center items vertically
                    backgroundColor: "white",
                    fontSize: "0.70rem", // Adjust font size to fit the smaller height
                    padding: "4px 8px", // Reduce padding to make the component shorter
                  },
                  "& .MuiOutlinedInput-notchedOutline": {
                    borderColor: "transparent", // Default border color
                  },
                  "& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline":
                    {
                      borderColor: "transparent", // Border color when focused
                    },
                  "& .MuiOutlinedInput-root:hover .MuiOutlinedInput-notchedOutline":
                    {
                      borderColor: "transparent", // Border color on hover
                    },
                  "& .MuiMenu-paper": {
                    backgroundColor: "white",
                  },
                }}
                MenuProps={{
                  PaperProps: {
                    sx: {
                      backgroundColor: "white",
                    },
                  },
                }}
              >
                {sortedNames.map((val) => (
                  <MenuItem key={val.id} value={val.name}>
                    <img
                      src={val.image}
                      alt={val.name}
                      style={{ width: 20, height: 20, marginRight: 8 }} // Adjust size and spacing as needed
                    />
                    <ListItemText primary={val.name} />
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </div>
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
              className="hidden"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
