import React, { useState, useEffect } from 'react';
import { Box,Typography,TextField,Button,Paper,Radio,RadioGroup,FormControlLabel,FormControl,FormLabel,InputLabel,MenuItem,Select} from '@mui/material';
import Swal from 'sweetalert2'
import { addDestinationAPI } from '../services/allAPIs';
import { useNavigate } from 'react-router-dom';

function Form({ onSave }) {

  const navigate = useNavigate();
  
  const [loggedUserEmail, setLoggedUserEmail] = useState('');

  useEffect(() => {
    const email = localStorage.getItem("loggedInUser");
    if (email) setLoggedUserEmail(email);
  }, []);

  const [formData, setFormData] = useState({
    destinationName: "",
    country: "",
    category: "",
    date: "",
    notes: "",
    status: "",
    images: [],
    userEmail: ""
  });

  
  useEffect(() => {
    setFormData(prev => ({ ...prev, userEmail: loggedUserEmail }));
  }, [loggedUserEmail]);

  const handleImageUpload = async (e) => {
    const files = Array.from(e.target.files);
    const processedFiles = await Promise.all(
      files.map(async (file) => {
        const base64 = await convertToBase64(file);
        return { name: file.name, data: base64 };
      })
    );

    setFormData(prev => ({
      ...prev,
      images: [...prev.images, ...processedFiles]
    }));
  };

  const convertToBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
    });
  };

  const handleSubmit = async () => {
    try {
      const response = await addDestinationAPI(formData);
      console.log("Saved:", response);
      onSave(formData);
      if (response.status === 201) {
        Swal.fire({
          title: "Added Destination Successfully!",
          text: "Destination Added",
          icon: "success",
          draggable: true
        });
        navigate('/home');
      }
    } catch (error) {
      Swal.fire({
        title: "An error occured!",
        icon: "error",
        draggable: true
      });
    }
  };

  return (
    <Box sx={{ p: 5, mt: 6, display: 'flex', justifyContent: 'center', backgroundImage: "url('https://static.vecteezy.com/system/resources/previews/025/871/495/original/travel-destination-background-and-template-design-with-travel-destinations-and-famous-landmarks-and-attractions-for-tourism-let-s-go-travel-illustration-vector.jpg')",
      backgroundSize: "cover", backgroundPosition: "center",backgroundRepeat: "no-repeat",}}>
      <Paper elevation={6} sx={{  width: '40%',p: 6, maxHeight: '150vh', display: 'flex', flexDirection: 'column',gap: 2,mt: 2}}>
        <Typography variant='h3' sx={{ textAlign: 'center', mb: 3, textShadow: "0px 2px 6px rgba(0,0,0,0.7)" }}>
          Add Destination
        </Typography>

        

        <TextField label="Destination Name" value={formData.destinationName} onChange={(e) => setFormData({ ...formData, destinationName: e.target.value })} variant="outlined" fullWidth />
        <TextField label="Country" value={formData.country} variant="outlined" fullWidth onChange={(e) => setFormData({ ...formData, country: e.target.value })} />

        <FormControl fullWidth>
          <InputLabel id="demo-simple-select-label">Category/Type</InputLabel>
          <Select onChange={(e) => setFormData({ ...formData, category: e.target.value })} labelId="demo-simple-select-label"
          id="demo-simple-select" value={formData.category} label="Category/Type">
            <MenuItem value="City">City</MenuItem>
            <MenuItem value="Beach">Beach</MenuItem>
            <MenuItem value="Mountain">Mountain</MenuItem>
            <MenuItem value="Historical Site">Historical Site</MenuItem>
          </Select>
        </FormControl>

        <TextField type="date" value={formData.date} onChange={(e) => setFormData({ ...formData, date: e.target.value })} variant="outlined" fullWidth />
        <TextField label="Notes" value={formData.notes} onChange={(e) => setFormData({ ...formData, notes: e.target.value })} variant="outlined" fullWidth multiline rows={3} />

        <FormControl>
          <FormLabel sx={{ fontSize: '23px',mb:2,mt:3 }}>Status</FormLabel>
          <RadioGroup row onChange={(e) => setFormData({ ...formData, status: e.target.value })} sx={{gap:7}}>
            <FormControlLabel value="Wishlist" control={<Radio />} label="Wishlist" />
            <FormControlLabel value="Visited" control={<Radio />} label="Visited"  />
          </RadioGroup>
        </FormControl>

        {/* Upload Button */}
        <label htmlFor="upload-image">
          <input id="upload-image" hidden accept="image/*" multiple type="file" onChange={handleImageUpload} />
          <img
            src="https://th.bing.com/th/id/OIP.todW8WI_0AR2hRL3FDU23QHaHa?w=190&h=190&c=7&r=0&o=7&cb=ucfimg2&dpr=1.3&pid=1.7&rm=3&ucfimg=1"
            alt="Upload"  style={{width: 100,height: 90,cursor: "pointer",display: "block",margin: "auto",}}/>
        </label>

        {/* Show image names */}
        {formData.images.length > 0 && formData.images.map((img, index) => (
            <Typography key={index}>{img.name}</Typography>
          ))
        }

        <Button variant="contained" onClick={handleSubmit} sx={{ bgcolor: "#2196f3", "&:hover": { bgcolor: "#1976d2" }, 
        width: '50%', mx: 'auto',fontSize:'1.2rem',borderRadius:'15px' }}>
          Add</Button>
      </Paper>
    </Box>
  );
}

export default Form;
