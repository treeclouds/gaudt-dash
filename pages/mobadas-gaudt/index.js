import dynamic from "next/dynamic";

const MobadasPage = dynamic(
  () => import("../../components/mobadas/app/[locale]/(main)/main/page"),
  {
    ssr: false,
  }
);

export default function MobadasPageWrapper() {
  return <MobadasPage />;
}
