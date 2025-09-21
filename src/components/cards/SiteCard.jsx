import { Box, Button, Card, CardBody, CardFooter, Heading, Image, Stack, StackDivider, Text } from '@chakra-ui/react';
import siteMap from "../../assets/site_map.png";

const siteDetails = {
  siteNmber:"9",
  siteMap:siteMap,
  electric:"50",
  water:"yes",
  sewer:"yes",
  type:"RV/Tent",
  maxRV:"65",
  access: "Pull-Through",
  features:"Firepit/Ring, Grill, Picnic Table, Satellite Reception."
}
const SiteCard = () => {
  return (
  <Card
    direction={{ base: 'column', sm: 'row' }}
    overflow='hidden'
    variant='filled'
  >
    <Stack spacing={2} direction='row' >
      <Image
        objectFit='cover'
        maxW={{ base: '200px', sm: '200px' }}
        src={siteDetails.siteMap}
        alt='site 9'
      />
      <Stack width={"100%"} >
        <Box width={"100%"} align={"start"} pl={4} pt={6}>
          <Heading size='md'>{`Site ${siteDetails.siteNmber}`}</Heading>
        </Box>
        <Box width={"100%"} align={"start"} pl={4}>
          <Text size='md'>{`Electric: ${siteDetails.electric} `}</Text>
          <Text>{`Water: ${siteDetails.water}`}</Text>
          <Text>{`Sewer: ${siteDetails.sewer}`}</Text>
        </Box>
        <Box width={"100%"} align={"start"} pl={4}>
          <Button variant='solid' colorScheme='blue'>
            Details
          </Button>
        </Box>
      </Stack>
    </Stack>
    <Stack>
      <CardBody>
        <Stack divider={<StackDivider />} spacing='1' >
          <Text py='1'>
          {`Type: ${siteDetails.type} | Max: ${siteDetails.maxRV} | Access: ${siteDetails.access}`}
          </Text>
          <Text py='1'>
            {`Features: ${siteDetails.features}`}
          </Text>
      </Stack>
      </CardBody>
    </Stack>
  </Card>
  )
}

export default SiteCard;