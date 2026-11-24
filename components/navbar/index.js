import "bootstrap/dist/css/bootstrap.min.css";
import Image from "next/image";
import { useRouter } from "next/router";

import styles from "./navbar.module.css";
import Cookies from "universal-cookie";
import "moment-timezone";
import { useState, useEffect } from "react";
import LogoutIcon from "@mui/icons-material/Logout";
import CircularProgress from "@mui/material/CircularProgress";

import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import ListItemText from "@mui/material/ListItemText";
import Select from "@mui/material/Select";
import { useSharedState } from "../../context/SharedStateContext";
import { getAllCityListDropDownFunction } from "../../api";
import { BASE_URL_DEV } from "../../api/saga";

export const Navbar = ({ title, handleDrawerOpen }) => {
  const router = useRouter();
  const { sharedValue, setSharedValue } = useSharedState();

  // ✅ State untuk semua data dari cookies
  const [mounted, setMounted] = useState(false);
  const [storedDisplay, setStoredDisplay] = useState(null);
  const [roleUser, setRoleUser] = useState(null);
  const [userLogin, setUserLogin] = useState(null);
  const [names, setNames] = useState([]);
  const [userName, setUserName] = useState([]);
  const [selectedCountry, setSelectedCountry] = useState("");
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  // ✅ Load cookies hanya di client side
  useEffect(() => {
    setMounted(true);
    const cookies = new Cookies();
    setStoredDisplay(cookies.get("getUserCountry"));
    setRoleUser(cookies.get("role"));
    setUserLogin(cookies.get("getUserInfo"));
    setUserName(cookies.get("name"));
    // Set selected country setelah cookies loaded
    const stored = cookies.get("getUserCountry");
    if (stored?.city) {
      setSelectedCountry(stored.city);
    }
  }, []);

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

  const handleChange = (e) => {
    setSharedValue(e.target.value);
    setSelectedCountry(e.target.value);
  };

  const handleLogout = () => {
    setIsLoggingOut(true);
    const cookies = new Cookies();
    cookies.remove("getUserInfo", { path: "/" });
    cookies.remove("role", { path: "/" });
    cookies.remove("cityUser", { path: "/" });
    cookies.remove("getUserCountry", { path: "/" });
    window.location.href = "/login";
  };

  // ✅ Helper untuk check apakah user logged in
  const isLoggedIn = !!userLogin;
  const isSuperAdmin = roleUser === "superadmin";

  // ✅ Render placeholder saat belum mounted untuk hindari hydration error
  if (!mounted) {
    return (
      <div
        className={`${styles.navbar}`}
        style={{ backgroundColor: "#141049" }}
      >
        <div className={`${styles.container}`}>
          <div className={`${styles.logo}`}>
            <div style={{ cursor: "default" }}>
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
            />
            {title && <div className={`${styles.navText}`}>{title}</div>}
          </div>
          <div className={`${styles.rightNav}`}></div>
        </div>
      </div>
    );
  }

  return (
    <div className={`${styles.navbar}`} style={{ backgroundColor: "#141049" }}>
      <div className={`${styles.container}`}>
        <div className={`${styles.logo}`}>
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
            src={
              !isSuperAdmin ? "/icons/logo_showcase.svg" : "/icons/goudt.svg"
            }
            width={!isSuperAdmin ? 187.49 : 107.49}
            height={24}
            alt="Goudt"
            onClick={isLoggedIn ? () => router.push("/home") : undefined}
            style={{ cursor: isLoggedIn ? "pointer" : "default" }}
          />
          {title ? (
            <div className={`${styles.navText}`}>{title}</div>
          ) : (
            <div className={`${styles.navText}`}></div>
          )}
        </div>

        <div className={`${styles.rightNav}`}>
          {(isSuperAdmin || isLoggedIn) && (
            <div className={`${styles.time}`}>
              <FormControl size="small" sx={{ m: 0, width: 200 }}>
                <Select
                  disabled={!isSuperAdmin}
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
                        src={`${BASE_URL_DEV}/${val.thumbnail}`}
                        alt={val.name}
                        style={{ width: 20, height: 20, marginRight: 8 }}
                      />

                      <div className={`${styles.navbarstyleText}`}>
                        {val.name}
                      </div>
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </div>
          )}

          {isLoggedIn && (
            <div className={`${styles.profile}`}>
              <div className={`${styles.nickname}`}>
                {isSuperAdmin ? "Admin" : userName}
              </div>
            </div>
          )}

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
              {isLoggingOut ? (
                <CircularProgress size={20} sx={{ color: "white" }} />
              ) : (
                <LogoutIcon
                  onClick={handleLogout}
                  sx={{ fontSize: 20, color: "white" }}
                />
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
