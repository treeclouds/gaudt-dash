import { MobadasComponent } from "@/components";
import dynamic from "next/dynamic";

// Import map component tanpa SSR
const LeafletMap = dynamic(() => import("../../components/LeafletMap"), {
  ssr: false, // PENTING! Disable server-side rendering
});

export default function ModabasPage() {
  return (
    <div style={{ height: "100vh", width: "100%" }}>
      <LeafletMap />
      <MobadasComponent />
    </div>
  );
}
