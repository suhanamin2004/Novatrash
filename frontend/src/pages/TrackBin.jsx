import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import Map from "../pages/map";
import api from "../api/axios";

export default function TrackBin() {
  const { id } = useParams();        // 1️⃣ read id from URL
  const [bin, setBin] = useState(null);

   

  useEffect(() => {
    // 2️⃣ fetch bin data using id
    api
      .get(`/api/track/${id}`)
      .then((res) => setBin(res.data))
      .catch(() => alert("Bin not found"));
  }, [id]);

  // 3️⃣ wait until data comes
  if (!bin) return <h2>Loading map...</h2>;

  // 4️⃣ send latitude & longitude to Map
  return (
    <Map
      user={{
        latitude: bin.latitude,
        longitude: bin.longitude,
      }}
    />
  );
}
