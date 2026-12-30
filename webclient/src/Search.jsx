import { useState } from 'react'
import './Search.css'
import icon from './assets/NearSparkIcon.png'
import googleIcon from './assets/extra/Google_Favicon_2025.svg'

//material ui imports
import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import SearchIcon from '@mui/icons-material/Search';
import QuestionMarkIcon from '@mui/icons-material/QuestionMark';
import IconButton from '@mui/material/IconButton';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import EditIcon from '@mui/icons-material/Edit';
import Select from '@mui/material/Select';

//webberui background
import { ConstellationBackground } from "@/components/ui/constellation-background";

function Search() {
  //handling search screen
  const [search, setSearch] = useState('');
  const searchChange = (event) => {
    setSearch(event.target.value);
  };

    //more filtering dropdown
  const [moreButtonText, setMoreButtonText] = useState('More')
  const [moreVisible, setMoreVisible] = useState('none')
  const moreClick = () => {
    setMoreButtonText(moreButtonText === 'Close' ? 'More' : 'Close')
    setMoreVisible(moreVisible === 'block' ? 'none' : 'block')
  }
  const [filterType, setFilterType] = useState('')
  const typeChange = (event) => {
    setFilterType(event.target.value)
  }


  return (
    <>
        <ConstellationBackground
          particleCount={200}
          linkDistance={70}
          speed={0.3}
          mouseRadius={70}
          color={"#ff0000"}
        >
        <Box className="searchScreen">
          <Typography variant="h1">
            Search Nearby
          </Typography>
          <Stack direction="row"
          sx={{
            width: 'fit-content',
            mx: 'auto',
          }}
          spacing={2}
          >
            <ToggleButtonGroup
                value={search}
                exclusive
                onChange={searchChange}
                aria-label="search change">
              <ToggleButton value="ns" aria-label="NearSpark">
                <img src={icon} style={{maxWidth: '20px'}}></img>&nbsp;
                NearSpark
              </ToggleButton>
              <ToggleButton value="google" aria-label="Google">
                <img src={googleIcon} style={{maxWidth: '20px'}}></img>
                &nbsp;Google
              </ToggleButton>
            </ToggleButtonGroup>
            <IconButton color="primary" aria-label="filter">
              <QuestionMarkIcon />
            </IconButton>
          </Stack>
          <Button size="large" onClick={moreClick}>{moreButtonText}</Button>
          <Container maxWidth="sm" style={{display: moreVisible}}>
            <Stack direction="row"
            sx={{
              width: 'fit-content',
              mx: 'auto',
            }}
            spacing={2}
            >
              <TextField label="Keywords" variant="outlined" />
              <TextField label="Location" variant="outlined" />
              <FormControl fullWidth>
                <InputLabel>Type</InputLabel>
                <Select
                  value={filterType}
                  label="Type"
                  onChange={typeChange}
                >
                  <MenuItem value={'Volunteer'}>Volunteer</MenuItem>
                  <MenuItem value={'Club'}>Club</MenuItem>
                  <MenuItem value={'Internship'}>Internship</MenuItem>
                  <MenuItem value={'Program'}>Program</MenuItem>
                  <MenuItem value={'Camp'}>Camp</MenuItem>
                  <MenuItem value={'Other'}>Other</MenuItem>
                </Select>
              </FormControl>
            </Stack>
          </Container>
          <br></br><br></br>
          <Button variant="outlined" endIcon={<SearchIcon />}>
            Go
          </Button>
        </Box>
        </ConstellationBackground>
    </>
  )
}


export default Search
