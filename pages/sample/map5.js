import React, { useRef, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import maplibregl from 'maplibre-gl';
import Layout from '../../components/layout/Layout';

export default function Example() {

const mapContainer = useRef(null);

useEffect(() => {
  const map = new maplibregl.Map({
    container: mapContainer.current,
    attributionControl: false,
    style: 'https://api.maptiler.com/maps/streets/style.json?key=OJuc7my6ja6K7YHSqoNg',
    center: [12.550343, 55.665957],
    zoom: 8
  });


  return () => map.remove();
}, []);

  return (
    <>
<Layout page="link">
<div className="position-absolute" ref={mapContainer} style={{height:'100%',width: '100%' }}/>
</Layout>

    </>
  );
}
