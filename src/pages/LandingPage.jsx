import { Box, Card, CardContent, CardMedia,CardActionArea,Typography,Grid,IconButton} from '@mui/material';
import React,{ useRef } from 'react'
import Carousel from 'react-bootstrap/Carousel';
import { FaUsers, FaMapMarkedAlt, FaPlaneDeparture } from 'react-icons/fa';
import ArrowBackIosNew from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIos from "@mui/icons-material/ArrowForwardIos";
import { Link } from 'react-router-dom';
function LandingPage() {
  const trackRef = useRef(null);
   const handleScroll = (dir = "right") => {
    const el = trackRef.current;
    if (!el) return;

    // amount to scroll: either 80% of visible width or one card width (whichever you prefer)
    const visible = el.clientWidth || 0;
    const amount = Math.round(visible * 0.8);

    // Prefer scrollBy with smooth behavior; fallback to setting scrollLeft
    if (typeof el.scrollBy === "function") {
      el.scrollBy({ left: dir === "left" ? -amount : amount, behavior: "smooth" });
    } else {
      // fallback
      el.scrollLeft = dir === "left" ? el.scrollLeft - amount : el.scrollLeft + amount;
    }
  };
  return (
    <div>
         <Carousel indicators={false}
  controls={true} style={{marginTop:'60px'}}>
      <Carousel.Item interval={800} sx={{height:'80vh'}}>
        <img src="https://ibucket.app/assets/imgs/index-goals.png" alt="" style={{paddingTop:'50px', background: 'linear-gradient(160deg, #ADE8F4, #CAF0F8, #E3FAFF)',}} width="100%" height="866px"/>
        
      </Carousel.Item>
      <Carousel.Item interval={800}>
        <img src="https://ibucket.app/assets/imgs/index-trips.png" alt="" style={{ paddingTop:'50px',background: 'linear-gradient(135deg, #FFFDF3, #FFFBEA, #FFF8DC)'}} width="100%" height="866px" />
        
      </Carousel.Item>
      <Carousel.Item interval={800}>
        <img src="https://ibucket.app/assets/imgs/index-journal.png" style={{backgroundSize:'contain',paddingTop:'60px',background:'linear-gradient(120deg, #F6FFF7, #E8FCEB, #D5F5D0)'}} alt="" width="100%" height="866px"/>
        
      </Carousel.Item>
    </Carousel>


<Box
  sx={{py: 12,px: 4,
   backgroundImage: "url('https://img.freepik.com/premium-photo/flat-design-travel-template_641503-356703.jpg')",backgroundSize: "cover",
    backgroundPosition: "center", backgroundRepeat: "no-repeat",color: "black",}}
>
 
  <Typography variant="h3"align="center" gutterBottom sx={{fontWeight: "bold", mb: 2,background: "linear-gradient(90deg, #0077b6, #00b4d8)",
      WebkitBackgroundClip: "text", }}>
    Why Choose WanderLust 🌎✈️
  </Typography>

  <Typography align="center" sx={{color: "gray",mb: 8,fontSize: "20px", fontStyle: "italic",}} >“Plan Ahead. Explore More. Remember Forever.”
  </Typography>

 
  <Box sx={{ display: "flex",  flexWrap: "wrap", justifyContent: "center", gap: 6,}}>
    {[
      {
        title: "Achieve your goals",
        img: "https://img.freepik.com/premium-vector/world-map-with-colorful-pin-icon-set-pin-icon_292608-5155.jpg?w=2000",
        desc: "Set goals, track your progress, and bring your dreams to life with stories and photos. Stay on track with tasks, shared lists, and personal journaling.",
      },
      {
        title: "Plan your trips",
        img: "https://www.pngmart.com/files/17/Travel-Icon-PNG-Image.png",
        desc: "Plan detailed trips with ease as you organize your days, manage bookings, and track costs. Create day-by-day itineraries together for stress-free travel.",
      },
      {
        title: "Track visited places",
        img: "https://cdn-icons-png.flaticon.com/512/854/854878.png",
        desc: "Mark countries, regions, cities, and places you’ve been or want to visit. Discover new spots, track your travels, and share your progress with the world.",
      },
      {
        title: "Write your journal",
        img: "https://tse1.mm.bing.net/th/id/OIP.UaMRHYeK-etnaR_dTHw9GgHaHa?cb=ucfimg2ucfimg=1&w=626&h=626&rs=1&pid=ImgDetMain&o=7&rm=3",
        desc: "Track your journey with detailed entries and memories. Create your personal travel journal based on your goals and inspire others with your stories.",
      },
    ].map((feature, index) => (
      <Card key={index}  sx={{  width: 320, textAlign: "center",borderRadius: 4, p: 3,transition: "all 0.3s ease",background: "white",
          boxShadow: "0 4px 20px rgba(0,0,0,0.1)", "&:hover": {transform: "translateY(-10px)",boxShadow: "0 8px 25px rgba(0,0,0,0.2)", },
        }}>
      <CardMedia component="img" height="120" image={feature.img} alt={feature.title} sx={{ objectFit: "contain",p: 2,transition: "transform 0.3s",
            "&:hover": { transform: "scale(1.1)" },}}/>
        <CardContent>
          <Typography variant="h6"  gutterBottom sx={{color: "#023e8a", fontWeight: 600, fontSize: "1.5rem", }} >
            {feature.title}
          </Typography>
          <Typography variant="body1" sx={{ color: "gray", fontSize: "0.95rem" }}>
            {feature.desc}
          </Typography>
        </CardContent>
      </Card>
    ))}
  </Box>
</Box>


 <Box sx={{py: 10, textAlign: "center", position: "relative",height:'90vh' }}>
    <Typography variant="h2" sx={{ mb: 14, fontWeight: 700,textAlign:'center',paddingLeft:'70px',color: "black",marginTop:'50px',fontWeight: "bold",
          textShadow: "0px 2px 6px rgba(0,0,0,0.7)" }}>Wishlist Inspirations</Typography>

      <IconButton onClick={() => handleScroll("left")} aria-label="scroll left" sx={{ position: "absolute", left: 12,
          bgcolor: "background.paper",top: "50%",transform: "translateY(-50%)", zIndex: 5, top:'60%',boxShadow: 2, 
          "&:hover": { bgcolor: "grey.100" }, }}>
        <ArrowBackIosNew />
      </IconButton>

      <Box ref={trackRef} sx={{display: "flex",gap: 3, px: 8, py: 1, overflowX:"hidden",scrollBehavior: "smooth",scrollSnapType: "x mandatory",
          width: "100%", boxSizing: "border-box", "&::-webkit-scrollbar": { height: 10 }, "&::-webkit-scrollbar-thumb": {  borderRadius: 2 },}} >
      
        <Link to='https://www.exodustravels.com/insights/5-unique-travel-experiences-for-your-2022-wish-list'>
        <Card sx={{flex:"0 0 23%",minWidth:430,scrollSnapAlign:"center",position:"relative",height: "350px",borderRadius: 2,overflow:"hidden",}}>
  <CardActionArea sx={{ height: "100%" }}>
    
    <Box sx={{ position: "relative", height: "100%" }}>
      <CardMedia component="img"
        image="https://sevenroses.net/wp-content/uploads/2019/09/top-5-reasons-to-visit-Turkey-ftd-1024x683.jpg" alt="dest2"
        sx={{width: "100%", height: "100%", objectFit: "cover",filter: "brightness(80%)", }}/>

      <Typography variant="h5"  sx={{  position: "absolute", bottom: "30%",  left: "50%", transform: "translateX(-50%)", color: "white",
          fontWeight: "bold",textShadow: "0px 2px 6px rgba(0,0,0,0.7)", }} >
        5 Unique Travel Experiences for your 2024–2025 Wishlist
      </Typography>
    </Box>
  </CardActionArea>
</Card>
</Link>

       
        <Link to='https://www.exodustravels.com/insights/get-off-the-grid-in-these-6-wild-destinations'>
<Card sx={{  flex: "0 0 23%",minWidth: 430,scrollSnapAlign: "center",position: "relative",height: "350px", borderRadius: 2,overflow: "hidden",}}>
  <CardActionArea sx={{ height: "100%" }}>
    <Box sx={{ position: "relative", height: "100%" }}>
      <CardMedia component="img"
        image="https://res.cloudinary.com/enchanting/q_70,f_auto,w_1000,h_600,c_fit/exodus-web/2021/12/4._snow_leopard_.jpg" alt="dest2"
        sx={{ width: "100%", height: "100%", objectFit: "cover", filter: "brightness(80%)", }}/>
      <Typography variant="h5" sx={{ position: "absolute",  bottom: "35%", left: "50%", transform: "translateX(-50%)",  color: "white",
       fontWeight: "bold", textShadow: "0px 2px 6px rgba(0,0,0,0.7)",  }} >
        Get off-the-grid in these 6 Wild Destinations
      </Typography>
    </Box>
  </CardActionArea>
</Card>
</Link>


<Link to='https://www.exodustravels.com/insights/5-truly-wild-locations-visit-europe'>
<Card sx={{flex: "0 0 23%", minWidth: 430,scrollSnapAlign: "center", position: "relative",height:"350px",borderRadius: 2,overflow: "hidden",}}>
  <CardActionArea sx={{ height: "100%" }}>
    <Box sx={{ position: "relative", height: "100%" }}>
      <CardMedia component="img"
        image="https://th.bing.com/th/id/OIP.PipnqYVDP1Y85__iyOdgxAHaE8?w=219&h=180&c=7&r=0&o=7&cb=ucfimg2&dpr=1.3&pid=1.7&rm=3&ucfimg=1"
        alt="dest2" sx={{width: "100%", height: "100%",  objectFit: "cover", filter: "brightness(80%)", }} />
      <Typography variant="h5" sx={{  position: "absolute", bottom: "35%",  left: "50%", transform: "translateX(-50%)", color: "white",
          fontWeight: "bold",textShadow: "0px 2px 6px rgba(0,0,0,0.7)",  }}>
        5 Truly Wild Locations to Visit in Europe
      </Typography>
    </Box>
  </CardActionArea>
</Card>
</Link>

<Link to='https://www.exodustravels.com/insights/our-top-8-adventure-holidays-to-get-away-it-all'>
<Card sx={{flex: "0 0 23%", minWidth: 430, scrollSnapAlign: "center",position: "relative",height: "350px",borderRadius: 2,overflow: "hidden", }}>
  <CardActionArea sx={{ height: "100%" }}>
    <Box sx={{ position: "relative", height: "100%" }}>
      <CardMedia component="img"
       image="https://th.bing.com/th/id/OIP.CVZRzzy-lPcgcYXukYU1xwHaDP?w=313&h=153&c=7&r=0&o=7&cb=ucfimg2&dpr=1.3&pid=1.7&rm=3&ucfimg=1"
        alt="dest2"sx={{ width: "100%", height: "100%",objectFit: "cover", filter: "brightness(80%)", }} />
      <Typography  variant="h5"  sx={{  position: "absolute",   bottom: "30%", left: "50%", transform: "translateX(-50%)", color: "white",
          fontWeight: "bold", textShadow: "0px 2px 6px rgba(0,0,0,0.7)",}}>
        Our Top 8 Adventure Holidays to get away from it all
      </Typography>
    </Box>
  </CardActionArea>
</Card>
</Link>


<Link to='https://www.exodustravels.com/insights/5-best-peaks-and-summits-hike-2022'>
<Card sx={{flex: "0 0 23%", minWidth: 430, scrollSnapAlign: "center",position: "relative",height: "350px",borderRadius: 2,overflow: "hidden", }}>
  <CardActionArea sx={{ height: "100%" }}>
    <Box sx={{ position: "relative", height: "100%" }}>
      <CardMedia  component="img"
        image="https://i.natgeofe.com/n/21db17f6-81d6-4127-85d4-6785a57b3616/climb-mount-denali-alaska_16x9.jpg?w=1200" alt="dest2"
        sx={{
width: "100%",height: "100%",objectFit: "cover", filter: "brightness(80%)",}}/>
      <Typography variant="h5"sx={{   position: "absolute",bottom: "35%",left: "50%",transform: "translateX(-50%)",color: "white",fontWeight: "bold",          
      textShadow: "0px 2px 6px rgba(0,0,0,0.7)",}}>
        The 7 Best Peaks/Summits to Hike in 2024-2025
      </Typography>
    </Box>
  </CardActionArea>
</Card>
</Link>


<Link to='https://www.exodustravels.com/insights/6-cultural-tours-in-europe-to-look-forward-to-this-summer'>
<Card sx={{ flex: "0 0 23%",minWidth: 430, scrollSnapAlign: "center", position: "relative", height: "350px",borderRadius: 2,overflow:"hidden", }}>
  <CardActionArea sx={{ height: "100%" }}>
    <Box sx={{ position: "relative", height: "100%" }}>
      <CardMedia component="img"
        image="https://tse3.mm.bing.net/th/id/OIP.axL-VlLxkqlYafFfvPl8egAAAA?cb=ucfimg2ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3" alt="dest2"
        sx={{width: "100%",height: "100%", objectFit: "cover",  filter: "brightness(80%)",  }}/>
      <Typography variant="h5" sx={{ position: "absolute",bottom: "30%", left: "50%",  transform: "translateX(-50%)",color: "white",
          fontWeight: "bold",textShadow: "0px 2px 6px rgba(0,0,0,0.7)",}}>
        6 Cultural Tours to Look Forward to this Summer
      </Typography>
    </Box>
  </CardActionArea>
</Card>
</Link>


<Link to='https://www.exodustravels.com/insights/top-ten-trips-for-food-history-and-wildlife' >
<Card sx={{flex: "0 0 23%",minWidth: 430,scrollSnapAlign: "center",position: "relative", height: "350px", borderRadius: 2,overflow: "hidden",}}>
  <CardActionArea sx={{ height: "100%" }}>
    <Box sx={{ position: "relative", height: "100%" }}>
      <CardMedia component="img" image="https://wallpaperaccess.com/full/303522.jpg"  alt="dest2"
        sx={{  width: "100%", height: "100%",  objectFit: "cover", filter: "brightness(80%)",}} />
      <Typography  variant="h5" sx={{position: "absolute",bottom: "20%",left: "50%", transform:"translateX(-50%)",color:"white",fontWeight: "bold",
          textAlign: "center", textShadow: "0px 2px 6px rgba(0,0,0,0.7)",}} >
        Our Top 10 Spots for Foodie Experiences, Wildlife Spotting and History Buffs
      </Typography>
    </Box>
  </CardActionArea>
</Card>
</Link>

      </Box>

      <IconButton onClick={()=>handleScroll("right")} aria-label="scroll right" sx={{position:"absolute",right:12,top:"50%",
                transform:"translateY(-50%)", zIndex: 5,top:'60%',bgcolor: "background.paper",boxShadow: 2,"&:hover": { bgcolor: "grey.100" }, }}>
        <ArrowForwardIos />
      </IconButton>
    </Box>


      <Box sx={{ py: 10, background: 'linear-gradient(120deg, #90e0ef, #48cae4)',  color: 'white', textAlign: 'center',height:'50vh' }}  >
        <Typography variant="h2" sx={{ mb: 8, fontWeight: 'bold' }}>
          WanderLust in Numbers 🌎
        </Typography>
        <Grid container spacing={15} justifyContent="center"  sx={{marginTop:'90px'}}>
          <Grid item xs={12} md={4}>
            <FaUsers size={40} />
            <Typography variant="h4" sx={{ mt: 1 }}>
              10K+ Users
            </Typography>
          </Grid>
          <Grid item xs={12} md={4}>
            <FaMapMarkedAlt size={40} />
            <Typography variant="h4" sx={{ mt: 1 }}>
              1K+ Places Tracked
            </Typography>
          </Grid>
          <Grid item xs={12} md={4}>
            <FaPlaneDeparture size={40} />
            <Typography variant="h4" sx={{ mt: 1 }}>
              500+ Trips Planned
            </Typography>
          </Grid>
        </Grid>
      </Box>


<Box sx={{py: 10,textAlign: "center", background: "linear-gradient(135deg, #E0F7FA, #F1F8E9)",}}>
  <Typography variant="h3" sx={{ fontWeight: "bold", mb: 6, color: "#004D40" }}>
    Build Your Travel Wishlist
  </Typography>

  <Typography variant="h6" sx={{ color: "#555", mb: 6,fontStyle:'italic' }}>
   Keep track of where you want to go with a travel wishlist. Your collection of places to visit in the future. See your list as cards.
  </Typography>

  <div
    ref={(el) => {
      if (!el) return;
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              el.classList.add("in-view");
            } else {
              el.classList.remove("in-view");
            }
          });
        },
        { threshold: 0.3 }
      );
      observer.observe(el);
    }}
    className="video-frame"
  >
    <video src="https://humbo.com/videos/bucketListLight.mp4" autoPlay  loop  muted playsInline
      style={{  width: "100%",height: "auto", display: "block",borderRadius: "20px", }} />
  </div>

  <style>{`
  .video-frame {
    max-width: 850px;
    margin: 0 auto;
    transform: perspective(1000px) rotateX(45deg) translateY(90px);
    transition: transform 4s cubic-bezier(0.19, 1, 0.22, 1), opacity 2.5s ease;
    box-shadow: 0 25px 50px rgba(0, 0, 0, 0.25);
    border-radius: 20px;
    overflow: hidden;
    opacity: 0.8;
  }

  .video-frame.in-view {
    transform: perspective(1000px) rotateX(0deg) translateY(0);
    opacity: 1;
  }
`}</style>
</Box>


    </div>
  )
}

export default LandingPage