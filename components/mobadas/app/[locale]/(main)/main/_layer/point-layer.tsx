'use client';

import { useEffect, useState } from "react";
import { CircleMarker } from "react-leaflet";
import { CircularProgress } from "@mui/material";
import { fetchS3Url } from "@/utils/amplifyClient";

import { usePointStore, PointFeature } from "@/store/usePointStore";

export default function PointLayer(){
  const [features, setFeatures] = useState<PointFeature[]>([]);
  const [loading, setLoading] = useState(true);

  const pointSelected = usePointStore((state) => state.pointSelected);
  const setPointSelected = usePointStore((state) => state.setPointSelected); 
  const setImageUrls = usePointStore((state) => state.setImageUrls);

  useEffect(() => {
    const getData = async () => {
      const url = await fetchS3Url('points/matsue/250616_matsue.geojson');
      if (!url) {
        console.error("Failed to fetch S3 URL for points geojson");
        setLoading(false);
        return;
      }
      fetch(url)
        .then((res) => res.json())
        .then((data) => {
          setFeatures(data.features);
          setLoading(false);
            // 各featureのNameごとにS3 URLを取得し、imageUrlsに格納
            Promise.all(
              data.features.map(async (feature: PointFeature) => {
                const url = await fetchS3Url('points/matsue/photos/' + feature.properties?.Name);
                return url;
              })
            ).then((urls) => {
              setImageUrls(urls);
            });
          const names = data.features.map((feature: PointFeature) => feature.properties?.Name);
          setImageUrls(names);
        })
        .catch((e) => console.error(e));
    };
    getData();
  }, []);

  if (loading) return <CircularProgress />;

  return (
    <>
      {features.map((f, idx) => (
        <CircleMarker
          key={idx}
          center={[f.geometry.coordinates[1], f.geometry.coordinates[0]]}
          radius={6}
          pathOptions={{
            color: pointSelected === f ? "red" : "blue",
            fillColor: pointSelected === f ? "red" : "blue",
            fillOpacity: 1.0,
            weight: 1,
            bubblingMouseEvents: false
          }}
          eventHandlers={{
            click: () => setPointSelected(pointSelected === f ? null : f),
          }}
        >
        </CircleMarker>
      ))}
    </>
  );
};
