import {
  FormControl,
  FormLabel,
  FormErrorMessage,
  FormHelperText,
  RadioGroup,
  HStack,
  Radio,
} from '@chakra-ui/react';

const ShelterTypeForm = ({handleShelterTypeChange}) => {
  const handleInputChange = (e) =>{
   handleShelterTypeChange(e);
  }
  return (
    <div>
      <FormControl as='fieldset'>
        <FormLabel as='legend'>Shelter Type</FormLabel>
        <RadioGroup onChange={handleInputChange}>
          <HStack spacing='24px'>
            <Radio value='camper'>Camper</Radio>
            <Radio value='tent'>Tent</Radio>
          </HStack>
        </RadioGroup>
      </FormControl>
    </div>
  )
}

export default ShelterTypeForm;