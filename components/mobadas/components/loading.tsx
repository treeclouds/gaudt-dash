import { Stack, CircularProgress } from "@mui/material"


type Props = {
  color?: "primary" | "secondary",
}

export function LoadingPage(props: Props) {
  const color = props.color ?? "primary";

  return (
    <Stack
      width="100%"
      height="100%"
      color={`${color}.main`}
      // bgcolor={blueGrey[100]}
      alignItems="center"
      justifyContent="center"
    >
      Loading ...
      <CircularProgress color={color}/>
    </Stack>
  );
}