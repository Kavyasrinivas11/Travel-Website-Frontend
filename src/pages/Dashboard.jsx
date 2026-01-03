import React, { useEffect, useState } from 'react';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { Box} from '@mui/material';
import { MdDelete } from "react-icons/md";
import { IoIosAddCircleOutline } from "react-icons/io";
import { Link, useNavigate } from 'react-router-dom';
import Edit from '../components/Edit';
import View from '../components/View';
import { GrView } from 'react-icons/gr'
import { deleteDestinationAPI, getDestinationAPI } from '../services/allAPIs';
import { FaEdit } from 'react-icons/fa';
import Paper from '@mui/material/Paper';
import InputBase from '@mui/material/InputBase';
import SearchIcon from '@mui/icons-material/Search';
import Swal from 'sweetalert2'
function Dashboard() {

  const [username, setUsername] = useState('');
  const navigate=useNavigate()
  useEffect(() => {
    const userEmail = localStorage.getItem("loggedInUser");
    if (userEmail) setUsername(userEmail);
  }, []);


  const handleLogout = () => {
  localStorage.removeItem("loggedInUser");  
  Swal.fire({
               title: "Logout Successful!",
               icon: "success",
               draggable: true
            });
  navigate('/login')          
};
  const [destinationsList, setDestinationsList] = useState([]);

  const getDestinationDetails = async () => {
    const response = await getDestinationAPI();
    setDestinationsList(response.data);
  };

  useEffect(() => {
    getDestinationDetails();
  }, []);

 const [selectedDestination, setSelectedDestination] = useState(null);
  const [isViewOpen, setIsViewOpen] = useState(false);
  

    const [isEditOpen, setIsEditOpen] = useState(false);


  const handleDelete=async(id)=>{
    try{
      const response=await deleteDestinationAPI(id)
      console.log(response);  
      Swal.fire({
                     title: "Destination Removed Successfully!",  
                     icon: "success",
                     draggable: true
                   });    
      getDestinationDetails()
    }
    catch(err){
      console.log(err);
    }
  }
  return (
    <div style={{backgroundImage: "url('https://static.vecteezy.com/system/resources/previews/002/217/905/non_2x/travel-destination-top-view-design-template-vector.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",paddingBottom:'50px'}}>
     <Box
  sx={{
    position: "absolute",
    top: 120,
    right: 20,
  }}
>
  <Button
    variant="contained" onClick={handleLogout}
    color="error"
    sx={{ borderRadius: "10px", px: 3, py: 1,fontSize:'1.1rem',fontWeight:'bold' }}
  >
    Logout
  </Button>
</Box>

<h1 style={{ textAlign: "center", marginTop: "70px", paddingTop: "50px" }}>
  Welcome, {username}! 🙋‍♂️
</h1>
      <Box sx={{ marginTop: "30px", marginBottom: '30px', p: 5 }}>
        <Box 
  sx={{ 
    display: "flex", 
    justifyContent: "space-between", 
    alignItems: "center", 
    mt: 2, 
    mb: 8 
  }}
>
  {/* 🔍 Search Bar */}
  <Paper
  component="form"
  elevation={3}
  sx={{
    p: "4px 10px",
    display: "flex",
    alignItems: "center",
    width: 500, 
    height: 55, 
    ml: 9,
    borderRadius: "30px",
    backgroundColor: "#ffffff",
    boxShadow: "0px 4px 12px rgba(0,0,0,0.08)",
    transition: "0.3s",
    "&:hover": {
      boxShadow: "0px 6px 16px rgba(0,0,0,0.12)",
    },
  }}
>
  <SearchIcon sx={{ color: "grey.600", ml: 1, mr: 1 }} />

  <InputBase
    sx={{ flex: 1, ml: 1, fontSize: "25px" }}
    placeholder="Search Destination..."
    onChange={(e) => {
      const searchTerm = e.target.value.toLowerCase();
      const filtered = destinationsList.filter((dest) =>
        dest.destinationName.toLowerCase().includes(searchTerm)
      );
      setDestinationsList(filtered);
      if (e.target.value === "") getDestinationDetails();
    }}
  />

</Paper>


  {/* ➕ Add Destination Button */}
  <Link to="/add">
    <Button variant="contained" sx={{ backgroundColor: "black",fontSize:'17px',mr:7 }}>
      <IoIosAddCircleOutline size={30} />
      &nbsp;&nbsp; Add Destination
    </Button>
  </Link>
</Box>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3,p:3 }}>
  {destinationsList.filter(dest => dest.userEmail === username).map((dest, index) => (
    <Card
      key={index}
      sx={{
        flex: '1 1 calc(25% - 24px)', // 25% width minus gap (gap:3 -> 24px)
        maxWidth: 'calc(25% - 24px)',mb:8,pb:3,borderRadius:'15px'
      }}
    >
      <img
        src={dest.images?.[0]?.data}
        alt=""
        width="100%"
        height={200} // ✅ standard height
        style={{ objectFit: 'fit' }} 
      />
      <CardContent>
        <Typography gutterBottom variant="h4" sx={{ textAlign: 'center' }}>
          {dest.destinationName}
        </Typography>
        <Typography variant="h6" sx={{ color: 'text.secondary', marginBottom: '10px' }}>
          {dest.notes}
        </Typography>
      </CardContent>
      <CardActions sx={{ display: 'flex', justifyContent: 'space-between' }}>
        <Typography variant="h5" sx={{ color: 'text.secondary', fontWeight: 'bold', pl: 2 }}>
          {dest.status}
        </Typography>
        <Box sx={{ display: 'flex', flexDirection: 'row' }}>
      <Button
  size="small"
  onClick={() => {
    console.log('Clicked card:', dest);
    setSelectedDestination(dest);
    setIsViewOpen(true);
  }}
>
  <GrView size={25} color="black" />
</Button>
<Button size="small" onClick={()=>{setSelectedDestination(dest); setIsEditOpen(true)}} >
<FaEdit size={30} color='grey' />
</Button>
           <Button size="small" onClick={()=>handleDelete(dest.id)}>
   <MdDelete size={30} color='red' />
</Button>
        </Box>
      </CardActions>
    </Card>
  ))}
  <View
  destination={selectedDestination}
  open={isViewOpen}
  onClose={() => setIsViewOpen(false)}
/>
 <Edit
  destination={selectedDestination}
  open={isEditOpen}
  onClose={() => setIsEditOpen(false)}
  onUpdated={getDestinationDetails}
/>

</Box>
      </Box>
    </div>
  );
}

export default Dashboard;
