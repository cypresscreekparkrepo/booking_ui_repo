import { FormControl, FormLabel, Select } from '@chakra-ui/react';
import React from 'react'

const TrailerSizeForm = ({handleTrailerSizeChange}) => {
  const handleInputChange = (e) =>{
   handleTrailerSizeChange(e.target.value);
  }
  return (
    <div>
      <FormControl maxW={"250px"}>
        <FormLabel>Select RV Size & Power</FormLabel>
        <Select onChange={handleInputChange} placeholder='Select RV Size & Power'>
          <option value={"small"} >Small (Under 25ft) -30 Amp</option>
          <option value={"medium"} >Medium (25ft) -30 Amp</option>
          <option value={"large"} >Large (Over 35ft) -50 Amp</option>
          <option value={"fifthWheel"} >Fifth Wheel -50 Amp</option>
        </Select>
      </FormControl>
    </div>
  )
}

export default TrailerSizeForm;