import {
  FormControl,
  FormLabel,
  FormErrorMessage,
  FormHelperText,
  RadioGroup,
  HStack,
  Radio,
} from '@chakra-ui/react'

const SearchByForm = ({handleSearchByChange}) => {
  const handleInputChange = (e) => {
    handleSearchByChange(e);
  }
  return (
    <div>
      <FormControl as='fieldset'>
        <FormLabel as='legend'>Search By</FormLabel>
        <RadioGroup onChange={handleInputChange}>
          <HStack spacing='24px'>
            <Radio value='date'>Date</Radio>
            <Radio value='site'>Site</Radio>
          </HStack>
        </RadioGroup>
      </FormControl>
    </div>
  )
}

export default SearchByForm;