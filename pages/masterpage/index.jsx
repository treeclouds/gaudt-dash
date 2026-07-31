import { useState } from "react";
import styled from "styled-components";

import SearchDropdownNK from "../../components/global/SearchDropdown";
import ButtonNK from "@/components/global/ButtonGlobal";
import CheckboxNK from "@/components/global/CheckboxGlobal";
import CheckboxGroupNK from "@/components/global/CheckboxGroupGlobal";
import RadioGroupNK from "@/components/global/RadioGroupGlobal";

import CloseIcon from "@mui/icons-material/Close";
import SearchIcon from "@mui/icons-material/Search";
import DateRangeIcon from "@mui/icons-material/DateRange";

const PageWrapper = styled.div`
  padding: 40px;
  max-width: 900px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 48px;
`;

const Section = styled.section`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const SectionTitle = styled.h2`
  font-size: 18px;
  font-weight: 600;
  color: #111827;
  border-bottom: 1px solid #e5e7eb;
  padding-bottom: 8px;
`;

const Row = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
`;

const dummyOptions = [
  { value: "antasari", label: "Antasari" },
  { value: "daan-mogot", label: "Daan Mogot" },
  { value: "di-panjaitan", label: "DI Panjaitan" },
  { value: "fatmawati", label: "Fatmawati" },
  { value: "gajah-mada", label: "Gajah Mada" },
];

const notificationItems = [
  { value: "email", label: "Email notifications" },
  { value: "sms", label: "SMS notifications" },
  { value: "push", label: "Push notifications" },
];

const MasterPage = () => {
  const [roadValue, setRoadValue] = useState(null);
  const [travelMode, setTravelMode] = useState(null);

  const [rememberMe, setRememberMe] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);

  const [selectedNotifications, setSelectedNotifications] = useState([]);
  const [selectedPlan, setSelectedPlan] = useState("");

  const planOptions = [
    { value: "monthly", label: "Monthly" },
    { value: "yearly", label: "Yearly", description: "Save 20%" },
  ];

  return (
    <PageWrapper>
      <h1>Master Page — Component Reference</h1>

      {/* ── SearchDropdownNK ─────────────────────────────── */}
      <Section>
        <SectionTitle>SearchDropdownNK</SectionTitle>

        <Row>
          <div style={{ width: 320 }}>
            <SearchDropdownNK
              options={dummyOptions}
              selectedValue={roadValue}
              onSelect={setRoadValue}
              placeholder="Select road name"
              leadingIcon={<SearchIcon fontSize="small" />}
            />
          </div>

          <div style={{ width: 320 }}>
            <SearchDropdownNK
              options={dummyOptions}
              selectedValue={travelMode}
              onSelect={setTravelMode}
              placeholder="Select travel mode"
              leadingIcon={<DateRangeIcon fontSize="small" />}
              searchable={false}
            />
          </div>
        </Row>
      </Section>

      {/* ── ButtonNK ─────────────────────────────────────── */}
      <Section>
        <SectionTitle>ButtonNK</SectionTitle>

        <Row>
          <ButtonNK variant="primary">Primary</ButtonNK>
          <ButtonNK variant="secondary">Secondary</ButtonNK>
          <ButtonNK variant="danger">Danger</ButtonNK>
          <ButtonNK variant="dangerSecondary">Danger Secondary</ButtonNK>
          <ButtonNK variant="neutral">Neutral</ButtonNK>
        </Row>

        <Row>
          <ButtonNK
            variant="primary"
            rightIcon={<CloseIcon fontSize="small" />}
          >
            With right icon
          </ButtonNK>
          <ButtonNK variant="primary" size="sm">
            Small
          </ButtonNK>
          <ButtonNK variant="primary" size="lg">
            Large
          </ButtonNK>
          <ButtonNK variant="primary" shape="rounded">
            Rounded
          </ButtonNK>
          <ButtonNK variant="primary" disabled>
            Disabled
          </ButtonNK>
        </Row>
      </Section>

      {/* ── CheckboxNK standalone ────────────────────────── */}
      <Section>
        <SectionTitle>CheckboxNK (standalone)</SectionTitle>

        <Row style={{ flexDirection: "column", alignItems: "flex-start" }}>
          <CheckboxNK
            checked={rememberMe}
            onChange={setRememberMe}
            label="Remember me"
            description="Save my login details for next time."
          />
          <CheckboxNK
            checked={agreeTerms}
            onChange={setAgreeTerms}
            label="I agree to the terms and conditions"
          />
          <CheckboxNK
            checked={true}
            onChange={() => {}}
            label="Disabled — checked"
            disabled
          />
          <CheckboxNK
            checked={false}
            onChange={() => {}}
            label="Disabled — unchecked"
            disabled
          />
        </Row>
      </Section>

      {/* ── CheckboxGroupNK ──────────────────────────────── */}
      <Section>
        <SectionTitle>CheckboxGroupNK (dynamic list)</SectionTitle>

        <Row style={{ flexDirection: "column", alignItems: "flex-start" }}>
          <CheckboxGroupNK
            items={notificationItems}
            selectedItems={selectedNotifications}
            onChange={setSelectedNotifications}
          />
        </Row>

        <p style={{ fontSize: 13, color: "#6b7280" }}>
          Selected: {JSON.stringify(selectedNotifications)}
        </p>
      </Section>

      <Section>
        <RadioGroupNK
          name="planType"
          items={planOptions}
          selectedValue={selectedPlan}
          onChange={setSelectedPlan}
        />

        <p style={{ fontSize: 13, color: "#6b7280" }}>
          Selected: {selectedPlan}
        </p>
      </Section>
    </PageWrapper>
  );
};

export default MasterPage;
