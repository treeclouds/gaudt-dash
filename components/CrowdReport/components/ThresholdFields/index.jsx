import { Grid, Field, Label, Input } from "./element";

const formatNumber = (value) => {
  const num = String(value ?? "").replace(/,/g, "");
  if (num === "") return "";
  return parseInt(num, 10).toLocaleString("en-US");
};

/**
 * ThresholdFields — numeric inputs bound to a key/value map.
 *
 * Props:
 *  - fields: Array of { key, label, placeholder? }
 *  - values: { [key]: string }
 *  - onChange: (key, value) => void
 *  - columns: number of grid columns (default 2)
 */
const ThresholdFields = ({ fields = [], values = {}, onChange, columns = 2 }) => (
  <Grid $columns={columns}>
    {fields.map(({ key, label, placeholder }) => (
      <Field key={key}>
        <Label htmlFor={`threshold-${key}`}>{label}</Label>
        <Input
          id={`threshold-${key}`}
          type="text"
          inputMode="numeric"
          value={formatNumber(values[key])}
          placeholder={placeholder || ""}
          onChange={(e) => {
            const raw = e.target.value.replace(/,/g, "");
            if (raw === "" || /^\d+$/.test(raw)) onChange(key, raw);
          }}
        />
      </Field>
    ))}
  </Grid>
);

export default ThresholdFields;
