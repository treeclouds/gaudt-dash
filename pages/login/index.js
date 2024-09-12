import React, { useState } from "react";
import { LoginContainer, Wrapper } from "../../components/loginpage/element";
import { useRouter } from "next/router";
import Image from "next/image";
import Cookies from "universal-cookie";
import { Footer } from "../../components";
import Link from "next/link";
import { useSharedState } from "../../context/SharedStateContext";
import { city as cityListConfig } from "../../utils/config";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const handleEmailChange = (e) => {
    setEmail(e.target.value);
  };
  const router = useRouter();
  const cookies = new Cookies();
  const { sharedValue, setSharedValue } = useSharedState();
  const handlePasswordChange = (e) => {
    setPassword(e.target.value);
  };
  const validCredentials = [
    { email: "admin", password: "admin", cookieKey: "tokenValueHex64" },
    { email: "adminb", password: "adminb", cookieKey: "tokenValueHex64B" },
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validCredential = validCredentials.find(
      (cred) => cred.email === email && cred.password === password
    );

    if (validCredential) {
      const response = await fetch("/api/ip");
      const result = await response.json();
      if (result.status === "success") {
        let display = {
          city: result.city,
          country: result.country,
          code: result.countryCode,
          timezone: result.timezone,
        };
        cookies.set("getUserCountry", display, {
          path: "/",
          expires: new Date(Date.now() + 86400000), // 1 day expiration
        });
        const cityList = Object.values(cityListConfig);

        if (!cityList.includes(result?.city)) {
          setSharedValue("Global");
        } else {
          setSharedValue(result?.city);
        }

        cookies.set("getUserInfo", validCredential.cookieKey, {
          path: "/",
          expires: new Date(Date.now() + 86400000), // 1 day expiration
        });
        router.push("/home");
      } else {
        router.push("/login");
        alert("can't get your location");
      }
    } else {
      cookies.remove("getUserInfo");
      cookies.remove("getUserCountry");
      alert("invalid credential");
      setEmail("");
      setPassword("");
      setSharedValue("Jakarta");
    }
  };
  return (
    <>
      <div style={{ textAlign: "center", padding: "2rem" }}>
        <Image
          alt={"/icons/logo-login.png"}
          src={"/icons/logo-login.png"}
          width={200}
          height={44}
        />
      </div>
      <form onSubmit={handleSubmit}>
        <Wrapper>
          <LoginContainer>
            <h3 className="h24-bold">Sign in</h3>
            <div className="gap-5">
              <label className="t14-medium" htmlFor="email">
                Email:
              </label>

              <input
                type="text"
                id="email"
                className="form-control"
                value={email}
                onChange={handleEmailChange}
              />
            </div>
            <div className="gap-5">
              <label className="t14-medium" htmlFor="password">
                Password:
              </label>

              <input
                type="password"
                id="password"
                className="form-control"
                value={password}
                onChange={handlePasswordChange}
              />
            </div>
            <div className="gap-5">
              <Link className="t14-regular" href="/path/to/page">
                Forgot Password
              </Link>
            </div>
            <button className="btn custom-purple" type="submit">
              Login
            </button>

            <div className="gap-5">
              <span>Don’t have an account?</span>
              <span>
                <Link className="t14-regular" href="/path/to/page">
                  Sign Up for Gaudt
                </Link>
              </span>
            </div>
          </LoginContainer>
        </Wrapper>
      </form>
      <div>
        <Footer />
      </div>
    </>
  );
};

export default Login;
