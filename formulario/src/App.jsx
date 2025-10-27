import { useState } from 'react'
import './App.css'
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import TextField from '@mui/material/TextField';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import Radio from '@mui/material/Radio';
import InputLabel from '@mui/material/InputLabel';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';
import Rating from '@mui/material/Rating';
import Checkbox from '@mui/material/Checkbox';
import Button from '@mui/material/Button';

function App() {
  const [data, setData] = useState({
    name: '',
    surname: '',
    age: '',
    genre: '',
    programmingLanguage: '',
    rating: '',
    terms: ''
  });
  const [programmingLanguage, setProgrammingLanguage] = useState("");

  const handleData = (event) => {
    console.log(data);
  }

  const handleSelectChange = (event) => {
    setProgrammingLanguage(event.target.value)
  }

  const handleCleanFields = (event) => {
      const name = document.getElementById("nombre");
      const surname = document.getElementById("apellidos");
      const age = document.getElementById("edad");
      const genre = document.getElementById("radio-group");
      const programmingLanguage = document.getElementById("selected");
      const rating = document.getElementById("rating");
      const terms = document.getElementById("terms");

      name.value = '';
      surname.value = '';
      age.value = '';
      genre.value = "";
      programmingLanguage.value = '';
      rating.value = "";
      terms.checked = false;
  }

  const handleDisableButton = (event) => {
      const terms = document.getElementById("terms");
      const sendBtn = document.getElementById("enviar");

      if ( !terms.checked ) {
          sendBtn.removeAttribute("disabled")
      }
  }

  return (
    <>
      <Container>
        <Grid container spacing={1}>
          <Grid size={{xs: 4, md: 5}}>
            <TextField id='nombre' type='text' required placeholder='Nombre*' sx={{width: '100%'}}
            onChange={ e => {
              setData({
                ...data,
                name: e.target.value
              })
            }}
            ></TextField>
          </Grid>
          <Grid size={{xs: 4, md: 5}}>
            <TextField id='apellidos' type='text' required placeholder='Apellidos*' sx={{width: '100%'}}
            onChange={ e => {
              setData({
                ...data,
                surname: e.target.value
              })
            }}
            ></TextField>
          </Grid>
          <Grid size={2}>
            <TextField id='edad' type='number' required placeholder='Edad*' sx={{width: '100%'}}
            onChange={ e => {
              setData({
                ...data,
                age: e.target.value
              })
            }}
            ></TextField>
          </Grid>
          <Grid size={{xs: 4, md: 5}}>
            <FormControl>
              <FormLabel id="radio-buttons">Género</FormLabel>
              <RadioGroup row aria-labelledby='radio-buttons' id="radio-group">
                <FormControlLabel value="femenino" control={<Radio/>} label="Femenino"
                onChange={ e => {
                  setData({
                    ...data,
                    genre: e.target.value
                  })
                }}
                />
                <FormControlLabel value="masculino" control={<Radio/>} label="Masculino"
                onChange={ e => {
                  setData({
                    ...data,
                    genre: e.target.value
                  })
                }}
                />
                <FormControlLabel value="otro" control={<Radio/>} label="Otro"
                onChange={ e => {
                  setData({
                    ...data,
                    genre: e.target.value
                  })
                }}
                />
              </RadioGroup>
            </FormControl>
          </Grid>
          <Grid size={{xs: 6, md: 7}}>
            <FormControl sx={{width: '100%'}}>
              <InputLabel id="select">Lenguage de programación favorito</InputLabel>
              <Select 
              id='selected'
              labelId='select'
              label='Lenguage de programación favorito'
              value={programmingLanguage}
              required
              onChange={ e => {
                  setData({
                    ...data,
                    programmingLanguage: e.target.value
                  })
                  handleSelectChange(e)
                }}
              >
                <MenuItem value={"javascript"} label={'hola'}>JavaScript</MenuItem>
                <MenuItem value={"java"}>Java</MenuItem>
                <MenuItem value={"python"}>Python</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid size={{xs: 10, md: 12}}>
            <Divider sx={{borderWidth: '1px'}} />
          </Grid>
          <Grid size={{xs: 10, md: 12}} sx={{alignContent: 'start', alignItems: 'start'}}>
            <Typography>Puntúa esta encuesta</Typography>
            <Rating size='large'
            onChange={ e => {
                  setData({
                    ...data,
                    rating: e.target.value
                  })
                }}
            id="rating"
            ></Rating>
          </Grid>
          <Grid size={{xs: 10, md: 12}}>
            <FormControlLabel 
              label="He leído los términos y condiciones"
              control={
                <Checkbox
                  id="terms"
                  value="accepted"
                  onChange={ e => {
                  setData({
                    ...data,
                    terms: e.target.value
                  })
                }}
                />
              }
            />
          </Grid>
          <Grid size={{xs: 5, md: 6}}>
            <Button variant='contained' id="enviar" sx={{width: '100%'}} type='submit' onClick={handleData}>ENVIAR</Button>
          </Grid>
          <Grid size={{xs: 5, md: 6}}>
            <Button variant='outlined' sx={{width: '100%', color: 'orange', borderColor: 'orange'}} onClick={handleCleanFields}>LIMPIAR</Button>
          </Grid>
        </Grid>
      </Container>
    </>
  )
}

export default App
