import { useEffect, useState } from "react";
import Image from "next/image";
import { Navbar } from "../../components/navbar";
import NavItem from "../../components/navitem";
import styles from "./affordability.module.css";
import TransportationCost from "../../features/affordability/transportationCost";
import HousingCost from "../../features/affordability/housingCost";
import AffordabilityCost from "../../features/affordability/affordabilityCost";
import Leafmap from "../../features/leafmap";

import { GlossaryComponent, LoadingScreen } from "../../components";
import { getDataVizhints } from "../../api";
import { useRouter } from 'next/router'
import { getDataAffordability } from "../../api/saga";

// TODO: Translation
const menuList = ["Housing Cost", "Transportation Cost", "Affordability Cost"];

const Affordability = () => {
  const router = useRouter()

  const imageList = [
    "/icons/affordability/housingCost.svg",
    "/icons/affordability/transportation.svg",
    "/icons/affordability/affordability.svg",

  ];

  const imageListActive = [
    "/icons/affordability/housingCostActive.svg",
    "/icons/affordability/transportationActive.svg",
    "/icons/affordability/affordabilityActive.svg",

  ];
  const [colorLayer, setColorLayer] = useState([null]);
  const [listData, setListData] = useState([]);
  const [allData, setAllData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pos, setPos] = useState(2);
  const [open, setOpen] = useState(false);


  // const geoJSONURLs = [
  //   "https://nksg-public.s3.ap-southeast-1.amazonaws.com/gaudt_jakarta_cust01/hnt_data/jakarta-pusat-rw.js",
  //   "https://nksg-public.s3.ap-southeast-1.amazonaws.com/gaudt_jakarta_cust01/hnt_data/jakarta-selatan-rw.js",
  //   "https://nksg-public.s3.ap-southeast-1.amazonaws.com/gaudt_jakarta_cust01/hnt_data/jakarta-barat-rw.js",
  //   "https://nksg-public.s3.ap-southeast-1.amazonaws.com/gaudt_jakarta_cust01/hnt_data/jakarta-timur-rw.js",
  //   "https://nksg-public.s3.ap-southeast-1.amazonaws.com/gaudt_jakarta_cust01/hnt_data/jakarta-utara-rw.js",
  // ];
  const geoJSONURLs = [
    "https://nksg-public.s3.ap-southeast-1.amazonaws.com/gaudt_jakarta_cust01/hnt_data/jakarta-pusat-rw_v2.geojson",
    "https://nksg-public.s3.ap-southeast-1.amazonaws.com/gaudt_jakarta_cust01/hnt_data/jakarta-selatan-rw_v2.geojson",
    "https://nksg-public.s3.ap-southeast-1.amazonaws.com/gaudt_jakarta_cust01/hnt_data/jakarta-barat-rw_v2.geojson",
    "https://nksg-public.s3.ap-southeast-1.amazonaws.com/gaudt_jakarta_cust01/hnt_data/jakarta-timur-rw_v2.geojson",
    "https://nksg-public.s3.ap-southeast-1.amazonaws.com/gaudt_jakarta_cust01/hnt_data/jakarta-utara-rw_v2.geojson",
  ];

  function extractJSONFromResponse(responseText) {
    try {
      // Remove the variable declaration part (e.g., "var jpusatData =")
      const jsonString = responseText.replace(/^[^{]*({[\s\S]*)/, "$1");
      return JSON.parse(jsonString);
    } catch (error) {
      console.error("Error extracting JSON from response:", error);
      return null;
    }
  }

  async function addGeoJSONLayers(geoJSONURLs) {
    const result = [];
    try {
      const [jp, js, jb, jt, ju] = await Promise.all([
        fetch(`${geoJSONURLs[0]}`), 
        fetch(`${geoJSONURLs[1]}`), 
        fetch(`${geoJSONURLs[2]}`), 
        fetch(`${geoJSONURLs[3]}`), 
        fetch(`${geoJSONURLs[4]}`), 
      ]);
      const [p, s, b, t, u] = await Promise.all([
        extractJSONFromResponse(jp),
        extractJSONFromResponse(js),
        extractJSONFromResponse(jb),
        extractJSONFromResponse(jt),
        extractJSONFromResponse(),
      ]);
      result.push(p);
      result.push(s);
      result.push(b);
      result.push(t);
      result.push(u);
      // for (const url of geoJSONURLs) {
      //   const response = await fetch(url);
      //   const responseText = await response.text();
      //   const geojsonData = extractJSONFromResponse(responseText);

      //   // Check if geojsonData is not null before adding it to the map
      //   if (geojsonData) {
      //     // Add GeoJSON source
      //     result.push(...geojsonData.features);
      //   }
      // }
      const bigJson = {
        features: result,
        type: "FeatureCollection",
      };

      const listData = result.filter((obj, index) => {
        return (
          index ===
          result.findIndex((o) => obj.properties.WADMKD === o.properties.WADMKD)
        );
      });
      setListData(listData);
      setAllData(bigJson);
    } catch (error) {
      console.error("Error adding GeoJSON layer:", error);
      const errorMessage = `Error adding GeoJSON layer: ${error.message}`;
      // Display the error message on the webpage
      const errorMessageElement = document.createElement("p");
      errorMessageElement.textContent = errorMessage;
      errorMessageElement.classList.add("error-message");
      document.body.appendChild(errorMessageElement);
    }
  }

  // async function getInitData() {
  //   await addGeoJSONLayers(geoJSONURLs);
  //   await getDataVizhints()
  //     .then((res) => {
  //       setColorLayer(res.data.metadata);
  //     })
  //     .catch((err) => {
  //       console.log(err);
  //     });
  //   localStorage.removeItem("originAffordability");
  //   localStorage.removeItem("destinationAffordability");
  //   localStorage.removeItem("origin");
  //   localStorage.removeItem("destination");
  //   setLoading(false);
  // }
  async function getInitData() {
    await getDataAffordability().then((res) => {
      const bigJson = {
        features: res,
        type: "FeatureCollection",
      };
      console.log("RESULT => ", bigJson)
      const listData = res.filter((obj, index) => {
        return (
          index ===
          res.findIndex((o) => obj.properties.WADMKD === o.properties.WADMKD)
        );
      });
      setListData(listData);
      setAllData(bigJson);
    }).catch((err) => {
      console.log("ERROR", err)
    })
    await getDataVizhints()
      .then((res) => {
        setColorLayer(res.data.metadata);
      })
      .catch((err) => {
        console.log(err);
      });
    localStorage.removeItem("originAffordability");
    localStorage.removeItem("destinationAffordability");
    localStorage.removeItem("origin");
    localStorage.removeItem("destination");
    setLoading(false);
  }
  
  useEffect(() => {
    getInitData();
  }, []);

  if (loading) {
    return <LoadingScreen />;
  } else {
    return (
      <div style={{ minWidth: "1280px", minHeight: "720px" }}>
        {open ? 
        <GlossaryComponent mode="hnt" title="Affordability" setOpen={setOpen}/>
        :null}
        <Navbar title="Affordability" />
        <div className={`${styles.container}`}>
          <div className="d-flex border-bottom" style={{ height: "60px" }}>
            <div className={`${styles.navBox}`}>
              {menuList.map((item, index) => (
                <div
                  className={`${styles.navItem}`}
                  key={index}
                  onClick={() => setPos(index)}
                >
                  {index === pos ? (
                    <NavItem
                      item={item}
                      icon={imageListActive[index]}
                      active={true}
                    />
                  ) : (
                    <NavItem
                      item={item}
                      icon={imageList[index]}
                      active={false}
                    />
                  )}
                </div>
              ))}
            </div>
            <div className={`${styles.rightContent}`}>
              <div className={`${styles.btnIcon}`} onClick={()=> setOpen(true)}>
                <Image
                  alt={"/icons/affordability/rightNavbar.svg"}
                  src={"/icons/affordability/rightNavbar.svg"}
                  width={24}
                  height={24}
                />
              </div>
              <div className={`${styles.btn}`} onClick={() => router.push("/home/insight")}>Insight</div>
            </div>
          </div>
        </div>
          {pos === 0 ? (
          <HousingCost
          allData={allData}
          listData={listData}
          colorLayer={colorLayer}
          />
          ) : pos === 1 ? (
          <TransportationCost
          allData={allData}
          listData={listData}
          setListData={setListData}
          colorLayer={colorLayer}
          />
          ) :(
          <AffordabilityCost
          allData={allData}
          listData={listData}
          setListData={setListData}
          colorLayer={colorLayer}
          />
          ) }
      </div>
    );
  }
};

export default Affordability;
