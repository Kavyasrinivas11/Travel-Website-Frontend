import { Box, Button, Modal, Typography, TextField, Radio, RadioGroup, FormControlLabel, FormControl, FormLabel, IconButton } from '@mui/material'
import React, { useEffect, useState } from 'react'
import Swal from 'sweetalert2'
import { getDestinationByIdAPI, updateDestinationAPI } from '../services/allAPIs';
import { AiOutlineClose } from 'react-icons/ai';
import { RxUpdate } from "react-icons/rx";

function Edit({ destination, open, onClose, onUpdated }) {

  const [newDest, setNewDest] = useState({
    id: '',
    destinationName: "",
    country: "",
    category: "",
    date: "",
    notes: "",
    status: "",
    images: [],
    userEmail: ""
  });

  const getDestinationDetailById = async (id) => {
    const response = await getDestinationByIdAPI(id)
    setNewDest(response.data)
    console.log("FULL DESTINATION:", response.data);
  }

  useEffect(() => {
    if (destination?.id) {
      getDestinationDetailById(destination.id)
    }
  }, [destination])

  const handleImageUpload = async (e) => {
    const files = Array.from(e.target.files);

    const newImages = await Promise.all(
      files.map(async (file) => ({
        name: file.name,
        data: await convertToBase64(file)
      }))
    );

    setNewDest((prev) => ({
      ...prev,
      images: [...prev.images, ...newImages]
    }));
  };

  const convertToBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
    });
  };

  const handleUpdateDestination = async () => {
    try {
      console.log("UPDATE BUTTON CLICKED");
      const response = await updateDestinationAPI(newDest.id, newDest)
      if (response.status === 200 || response.status === 201) {
        Swal.fire({
          title: "Update Successful!",
          text: "Destination Updated Successfully",
          icon: "success",
          draggable: true
        });
        onUpdated();
        onClose();
      }
    } catch (err) {
      console.log("Error updating destination:", err);
    }
  };

  return (
    <div>
      <Modal open={open} onClose={onClose}>
        <Box sx={{position: "absolute",top: "50%",left: "50%",background: "linear-gradient(135deg, #8cbde6ff, #e3f2fd)",
         transform: "translate(-50%, -50%)",width: 700, borderRadius: "20px",boxShadow: "0px 8px 25px rgba(0,0,0,0.25)", p: 4,maxHeight: "90vh",
         overflowY: "auto",display: "flex",flexDirection: "column",gap: 3,border: "1px solid #eee",}}>

          
          <IconButton onClick={onClose}  sx={{position: "absolute", top: 16, right: 16,backgroundColor: "rgba(255,255,255,0.7)",
          "&:hover": { backgroundColor: "rgba(85, 81, 81, 0.9)" } }}>
            <AiOutlineClose size={24} />
          </IconButton>

          <Typography variant="h3" sx={{textAlign: "center",fontWeight: "bold",mt:5,mb: 4, color: "white",textShadow: "0px 2px 6px rgba(0,0,0,0.7)",
              letterSpacing: "1px",fontFamily:'serif' }}>
            Edit Destination Details
          </Typography>

        
          <TextField label="Destination Name" value={newDest.destinationName}
          onChange={(e) => setNewDest({ ...newDest, destinationName: e.target.value })}variant="outlined" fullWidth
            sx={{ "& .MuiOutlinedInput-root": { borderRadius: "12px" } }}/>

          <TextField label="Country" value={newDest.country} onChange={(e) => setNewDest({ ...newDest, country: e.target.value })}
            variant="outlined" fullWidth sx={{ "& .MuiOutlinedInput-root": { borderRadius: "12px" } }}/>

          <TextField type="date" value={newDest.date}  onChange={(e) => setNewDest({ ...newDest, date: e.target.value })}
            variant="outlined" fullWidth sx={{ "& .MuiOutlinedInput-root": { borderRadius: "12px" } }} />

          <TextField label="Notes" value={newDest.notes} onChange={(e) => setNewDest({ ...newDest, notes: e.target.value })}
            variant="outlined" fullWidth multiline rows={3} sx={{ "& .MuiOutlinedInput-root": { borderRadius: "12px" } }}/>

          
          <FormControl  sx={{ p: 2, border: "1px solid #aea6a6ff",borderRadius: "12px", }}>
            <FormLabel sx={{ fontSize: "18px", mb: 1 }}>Status</FormLabel>

            <RadioGroup row value={(newDest.status).toLowerCase()}onChange={(e) => setNewDest({ ...newDest, status: e.target.value })}>
              <FormControlLabel value="wishlist" control={<Radio />} label="Wishlist" />
              <FormControlLabel value="visited" control={<Radio />} label="Visited" />
            </RadioGroup>
          </FormControl>

          
          {newDest.images && newDest.images.length > 0 && (
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2, p: 2, borderRadius: "12px", }} >
              {newDest.images.map((img, idx) => (
                <Box key={idx} sx={{  position: "relative",  width: 120,height: 120, borderRadius: "12px",overflow: "hidden",
                     boxShadow: "0px 4px 10px rgba(0,0,0,0.15)"}}>
                  <Box onClick={() => { const updated = newDest.images.filter((_, i) => i !== idx);
                      setNewDest({ ...newDest, images: updated }); }}
                    sx={{ position: "absolute", top: 4,right: 4, cursor: "pointer", background: "rgba(0,0,0,0.6)",color: "white",
                      width: 20, height: 20,borderRadius: "50%", display: "flex",justifyContent: "center",alignItems: "center",
                      fontSize: 14, zIndex: 10, }} >
                    ✕
                  </Box>

            <img src={img.data} alt={img.name}style={{width: "100%",height: "100%",objectFit: "cover", borderRadius: 4, border: "1px solid #ccc",}} />
                </Box>
              ))}
            </Box>
          )}

          
         <label htmlFor="upload-image">
  <input
    id="upload-image"
    type="file"
    accept="image/*"
    multiple       // ✅ Correct attribute
    hidden
    onChange={handleImageUpload}
  />

  <img
    src="https://th.bing.com/th/id/OIP.todW8WI_0AR2hRL3FDU23QHaHa?w=190&h=190&c=7&r=0&o=7&cb=ucfimg2&dpr=1.3&pid=1.7&rm=3&ucfimg=1"
    alt="Upload"
    style={{
      width: 100,
      height: 90,
      cursor: "pointer",
      display: "block",
      margin: "auto",
      opacity: 0.9,
      transition: "0.3s"
    }}
    onMouseOver={(e) => (e.currentTarget.style.opacity = 1)}
    onMouseOut={(e) => (e.currentTarget.style.opacity = 0.9)}
  />
</label>

         
          <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 2 }}>
            <Button variant="contained" onClick={handleUpdateDestination} sx={{ background: "#1976d2", px: 4, py: 1.3,  borderRadius: "12px",
                textTransform: "none", fontSize: "16px", boxShadow: "0px 4px 10px rgba(0,0,0,0.2)", "&:hover": { background: "#0d5cb8" }}}>
             <RxUpdate size={25}/>&nbsp;&nbsp; Update
            </Button>
          </Box>

        </Box>
      </Modal>
    </div>
  )
}

export default Edit
