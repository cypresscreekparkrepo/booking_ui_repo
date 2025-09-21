import { useEffect, useState } from 'react';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";
import "./calendar_1.css"

const excludedDates=[
  { date: new Date(), message: "Today is excluded" },
  { date: "2025-09-26", message: "This day is excluded" },
]

const Calendar_1 = () => {
   const [selectedDate, setSelectedDate] = useState(new Date());

   useEffect(()=>{
    console.log(selectedDate);
   },[selectedDate])
   
  return (
    <div>
      <DatePicker
        selected={selectedDate}
        onChange={(date) => setSelectedDate(date)}
        excludeDates={excludedDates}
      />
    </div>
  )
}

export default Calendar_1