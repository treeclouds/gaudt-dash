import { presignUrl } from "../../utils/awsSigner";
import { useState, useEffect } from "react";

const ComponentMobadas = () => {
  const [signedUrl, setSignedUrl] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSignedUrl = async () => {
      try {
        const tileUrl =
          "https://0xwevsiuo5.execute-api.ap-southeast-1.amazonaws.com/cog/tiles/10/5/3.png?url=s3://bucket/data.tif";

        const signed = await presignUrl(tileUrl);
        console.log("Signed URL:", signed);
        setSignedUrl(signed);

        // Fetch tile (optional test)
        const response = await fetch(signed);
        console.log("Tile response:", response.status);
      } catch (error) {
        console.error("Error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchSignedUrl();
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <h1>ComponentMobadas</h1>
      <p>Signed URL ready!</p>
      {signedUrl && <pre>{signedUrl}</pre>}
    </div>
  );
};

export default ComponentMobadas;
