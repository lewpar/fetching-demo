"use client";

import { useEffect, useState } from "react";
import FruitForm from "./components/FruitForm";

// Base URL for all Supabase REST requests in this page.
const API_URL = "https://amrrlnjbbqyhacrxriju.supabase.co/rest/v1";
// Public API key used to authorize browser-side requests.
const API_KEY = "sb_publishable_Nb5vQZuPK0nzOFIN5Ov4vA_PSYqnHaB";

// Shared auth headers required by Supabase REST endpoints.
const headers = {
  apikey: API_KEY,
  Authorization: `Bearer ${API_KEY}`
};

// Shape of a fruit row returned by the API.
interface ResponseData {
  name: string;
  color: string;
  units: number;
}

async function getFruits() {
    // Request all fruit rows from the "fruits" table.
    const response = await fetch(`${API_URL}/fruits`, { headers });

    // Parse the HTTP response into JSON data.
    const data = await response.json();

    // Tell TypeScript to treat the JSON array as fruit records.
    return data as ResponseData[];
}

export default function Home() {
  // Holds the fruit list once it has been fetched.
  const [ fruits, setFruits ] = useState<ResponseData[]>();

  // Fetch fruits once on initial render and store them in state.
  useEffect(() => {
    getFruits().then((response) => {
      setFruits(response);
    })
  }, []);

  return (
    <>
      {/* Form component responsible for submitting new fruit entries. */}
      <FruitForm>
      </FruitForm>
      
      <div>
        {
          // Render each fruit only when the API response is available.
          fruits?.map((fruit, index) => {
            return (
            <div key={index}>
              {fruit.color} {fruit.name} x {fruit.units}
            </div>)
          })
        }
      </div>
    </>
  );
}
