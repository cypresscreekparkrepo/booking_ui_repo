import React, { useState } from 'react'
import SearchByForm from './SearchByForm';
import { Stack } from '@chakra-ui/react';
import ShelterTypeForm from './ShelterTypeForm';
import TrailerSizeForm from './TrailerSizeForm';
import Calendar_2a from '../calendars/calendar_2a/Calendar_2a';

const SiteSearchForm = () => {
  const [searchBy, setSearchBy]=useState();
  const [shelterType, setShelterType] = useState();
  const [tralerSize, setTrailerSize] = useState();

  const handleShelterTypeChange = (e)=>{
    setShelterType(e);
  }
  const handleTrailerSizeChange = (e)=>{
    setTrailerSize(e);
  }
    const handleSearchByChange =(e)=>{
    setSearchBy(e);
  }

  return (
    <>
      <Stack margin={5}>
        <ShelterTypeForm handleShelterTypeChange={handleShelterTypeChange} />
        {shelterType==="camper"&&<TrailerSizeForm handleTrailerSizeChange={handleTrailerSizeChange} />}
        <SearchByForm handleSearchByChange={handleSearchByChange} />
        {searchBy==="date"&&<Calendar_2a />}
      </Stack>
    </>
  )
}

export default SiteSearchForm;