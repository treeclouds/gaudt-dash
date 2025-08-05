import NotSupportedPage from "../NotSupportedPage";

export default function FeatureGuard({ enabled, children }) {
  if (!enabled) return <NotSupportedPage />;
  return <>{children}</>;
}
