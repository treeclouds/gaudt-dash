import React from "react";
import {
  FrameworkCard,
  FrameworkHeader,
  FrameworkTitleGroup,
  FrameworkTitleMark,
  FrameworkTitle,
  FrameworkSubtitle,
  FrameworkCount,
  FrameworkTable,
  FrameworkThead,
  FrameworkRow,
  TierBadge,
  FrameworkClass,
  FrameworkRule,
  WeightChip,
  FrameworkEmpty,
  AbbrevRow,
  AbbrevItem,
  AbbrevKey,
} from "./element";

const TIER_COLORS = {
  5: { bg: "#fecdd3", fg: "#be123c" },
  4: { bg: "#fed7aa", fg: "#c2410c" },
  3: { bg: "#fde68a", fg: "#b45309" },
  2: { bg: "#dbeafe", fg: "#1d4ed8" },
  1: { bg: "#d1fae5", fg: "#047857" },
  0: { bg: "#e5e7eb", fg: "#4b5563" },
};

const TIER_FALLBACK = { bg: "#e5e7eb", fg: "#4b5563" };

const ABBREVIATIONS = [
  { key: "CFR", label: "Crowd Flow Rate" },
  { key: "CP", label: "Crowd Pressure" },
  { key: "TE", label: "Throughput Efficiency" },
];

const normalizeClasses = (payload) => {
  const entries = Array.isArray(payload)
    ? payload.map((item) => [item?.class ?? item?.name, item])
    : Object.entries(payload ?? {});

  return entries
    .map(([key, item]) => ({
      id: key,
      name: item?.class ?? key,
      rule: item?.rule_definition ?? "",
      tier: typeof item?.tier === "number" ? item.tier : null,
    }))
    .filter((item) => item.tier !== null)
    .sort((a, b) => b.tier - a.tier);
};

const ClassificationFramework = ({ labels = {}, isLoading = false }) => {
  const classes = normalizeClasses(labels);

  return (
    <FrameworkCard>
      <FrameworkHeader>
        <FrameworkTitleGroup>
          <FrameworkTitleMark />
          <FrameworkTitle>Crowd Classification Framework</FrameworkTitle>
        </FrameworkTitleGroup>
        {!isLoading && classes.length > 0 && (
          <FrameworkCount>{classes.length} tiers</FrameworkCount>
        )}
      </FrameworkHeader>

      <FrameworkSubtitle>
        How each road class is derived from flow rate, crowd pressure and
        throughput efficiency.
      </FrameworkSubtitle>

      {isLoading ? (
        <FrameworkEmpty>Loading classification rules...</FrameworkEmpty>
      ) : classes.length === 0 ? (
        <FrameworkEmpty>No classification rules available</FrameworkEmpty>
      ) : (
        <>
          <FrameworkTable>
            <FrameworkThead>
              <tr>
                <th style={{ width: "2.5rem" }}>Tier</th>
                <th style={{ width: "30%" }}>Class</th>
                <th>Rule definition</th>
                <th style={{ width: "4rem" }}>Weight</th>
              </tr>
            </FrameworkThead>
            <tbody>
              {classes.map((item) => {
                const palette = TIER_COLORS[item.tier] ?? TIER_FALLBACK;

                return (
                  <FrameworkRow key={item.id}>
                    <td>
                      <TierBadge $bg={palette.bg} $fg={palette.fg}>
                        {item.tier}
                      </TierBadge>
                    </td>
                    <td>
                      <FrameworkClass $accent={palette.fg}>
                        {item.name}
                      </FrameworkClass>
                    </td>
                    <td>
                      <FrameworkRule>{item.rule}</FrameworkRule>
                    </td>
                    <td>
                      <WeightChip $bg={palette.bg} $fg={palette.fg}>
                        {item.tier}
                      </WeightChip>
                    </td>
                  </FrameworkRow>
                );
              })}
            </tbody>
          </FrameworkTable>

          <AbbrevRow>
            {ABBREVIATIONS.map((item) => (
              <AbbrevItem key={item.key}>
                <AbbrevKey>{item.key}</AbbrevKey>
                {item.label}
              </AbbrevItem>
            ))}
          </AbbrevRow>
        </>
      )}
    </FrameworkCard>
  );
};

export default ClassificationFramework;
