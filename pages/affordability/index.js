import { useEffect, useState } from "react";
import Image from "next/image";
import { Navbar } from "../../components/navbar";
import NavItem from "../../components/navitem";
import styles from "./affordability.module.css";
import TransportationCost from "../../features/affordability/transportationCost";
import HousingCost from "../../features/affordability/housingCost";
import AffordabilityCost from "../../features/affordability/affordabilityCost";
import Leafmap from "../../features/leafmap";

import {
  FeatureGuard,
  GlossaryComponent,
  LoadingScreen,
} from "../../components";
import { getDataVizhints, getEconomicData } from "../../api";
import { useRouter } from "next/router";
import { getDataAffordability } from "../../api/saga";
import Head from "next/head";
import { Sidebar } from "../../components/sidebar";
import { useSharedState } from "../../context/SharedStateContext";

// TODO: Translation

const Affordability = () => {
  const { cityDetail } = useSharedState();

  const menuList = [
    "Housing Cost",
    "Transportation Cost",
    "Affordability Cost",
  ];
  const subFeatures =
    cityDetail?.section_visibility?.explore_economic?.affordability
      ?.sub_features || {};

  const filteredMenuList = menuList.filter((item) => {
    // Convert item to snake_case to match the keys in subFeatures
    const key = item.toLowerCase().replace(/\s+/g, "_");
    return subFeatures[key];
  });

  const router = useRouter();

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
  const [pos, setPos] = useState(0);
  const [open, setOpen] = useState(false);

  const [stateDrawer, setStateDrawer] = useState({
    mobileView: false,
    drawerOpen: false,
  });

  const drawerOpen = stateDrawer.drawerOpen;

  const handleDrawerOpen = () =>
    setStateDrawer((prevState) => ({ ...prevState, drawerOpen: !drawerOpen }));
  const handleDrawerClose = () =>
    setStateDrawer((prevState) => ({ ...prevState, drawerOpen: false }));

  // const geoJSONURLs = [
  //   "https://nksg-public.s3.ap-southeast-1.amazonaws.com/gaudt_jakarta_cust01/hnt_data/jakarta-pusat-rw_v2.geojson",
  //   "https://nksg-public.s3.ap-southeast-1.amazonaws.com/gaudt_jakarta_cust01/hnt_data/jakarta-selatan-rw_v2.geojson",
  //   "https://nksg-public.s3.ap-southeast-1.amazonaws.com/gaudt_jakarta_cust01/hnt_data/jakarta-barat-rw_v2.geojson",
  //   "https://nksg-public.s3.ap-southeast-1.amazonaws.com/gaudt_jakarta_cust01/hnt_data/jakarta-timur-rw_v2.geojson",
  //   "https://nksg-public.s3.ap-southeast-1.amazonaws.com/gaudt_jakarta_cust01/hnt_data/jakarta-utara-rw_v2.geojson",
  // ];

  async function getInitData() {
    await getDataAffordability()
      .then((res) => {
        const bigJson = {
          features: res,
          type: "FeatureCollection",
        };
        const listData = res.filter((obj, index) => {
          return (
            index ===
            res.findIndex((o) => obj.properties.WADMKD === o.properties.WADMKD)
          );
        });
        setListData(listData);
        setAllData(bigJson);
      })
      .catch((err) => {
        console.log("ERROR", err);
      });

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
    return (
      <>
        <Head>
          <title>Affordability (H+T)</title>
        </Head>
        <LoadingScreen />
      </>
    );
  } else {
    return (
      <div style={{ overflowY: "hidden" }}>
        <Head>
          <title>Affordability (H+T)</title>
        </Head>
        {open ? (
          <GlossaryComponent
            mode="hnt"
            title="Affordability"
            setOpen={setOpen}
          />
        ) : null}
        <Sidebar
          drawerOpen={drawerOpen}
          handleDrawerClose={handleDrawerClose}
        />
        <Navbar title="Affordability" handleDrawerOpen={handleDrawerOpen} />
        <div className={`${styles.container}`}>
          <div className="d-flex border-bottom" style={{ height: "60px" }}>
            <div className={`${styles.navBox}`}>
              {filteredMenuList.map((item, index) => (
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
              <div
                className={`${styles.btnIcon}`}
                onClick={() => setOpen(true)}
              >
                <Image
                  alt={"/icons/affordability/rightNavbar.svg"}
                  src={"/icons/affordability/rightNavbar.svg"}
                  width={24}
                  height={24}
                />
              </div>
              <div
                className={`${styles.btn}`}
                onClick={() => router.push("/home/insight")}
              >
                Insight
              </div>
            </div>
          </div>
        </div>
        {pos === 0 ? (
          <FeatureGuard enabled={subFeatures?.housing_cost}>
            <HousingCost
              allData={allData}
              listData={listData}
              colorLayer={colorLayer}
            />
          </FeatureGuard>
        ) : pos === 1 ? (
          <FeatureGuard enabled={subFeatures?.transportation_cost}>
            <TransportationCost
              allData={allData}
              listData={listData}
              setListData={setListData}
              colorLayer={colorLayer}
            />
          </FeatureGuard>
        ) : (
          <FeatureGuard enabled={subFeatures?.affordability_cost}>
            <AffordabilityCost
              allData={allData}
              listData={listData}
              setListData={setListData}
              colorLayer={colorLayer}
            />
          </FeatureGuard>
        )}
      </div>
    );
  }
};

export default Affordability;
