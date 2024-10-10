import { useEffect, useState } from "react";
import styles from "./peoplemovement.module.css";
import Layout from "../../components/layout";
import NavItemPeopleMovement from "../../components/navitemPeopleMovement";
import { DropdownMoreNav } from "../../components/inputs/dropdownMoreNav";
import Image from "next/image";
import ActivityDistribution from "../../components/PeopleMoveMentComponents/ActivityDistribution";
import InterventionOpportunity from "../../components/PeopleMoveMentComponents/InterventionOpportunity";
import InfrastructurePlanning from "../../components/PeopleMoveMentComponents/InfrastructurePlanning";
import { CommutingPattern } from "../../components/PeopleMoveMentComponents/CommutingPattern";
import { GlossaryComponent, NotSupportedPage } from "../../components";
import { useRouter } from "next/router";
import InterventionOpportunity2 from "../../components/PeopleMoveMentComponents/InterventionOpportunity2";
import InterventionOpportunity3 from "../../components/PeopleMoveMentComponents/InterventionOpportunity3";
import Head from "next/head";
import { useSharedState } from "../../context/SharedStateContext";

const PoepleMovement = () => {
  const router = useRouter();
  const { cityDetail, sharedValue } = useSharedState();
  const [transport, setTransport] = useState("2 more...");
  const [indexMenu, setIndex] = useState(0);
  const [display, setDisplay] = useState(true);
  const menuList = [
    "Commuting Pattern",
    "Activity Distribution",
    "Infrastructure Planning",
    "Intervention Opportunity",
  ];
  const imageList = [
    "/icons/commutingPattern.svg",
    "/icons/affordability/transportation.svg",
    "/icons/affordability/affordability.svg",
    "/icons/affordability/affordability.svg",
    "/icons/affordability/affordability.svg",
  ];

  const imageListActive = [
    "/icons/affordability/housingCostActive.svg",
    "/icons/activityDistributionActive.svg",
    "/icons/affordability/affordabilityActive.svg",
    "/icons/affordability/affordabilityActive.svg",
    "/icons/affordability/affordabilityActive.svg",
  ];

  const [open, setOpen] = useState(false);

  useEffect(() => {
    let letDisplay =
      cityDetail?.section_visibility?.explore_people?.people_movement || false;
    setDisplay(letDisplay);
  }, [sharedValue, cityDetail]);

  return (
    <Layout title="People Movement">
      <Head>
        <title>People Movement</title>
      </Head>
      {open ? (
        <GlossaryComponent
          mode="pmvt"
          title="People Movement"
          setOpen={setOpen}
        />
      ) : null}
      {display ? (
        <div className={`${styles.container}`}>
          <div className="d-flex border-bottom" style={{ height: "60px" }}>
            <div className={`${styles.navBox}`}>
              {menuList.map((item, index) => (
                <div
                  className={`${styles.navItem}`}
                  key={index}
                  onClick={() => setIndex(index)}
                >
                  <NavItemPeopleMovement
                    item={item}
                    icon={
                      indexMenu === index
                        ? imageListActive[index]
                        : imageList[index]
                    }
                    active={indexMenu === index ? true : false}
                  />
                </div>
              ))}
              <DropdownMoreNav
                className={`${styles.dropdownMoreNav}`}
                name={transport}
                items={[
                  "2 more...",
                  "Intervention Opportunity",
                  "Intervention Opportunity2",
                  "Intervention Opportunity3",
                ]}
                setValue={setTransport}
                setIndex={setIndex}
              />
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
      ) : (
        ""
      )}
      {!display ? (
        <NotSupportedPage />
      ) : (
        <>
          <div style={{ display: indexMenu === 0 ? "initial" : "none" }}>
            <CommutingPattern />
          </div>
          <div style={{ display: indexMenu === 1 ? "initial" : "none" }}>
            <ActivityDistribution />
          </div>
          <div style={{ display: indexMenu === 2 ? "initial" : "none" }}>
            <InfrastructurePlanning />
          </div>
          <div style={{ display: indexMenu === 3 ? "initial" : "none" }}>
            <InterventionOpportunity setIndex={setIndex} />
          </div>
          <div style={{ display: indexMenu === 4 ? "initial" : "none" }}>
            <InterventionOpportunity2 setIndex={setIndex} />
          </div>
          <div style={{ display: indexMenu === 5 ? "initial" : "none" }}>
            <InterventionOpportunity3 setIndex={setIndex} />
          </div>
        </>
      )}
    </Layout>
  );
};

export default PoepleMovement;
