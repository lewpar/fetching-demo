"use client";

import { useState } from "react";
import "./FruitForm.tsx.css"

// Base URL for Supabase REST operations used by this form.
const API_URL = "https://amrrlnjbbqyhacrxriju.supabase.co/rest/v1";
// Public API key used for client-side authorization.
const API_KEY = "sb_publishable_Nb5vQZuPK0nzOFIN5Ov4vA_PSYqnHaB";

// Shared request headers for authenticated JSON API calls.
const headers = {
  apikey: API_KEY,
  Authorization: `Bearer ${API_KEY}`,
  'Content-Type': 'application/json',
};

// Payload schema for records in the "fruits" table.
interface ResponseData {
  name: string;
  color: string;
  units: number;
}

async function sendToSupabase(name: string, color: string, units: number) {
    // Temporary debug logs for submitted values.
    console.log(name);
    console.log(color);
    console.log(units);

    // Shape the request body to match the "fruits" table columns.
    const payload = {
        name: name,
        color: color,
        units: units
    } as ResponseData;

    // Create a new fruit record through the Supabase REST endpoint.
    const response = await fetch(`${API_URL}/fruits`, 
        { 
            headers,
            method: "POST",
            body: JSON.stringify(payload)
        });

    // Temporary debug log for request outcome.
    console.log(response.status);
}

export default function FruitForm() {
    // Controlled input state for each form field.
    const [ name, setName ] = useState<string>("");
    const [ color, setColor ] = useState<string>("");
    const [ units, setUnits ] = useState<number>(0);

    // Keep the "name" state in sync with the name input.
    function onNameChanged(event: any) {
        setName(event.target.value)
    }

    // Keep the "color" state in sync with the color input.
    function onColorChanged(event: any) {
        setColor(event.target.value);
    }

    // Keep the "units" state in sync with the number input.
    function onUnitsChanged(event: any) {
        // Browser number inputs still provide values as strings.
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

                {/* Submit current field values to Supabase without reloading the page. */}
                <button type="button" onClick={() => { sendToSupabase(name, color, units) }}>Add Fruit</button>
            </form>
        </>
    );
}
