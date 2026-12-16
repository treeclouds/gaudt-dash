import { useState } from "react";
import styles from "./peoplemovement.module.css";
import Layout from "../../components/layout";
import NavItemPeopleMovement from "../../components/navitemPeopleMovement";
import { DropdownMoreNav } from "../../components/inputs/dropdownMoreNav";
import Image from "next/image";
import ActivityDistribution from "../../components/PeopleMoveMentComponents/ActivityDistribution";
import InterventionOpportunity from "../../components/PeopleMoveMentComponents/InterventionOpportunity";
import InfrastructurePlanning from "../../components/PeopleMoveMentComponents/InfrastructurePlanning";
import { CommutingPattern } from "../../components/PeopleMoveMentComponents/CommutingPattern";
import { FeatureGuard, GlossaryComponent } from "../../components";
import { useRouter } from "next/router";
import InterventionOpportunity2 from "../../components/PeopleMoveMentComponents/InterventionOpportunity2";
import InterventionOpportunity3 from "../../components/PeopleMoveMentComponents/InterventionOpportunity3";
import Head from "next/head";
import { useSharedState } from "../../context/SharedStateContext";
import PeopleMovementData from "../../components/PeopleMovementData";

// Each tab is a stable key plus the sub_features flag that enables it. The
// selected tab is tracked by key (not by array position), so hiding a tab via
// sub_features can never shift the index of the remaining ones.
const MENU_ITEMS = [
  {
    key: "people_movement_data",
    label: "People Movement Data",
    icon: "/icons/affordability/affordability.svg",
    iconActive: "/icons/affordability/affordabilityActive.svg",
  },
  {
    key: "commuting_pattern",
    label: "Commuting Pattern",
    icon: "/icons/commutingPattern.svg",
    iconActive: "/icons/affordability/housingCostActive.svg",
  },
  {
    key: "activity_distribution",
    label: "Activity Distribution",
    icon: "/icons/affordability/transportation.svg",
    iconActive: "/icons/activityDistributionActive.svg",
  },
  {
    key: "infrastructure_planning",
    label: "Infrastructure Planning",
    icon: "/icons/affordability/affordability.svg",
    iconActive: "/icons/affordability/affordabilityActive.svg",
  },
  {
    key: "intervention_opportunity",
    label: "Intervention Opportunity",
    icon: "/icons/affordability/affordability.svg",
    iconActive: "/icons/affordability/affordabilityActive.svg",
  },
];

// The InterventionOpportunity* components and DropdownMoreNav still call
// setIndex(3/4/5) with the legacy array positions. Translate those numbers to
// the matching tab key so they keep working without touching those components.
const LEGACY_INDEX_TO_KEY = {
  3: "intervention_opportunity",
  4: "intervention_opportunity2",
  5: "intervention_opportunity3",
};

const PoepleMovement = () => {
  const router = useRouter();
  const { cityDetail } = useSharedState();
  const [transport, setTransport] = useState("2 more...");
  // null = "pick the first enabled tab", resolved below. Keeps the landing tab
  // aligned with whatever is leftmost in MENU_ITEMS without hardcoding a key.
  const [activeKey, setActiveKey] = useState(null);

  const subFeatures =
    cityDetail?.section_visibility?.explore_people?.people_movement
      ?.sub_features || {};

  const visibleItems = MENU_ITEMS.filter((item) => subFeatures[item.key]);

  // Fall back to the first enabled tab if the default one is disabled for this
  // city (e.g. India-Varanasi only enables people_movement_data).
  const currentKey = visibleItems.some((item) => item.key === activeKey)
    ? activeKey
    : (visibleItems[0]?.key ?? activeKey);

  const setIndex = (value) => {
    if (typeof value === "number") {
      setActiveKey(LEGACY_INDEX_TO_KEY[value] ?? activeKey);
    } else if (value) {
      setActiveKey(value);
    }
  };

  const [open, setOpen] = useState(false);

  let mainContent = null;
  if (currentKey === "commuting_pattern") {
    mainContent = (
      <FeatureGuard enabled={subFeatures.commuting_pattern}>
        <CommutingPattern />
      </FeatureGuard>
    );
  } else if (currentKey === "activity_distribution") {
    mainContent = (
      <FeatureGuard enabled={subFeatures.activity_distribution}>
        <ActivityDistribution />
      </FeatureGuard>
    );
  } else if (currentKey === "infrastructure_planning") {
    mainContent = (
      <FeatureGuard enabled={subFeatures.infrastructure_planning}>
        <InfrastructurePlanning />
      </FeatureGuard>
    );
  } else if (currentKey === "intervention_opportunity") {
    mainContent = (
      <FeatureGuard enabled={subFeatures.intervention_opportunity}>
        <InterventionOpportunity setIndex={setIndex} />
      </FeatureGuard>
    );
  } else if (currentKey === "intervention_opportunity2") {
    mainContent = (
      <FeatureGuard enabled={subFeatures.intervention_opportunity}>
        <InterventionOpportunity2 setIndex={setIndex} />
      </FeatureGuard>
    );
  } else if (currentKey === "intervention_opportunity3") {
    mainContent = (
      <FeatureGuard enabled={subFeatures.intervention_opportunity}>
        <InterventionOpportunity3 setIndex={setIndex} />
      </FeatureGuard>
    );
  } else if (currentKey === "people_movement_data") {
    mainContent = (
      <FeatureGuard enabled={subFeatures.people_movement_data}>
        <PeopleMovementData setIndex={setIndex} />
      </FeatureGuard>
    );
  }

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
      <div className={`${styles.container}`}>
        <div className="d-flex border-bottom" style={{ height: "60px" }}>
          <div className={`${styles.navBox}`}>
            {visibleItems.map((item) => (
              <div
                className={`${styles.navItem}`}
                key={item.key}
                onClick={() => setActiveKey(item.key)}
              >
                <NavItemPeopleMovement
                  item={item.label}
                  icon={currentKey === item.key ? item.iconActive : item.icon}
                  active={currentKey === item.key}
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
            <div className={`${styles.btnIcon}`} onClick={() => setOpen(true)}>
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
      {mainContent}
    </Layout>
  );
};

export default PoepleMovement;
