import React, { useState } from 'react'
import { Container, Grid, Box, Paper, Typography, TextField, Button } from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2'

function Login() {
    const navigate=useNavigate()

    const [mail,setEmail]=useState('')
    const [pass,setPass]=useState('')
    
    const handleLogin=()=>{
        if(mail=="" || pass==""){
            alert("Please Fill the form ")
        }
        else{
            const userdetails=JSON.parse(localStorage.getItem(mail))
            if(userdetails){
               localStorage.setItem("loggedInUser", mail);
                Swal.fire({
                         title: "Login Successful!",
                         icon: "success",
                         draggable: true
                       });
                navigate('/home')
                
            }
            else{
               Swal.fire({
                         title: "Login Failed!",
                         icon: "error",
                         draggable: false
                       });
            }
        }
    }

  return (
    <Container maxWidth={false} disableGutters sx={{   minHeight: '100vh',   backgroundImage:
          'url(https://wallpaperaccess.com/full/902518.jpg)',backgroundSize: 'cover',
          backgroundPosition: 'center',  backgroundRepeat: 'no-repeat',  display: 'flex',  justifyContent: 'center',
    alignItems: 'center',p: 2,}} >
      {/* Main Glass Box */}
      <Paper elevation={6} sx={{ width: { xs: '90%', md: '70%' },borderRadius: '20px', display: 'flex',flexDirection: { xs: 'column',
       md: 'row' }, overflow: 'hidden',backgroundColor: 'rgba(255, 255, 255, 0.15)',backdropFilter: 'blur(15px)',
       border: '1px solid rgba(255, 255, 255, 0.25)', boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.37)'}}>

        {/* Left page (text section) */}
        <Box sx={{   flex: 1, p: { xs: 4, md: 6 }, display: 'flex', flexDirection: 'column', justifyContent: 'center',
         textAlign: 'left',color: 'white', }}>
          <Typography variant="h3" sx={{   fontWeight: 700,   mb: 1,   textShadow: '0 0 12px rgba(255,255,255,0.6)',
              textAlign:'center',marginBottom:'30px' }} >
           Welcome Back to WanderLog 🌍
            </Typography>
          <Typography variant="h6"sx={{  mb: 3,  fontStyle: 'italic',  textShadow: '0 0 8px rgba(255,255,255,0.4)', 
           textAlign:'center'}} >
            Your next adventure awaits!
          </Typography>
          <Typography sx={{   fontSize: '1rem',   color: 'rgba(255,255,255,0.85)',   maxWidth: '80%',   lineHeight: 1.6,
              fontStyle:'italic',textAlign:'justify',marginLeft:'50px',marginTop:'10px'  }}>
           Reconnect with your travel wishlist, explore new destinations, and continue your journey across the world.
          Every dream trip begins with a single click — sign in and let your wanderlust lead the way. ✈️
          </Typography>
        </Box>

        {/* Right page (form section) */}
        <Box sx={{flex: 1, p: { xs: 4, md: 6 },backgroundColor: 'rgba(255, 255, 255, 0.2)',
         borderLeft: { md: '1px solid rgba(255,255,255,0.25)' },display: 'flex',flexDirection: 'column',
            justifyContent: 'center',textAlign: 'center',
          }}
        >
          <Typography variant="h3" sx={{ mb: 5,fontWeight: 600,color: 'white',textShadow: '0 0 6px rgba(0,0,0,0.3)',}}>
           Login
          </Typography>

          <TextField fullWidth variant="outlined" onChange={(e)=>{setEmail(e.target.value)}} label="Email" sx={{ mb: 4,backgroundColor: 'rgba(255,255,255,0.2)',
              borderRadius: 1,input: { color: 'white' },label: { color: 'white' },}}/>

          <TextField fullWidth  type="password" onChange={(e)=>{setPass(e.target.value)}} variant="outlined"  label="Password"  sx={{ mb: 2,backgroundColor: 'rgba(255,255,255,0.2)',
              borderRadius: 1,input: { color: 'white' },label: { color: 'white' },}} />

          <Button variant="contained" size="large" onClick={handleLogin} sx={{backgroundColor: '#0077B6',   color: '#fff',fontSize:'1rem',fontWeight: 600,mx:'auto',px: 5,width:'450px',
             borderRadius: '25px', '&:hover': { backgroundColor: '#0096C7' },mt:4}} >
         Login
          </Button>

          <Typography
            sx={{mt: 5,color: 'rgba(255,255,255,0.8)',fontSize: '1rem',color:'black' }}>
          <Link to={'/register'} style={{textDecoration:'none', color:'white'}} > Don't have an account? <span style={{ cursor: 'pointer' }}>Register</span></Link> 
          </Typography>
        </Box>
      </Paper>
    </Container>
  )
}

export default Login