import React, { useState } from 'react';
import { Container, Grid, Box, Paper, Typography, TextField, Button } from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2'

function Register() {

const navigate = useNavigate()
const [email, setEmail] = useState('')
const [username, setUsername] = useState('')
const [password, setPassword] = useState('')

const handleRegister = () => {
  const userDetails = { email, username, password }

  if (!username || !email || !password) {
    alert("Please fill the form");
    return;
  }
  if (!email.endsWith("@gmail.com")) {
    alert("Email must end with @gmail.com")
    return;
  }

  if (password.length < 8) {
    alert("Password must be at least 8 characters")
    return;
  }

    if (localStorage.getItem(email)) {
      Swal.fire({
  title: "Email already exists",
  icon: "error",
  draggable: false
});
    } else {
      localStorage.setItem(userDetails.email, JSON.stringify(userDetails))
     Swal.fire({
               title: "Registered Successfully!",  
               icon: "success",
               draggable: true
             });
      navigate('/login')
    }
  } 
  return (
    <Container maxWidth={false} disableGutters sx={{   minHeight: '100vh',   backgroundImage:
          'url(https://www.savoredjourneys.com/wp-content/uploads/2014/09/bora-bora-beach.jpg)',backgroundSize: 'cover',
          backgroundPosition: 'center',  backgroundRepeat: 'no-repeat',  display: 'flex',  justifyContent: 'center',
    alignItems: 'center',p: 2,}} >
      {/* Main Glass Box */}
      <Paper elevation={6} sx={{ width: { xs: '90%', md: '70%' },borderRadius: '20px', display: 'flex',flexDirection: { xs: 'column',
       md: 'row' }, overflow: 'hidden',backgroundColor: 'rgba(255, 255, 255, 0.15)',backdropFilter: 'blur(15px)',
       border: '1px solid rgba(255, 255, 255, 0.25)', boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.37)'}}>

        {/* Left page (text section) */}
        <Box sx={{   flex: 1, p: { xs: 4, md: 6 }, display: 'flex', flexDirection: 'column', justifyContent: 'center',
         textAlign: 'left',color: 'black', }}>
          <Typography variant="h3" sx={{   fontWeight: 700,   mb: 1,   textShadow: '0 0 12px rgba(255,255,255,0.6)',
              textAlign:'center' }} >
            Dream Destination
            </Typography>
          <Typography variant="h6"sx={{  mb: 3,  fontStyle: 'italic',  textShadow: '0 0 8px rgba(255,255,255,0.4)', 
           textAlign:'center'}} >
            Travel with the best ✈️
          </Typography>
          <Typography sx={{   fontSize: '1rem',   color: 'black',   maxWidth: '80%',   lineHeight: 1.6,
              fontStyle:'italic',textAlign:'justify',marginLeft:'50px',marginTop:'30px'  }}>
            Discover breathtaking destinations, create memories, and embark on adventures
            like never before. 
          </Typography>
        </Box>

        {/* Right page (form section) */}
        <Box sx={{flex: 1, p: { xs: 4, md: 6 },backgroundColor: 'rgba(255, 255, 255, 0.2)',
         borderLeft: { md: '1px solid rgba(255,255,255,0.25)' },display: 'flex',flexDirection: 'column',
            justifyContent: 'center',textAlign: 'center',
          }}
        >
          <Typography variant="h4" sx={{ mb: 3,fontWeight: 600,textShadow: '0 0 6px rgba(0,0,0,0.3)',}}>
            Sign Up
          </Typography>

          <TextField fullWidth variant="outlined"  onChange={(e)=>setUsername(e.target.value)}label="Username" 
          sx={{ mb: 4,backgroundColor: 'rgba(255,255,255,0.2)',  borderRadius: 1}}/>

          <TextField  fullWidth   variant="outlined"  label="Email"  onChange={(e)=>setEmail(e.target.value)}
            sx={{ mb: 4,backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 1 }}/>

          <TextField fullWidth  type="password"  variant="outlined" onChange={(e)=>setPassword(e.target.value)}
            label="Password"  sx={{ mb: 3, backgroundColor: 
          'rgba(255,255,255,0.2)',borderRadius: 1,}} />

          <Button variant="contained" size="large" onClick={handleRegister} sx={{mx:'auto',width:'450px',backgroundColor: '#00C896',   color: '#fff',fontSize:'1rem',fontWeight: 600,   px: 5,
             borderRadius: '25px', '&:hover': { backgroundColor: '#00b085' }}} >
            Register
          </Button>

          <Typography
            sx={{mt: 2,color: 'rgba(255,255,255,0.8)',fontSize: '0.9rem',color:'black' }}>
            <Link to={'/login'} style={{textDecoration:'none',color:'black'}} >Already have an account? <span style={{ textDecoration: 'underline', cursor: 'pointer',textDecoration:'none' }}>Login</span></Link>
          </Typography>
        </Box>
      </Paper>
    </Container>
  );
}

export default Register;
