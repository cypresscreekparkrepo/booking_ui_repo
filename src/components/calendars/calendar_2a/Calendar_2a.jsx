import React, { useState } from 'react'
import { DayPicker } from 'react-day-picker';
import "react-day-picker/style.css";

const Calendar_2a = () => {
  const [selected, setSelected] = useState();
  return (
    <DayPicker
      mode="single"
      selected={selected}
      onSelect={setSelected}
      footer={
        selected ? `Selected: ${selected.toLocaleDateString()}` : "Pick a day."
      }
    />
  );
}

export default Calendar_2a