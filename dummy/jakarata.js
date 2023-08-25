export function jakarata() {
  const mydata = {
    type: 'FeatureCollection',
    features: [
      {
        type: 'Feature',
        properties: {
            "valuePerSqm":100,"growth":-1
        },
        geometry: {
          coordinates: [
            [
              [106.82289097114972, -6.183191220491963],
              [106.82289097114972, -6.186688509449297],
              [106.83628841562631, -6.186688509449297],
              [106.83628841562631, -6.183191220491963],
              [106.82289097114972, -6.183191220491963]
            ]
          ],
          type: 'Polygon'
        }
      },
      {
        type: 'Feature',
        properties: {"valuePerSqm":200,"growth":4},
        geometry: {
          coordinates: [
            [
              [106.8230406632672, -6.18743261049778],
              [106.8230406632672, -6.191376328561034],
              [106.83658779986138, -6.191376328561034],
              [106.83658779986138, -6.18743261049778],
              [106.8230406632672, -6.18743261049778]
            ]
          ],
          type: 'Polygon'
        }
      },
      {
        type: 'Feature',
        properties: {"valuePerSqm":300,"growth":8},
        geometry: {
          coordinates: [
            [
              [106.81890337322346, -6.159682933857411],
              [106.81890337322346, -6.164146795197098],
              [106.82977866902434, -6.164146795197098],
              [106.82977866902434, -6.159682933857411],
              [106.81890337322346, -6.159682933857411]
            ]
          ],
          type: 'Polygon'
        }
      }
    ]
  };
  return mydata;
}

{`volume ? (width: 40%
  ) : (
    width: 100% `)}
    {`${style.btn}  ${volume? style.active : null}`}