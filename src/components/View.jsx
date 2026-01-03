import React from 'react';
import { Box, Modal, Typography, Button, IconButton } from '@mui/material';
import { FaFileDownload } from "react-icons/fa";
import { AiOutlineClose } from "react-icons/ai";
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

function View({ destination, open, onClose }) {
  if (!destination) return null;

  const handlePdfDownload = async () => {
    const element = document.getElementById("pdf-content");
    if (!element) return;

    element.style.display = "block";  

    const canvas = await html2canvas(element, { scale: 2 });
    const imgData = canvas.toDataURL("image/png");

    element.style.display = "none";

    const pdf = new jsPDF("p", "mm", "a4");
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
    pdf.save("Wishlist.pdf");
  };

  return (
    <>
      {/* HIDDEN CONTENT FOR PDF ONLY */}
      {open && (
        <div id="pdf-content"
          style={{padding: 20,  width: "700px",  display: "none", }} >

          <h2 style={{  fontFamily: "cursive",textAlign: "center", fontSize: "50px", marginTop: "50px", marginBottom: "50px" }}>
            {destination.destinationName}
          </h2>

          <Typography variant="h5" sx={{ fontFamily: "cursive", mb: 3, pl: 10 }}> <strong>Country :</strong> {destination.country}</Typography>

          <Typography variant="h5" sx={{  fontFamily: "cursive",mb: 3, pl: 10 }}><strong>Category :</strong> {destination.category}</Typography>

          <Typography variant="h5" sx={{ fontFamily: "cursive", mb: 3, pl: 10 }}> <strong>Date :</strong> {destination.date} </Typography>

          <Typography variant="h5" sx={{  fontFamily: "cursive",mb: 3, pl: 10 }}><strong>Notes :</strong> {destination.notes} </Typography>

          <Typography variant="h5" sx={{  fontFamily: "cursive",pl: 10 }}> <strong>Status :</strong> {destination.status}</Typography>

          {destination.images && destination.images.length > 0 && (
            <div style={{display: "flex",  flexWrap: "wrap", gap: 20,  marginTop: 50,paddingLeft: 80 }} >
              {destination.images.map((img, i) => (
              <img key={i} src={img.data} alt={img.name} style={{width:120,height: 120,objectFit:"cover",borderRadius:4,border:"1px solid #ccc"
                  }} />
              ))}
            </div>
          )}
        </div>
      )}

      {/* --------------------- MODAL CONTENT (UNTOUCHED) ---------------------- */}
      <Modal open={open} onClose={onClose}>
        <Box sx={{   position: "absolute",  top: "50%", left: "50%", transform: "translate(-50%, -50%)",  width: 700,
            backgroundImage:  `url(https://i.pinimg.com/originals/75/72/d7/7572d7a7f463c9e17b1e31c10a6eeaf2.jpg)`, backgroundSize: "cover",
            backgroundPosition: "center", backgroundRepeat: "no-repeat",  borderRadius: 2,boxShadow: 24,p: 4,  maxHeight: "100vh",
            overflowY: "auto", display: "flex", flexDirection: "column",  gap: 2 }} >
          <IconButton onClick={onClose}  sx={{position: "absolute", top: 16, right: 16,  backgroundColor: "rgba(255,255,255,0.7)",
              "&:hover": { backgroundColor: "rgba(85, 81, 81, 0.9)" } }}  >
            <AiOutlineClose size={24} />
          </IconButton>

          <Typography  variant="h3" sx={{ fontFamily:"cursive",textAlign:"center",mb: 8,color:"black",textShadow: "2px 2px 5px rgba(0,0,0,0.7)"}} >
            {destination.destinationName}
          </Typography>

          <Typography variant="h5" sx={{  fontFamily: "cursive",mb: 3, pl: 16 }}> <strong>Country:</strong> {destination.country}</Typography>
          <Typography variant="h5" sx={{ fontFamily: "cursive", mb: 3, pl: 16 }}> <strong>Category:</strong> {destination.category} </Typography>
          <Typography variant="h5" sx={{ fontFamily: "cursive", mb: 3, pl: 16 }}> <strong>Date:</strong> {destination.date}</Typography>
          <Typography variant="h5" sx={{ fontFamily: "cursive", mb: 3, pl: 16 }}> <strong>Notes:</strong> {destination.notes} </Typography>
          <Typography variant="h5" sx={{ fontFamily: "cursive", pl: 16 }}> <strong>Status:</strong> {destination.status}  </Typography>

          {destination.images && destination.images.length > 0 && (
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mt: 2, pl: 16 }}>
            {destination.images.map((img, idx) => (
            <img key={idx} src={img.data} alt={img.name} style={{width: 120,height: 120,objectFit:"cover",borderRadius:4,border:"1px solid #ccc"
                  }}  />
              ))}
            </Box>
          )}

          <Button onClick={handlePdfDownload}  variant="contained"  sx={{mx: "auto", p: 2,mt: 6,backgroundColor: "black",borderRadius: "20px",
              fontSize: "1rem"  }} >
            <FaFileDownload size={24} />
            &nbsp;&nbsp;&nbsp;Download
          </Button>
        </Box>
      </Modal>
    </>
  );
}

export default View;
