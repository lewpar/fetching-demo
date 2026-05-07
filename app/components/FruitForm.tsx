"use client";

import { useState } from "react";
import "./FruitForm.tsx.css"

const API_URL = "https://amrrlnjbbqyhacrxriju.supabase.co/rest/v1";
const API_KEY = "sb_publishable_Nb5vQZuPK0nzOFIN5Ov4vA_PSYqnHaB";

const headers = {
  apikey: API_KEY,
  Authorization: `Bearer ${API_KEY}`,
  'Content-Type': 'application/json',
};

interface ResponseData {
  name: string;
  color: string;
  units: number;
}

async function sendToSupabase(name: string, color: string, units: number) {
    console.log(name);
    console.log(color);
    console.log(units);

    const payload = {
        name: name,
        color: color,
        units: units
    } as ResponseData;

    const response = await fetch(`${API_URL}/fruits`, 
        { 
            headers,
            method: "POST",
            body: JSON.stringify(payload)
        });

    console.log(response.status);
}

export default function FruitForm() {
    const [ name, setName ] = useState<string>("");
    const [ color, setColor ] = useState<string>("");
    const [ units, setUnits ] = useState<number>(0);

    function onNameChanged(event: any) {
        setName(event.target.value)
    }

    function onColorChanged(event: any) {
        setColor(event.target.value);
    }

    function onUnitsChanged(event: any) {
        setUnits(event.target.value);
    }

    return (
        <>
            <h1>Fruit Form 🐱</h1>

            <form>
                <label>Name</label>
                <input onChange={onNameChanged} type="text"/>

                <label>Color</label>
                <input onChange={onColorChanged} type="text"/>

                <label>Units</label>
                <input onChange={onUnitsChanged} type="number"/>

                <button type="button" onClick={() => { sendToSupabase(name, color, units) }}>Add Fruit</button>
            </form>
        </>
    );
}