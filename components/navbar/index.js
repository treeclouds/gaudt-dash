import "bootstrap/dist/css/bootstrap.min.css";
import Image from "next/image";
import { useRouter } from "next/router";

import styles from "./navbar.module.css";
import Cookies from "universal-cookie";
import "moment-timezone";
import { useState, useEffect } from "react";
import LogoutIcon from "@mui/icons-material/Logout";

import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import ListItemText from "@mui/material/ListItemText";
import Select from "@mui/material/Select";
import { useSharedState } from "../../context/SharedStateContext";
import { getAllCityListDropDownFunction } from "../../api";

export const Navbar = ({ title, handleDrawerOpen }) => {
  const router = useRouter();
  const cookies = new Cookies();
  const storedDisplay = cookies.get("getUserCountry");
  const roleUser = cookies.get("role");
  const userLogin = cookies.get("getUserInfo");
  const { sharedValue, setSharedValue } = useSharedState();

  const [names, setNames] = useState([]);

  useEffect(() => {
    const ListCity = async () => {
      try {
        const result = await getAllCityListDropDownFunction();
        if (result && result?.city) {
          setNames(result?.city);
        }
      } catch (error) {
        console.error("Error fetching city list:", error);
      }
    };
    ListCity();
  }, []);

  const sortedNames = names.sort((a, b) => {
    if (a.thumbnail < b.thumbnail) return -1;
    if (a.thumbnail > b.thumbnail) return 1;
    return 0;
  });

  const [selectedCountry, setSelectedCountry] = useState(storedDisplay?.city);

  const handleChange = (e) => {
    setSharedValue(e.target.value);
    setSelectedCountry(e.target.value);
  };

  const handleLogout = () => {
    cookies.remove("getUserInfo", { path: "/" });
    cookies.remove("role", { path: "/" });
    cookies.remove("cityUser", { path: "/" });
    cookies.remove("getUserCountry", { path: "/" });
    window.location.href = "/login";
  };

  // ✅ Helper untuk check apakah user logged in
  const isLoggedIn = !!userLogin;
  const isSuperAdmin = roleUser === "superadmin";

  return (
    <div className={`${styles.navbar}`} style={{ backgroundColor: "#141049" }}>
      <div className={`${styles.container}`}>
        <div className={`${styles.logo}`}>
          {/* ✅ Hide hamburger untuk user anonim */}
          <div
            onClick={isLoggedIn ? handleDrawerOpen : null}
            style={{ cursor: isLoggedIn ? "pointer" : "default" }}
          >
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
            onClick={isLoggedIn ? () => router.push("/home") : null}
            style={{
              cursor: isLoggedIn ? "pointer" : "default",
            }}
          />
          {title ? (
            <div className={`${styles.navText}`}>{title}</div>
          ) : (
            <div className={`${styles.navText}`}></div>
          )}
        </div>

        <div className={`${styles.rightNav}`}>
          {/* ✅ Show dropdown untuk superadmin (editable) dan logged in users (read-only) */}
          {(isSuperAdmin || isLoggedIn) && (
            <div className={`${styles.time}`}>
              <FormControl size="small" sx={{ m: 0, width: 200 }}>
                <Select
                  disabled={!isSuperAdmin} // Only superadmin can change
                  value={sharedValue}
                  onChange={handleChange}
                  sx={{
                    backgroundColor: "white",
                    height: "32px",
                    "& .MuiSelect-select": {
                      display: "flex",
                      fontFamily: "Inter, sans-serif",
                      alignItems: "center",
                      backgroundColor: "white",
                      fontSize: "0.70rem",
                      padding: "4px 8px",
                    },
                    "& .MuiOutlinedInput-notchedOutline": {
                      borderColor: "transparent",
                    },
                    "& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline":
                      {
                        borderColor: "transparent",
                      },
                    "& .MuiOutlinedInput-root:hover .MuiOutlinedInput-notchedOutline":
                      {
                        borderColor: "transparent",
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
                  {sortedNames.map((val, index) => (
                    <MenuItem key={index} value={val.value}>
                      <img
                        src={`https://api.gaudt.com/${val.thumbnail}`}
                        alt={val.name}
                        style={{ width: 20, height: 20, marginRight: 8 }}
                      />
                      <ListItemText primary={val.name} />
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </div>
          )}
          {/* <div className={`${styles.notif}`}>
            <Image
              alt="/icons/notifications.svg"
              src={"/icons/notifications.svg"}
              width={20}
              height={20}
            />
          </div> */}
          {isLoggedIn && (
            <div className={`${styles.profile}`}>
              <div className={`${styles.nickname}`}>
                {isSuperAdmin ? "Admin" : "Showcase"}
              </div>
            </div>
          )}
          {/* ✅ Logout button cuma untuk logged in users */}
          {isLoggedIn && (
            <div
              className={`${styles.iconOption}`}
              style={{
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <LogoutIcon
                onClick={handleLogout}
                sx={{
                  fontSize: 20,
                  color: "white",
                }}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
