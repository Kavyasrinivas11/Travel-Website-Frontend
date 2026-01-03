import React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Menu from '@mui/material/Menu';
import MenuIcon from '@mui/icons-material/Menu';
import Container from '@mui/material/Container';
import Button from '@mui/material/Button';
import SearchIcon from '@mui/icons-material/Search';
import InputBase from '@mui/material/InputBase';
import { styled, alpha } from '@mui/material/styles';
import { Link } from 'react-router-dom';


function Header() {
  const [anchorElNav, setAnchorElNav] = React.useState(null);

  const handleOpenNavMenu = (event) => setAnchorElNav(event.currentTarget);
  const handleCloseNavMenu = () => setAnchorElNav(null);

  return (
    <AppBar
  position="fixed"
  sx={{
    borderRadius: "20px",
    height: "80px",   // increase AppBar height
  }}
>
  <Container maxWidth="xl">
    <Toolbar
      disableGutters
      sx={{
        minHeight: "80px !important",  // override MUI default height
        height: "100%",
        display: "flex",
        alignItems: "center",           // vertical center
      }}
    >
          {/* ✅ Custom Logo */}
          <Box
            component="a"
            href="#"
            sx={{
              display: 'flex',
              alignItems: 'center',
              textDecoration: 'none',
              color: 'inherit',
              mr: 2,
            }}
          >
            <Box
              component="img"
              src="https://th.bing.com/th/id/OIP.i7wtjIIH2RC8iWOlVqjf0gHaGy?w=167&h=180&c=7&r=0&o=7&cb=ucfimg2&dpr=1.3&pid=1.7&rm=3&ucfimg=1"
              alt="Logo"
              sx={{
                height: 50,
                width: 70,
                borderRadius: '8px',
                mr: 1,
                objectFit: 'cover',
              }}
            />
            &nbsp;&nbsp;&nbsp;
            <Typography
              variant="h5"
              noWrap
              sx={{
                fontFamily: 'cursive',
                fontWeight: 700,
                fontSize: '2.3rem',
                letterSpacing: '.2rem',
                color: 'inherit',
              }}
            >
              WanderLust
            </Typography>
          </Box>

          {/* ✅ Mobile Menu */}
          <Box sx={{ flexGrow: 1, display: { xs: 'flex', md: 'none' }, justifyContent: 'flex-end' }}>
            <IconButton
              size="large"
              aria-label="menu"
              onClick={handleOpenNavMenu}
              color="inherit"
            >
              <MenuIcon sx={{ fontSize: '2rem' }} />
            </IconButton>
            <Menu
              anchorEl={anchorElNav}
              open={Boolean(anchorElNav)}
              onClose={handleCloseNavMenu}
              anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
              transformOrigin={{ vertical: 'top', horizontal: 'left' }}
              sx={{ display: { xs: 'block', md: 'none' } }}
            ></Menu>
          </Box>

          {/* ✅ Right-Aligned Section (Search + Buttons) */}
          <Box
            sx={{
              flexGrow: 1,
              display: { xs: 'none', md: 'flex' },
              justifyContent: 'flex-end',
              alignItems: 'center',
              gap: 7,
            }}
          >
            

            {/* ✅ Login & Register Buttons */}
            <Link to="/login">
            <Button
              variant="outlined"
              sx={{
                color: 'white',
                borderColor: 'white',
                textTransform: 'none',
                fontWeight: 600,fontSize:'16px',
                px: 3,
                '&:hover': {
                  backgroundColor: 'rgba(255,255,255,0.15)',
                },
              }}
            >
              Login
            </Button>
            </Link>
<Link to="/register">
            <Button
              variant="contained"
              sx={{
                backgroundColor: 'white',
                color: '#1976d2',
                textTransform: 'none',
                fontWeight: 600,fontSize:'16px',
                px: 3,
                '&:hover': {
                  backgroundColor: '#e3f2fd'
                },
              }}
            >
              Register
            </Button>
            </Link>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}

export default Header;
