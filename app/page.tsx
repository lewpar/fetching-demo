"use client";

import { useEffect, useState } from "react";
import FruitForm from "./components/FruitForm";

const API_URL = "https://amrrlnjbbqyhacrxriju.supabase.co/rest/v1";
const API_KEY = "sb_publishable_Nb5vQZuPK0nzOFIN5Ov4vA_PSYqnHaB";

const headers = {
  apikey: API_KEY,
  Authorization: `Bearer ${API_KEY}`
};

interface ResponseData {
  name: string;
  color: string;
  units: number;
}

async function getFruits() {
    // Make the request
    const response = await fetch(`${API_URL}/fruits`, { headers });

    // Converting the data
    const data = await response.json();

    // Returning the data
    return data as ResponseData[];
}

export default function Home() {
  const [ fruits, setFruits ] = useState<ResponseData[]>();

  // This runs when the page loads ONCE
  useEffect(() => {
    getFruits().then((response) => {
      setFruits(response);
    })
  }, []);

  return (
    <>
      <FruitForm>
      </FruitForm>
      
      <div>
        {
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
