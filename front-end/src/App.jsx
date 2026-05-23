import { Flex } from "@chakra-ui/react";
// import { ColorModeButton } from "./components/ui/color-mode";


import { BrowserRouter as Router, Routes, Route,useLocation } from "react-router-dom";
import { useEffect,useState } from "react";
import axios from 'axios';
import Header  from "./components/Header";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import CodingPage from './pages/CodingPage.jsx'
import ToolPage from "./pages/ToolPage.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import MyTools from "./pages/MyTools.jsx";
import ToolInfoOverview from "./components/ToolPageComponents/ToolInfoOverview.jsx"
import AddTool from "./pages/AddTool.jsx";



 function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}


function AppContent() {
  const [user,setUser]=useState(null)
  const [isAuthenticated,setIsAuthenticated]=useState(null)

  // Check authentication status on app load
  useEffect(() => {
    const checkAuthStatus = async () => {
      const token = localStorage.getItem('token')
      const storedUser = localStorage.getItem('user')

      if (token && storedUser) {
        try {
          // Validate token with backend
          const response = await axios.get('http://localhost:5000/api/user/me', {
            headers: { Authorization: `Bearer ${token}` }
          })

          // Token is valid, set authentication state
          setUser(JSON.parse(storedUser))
          setIsAuthenticated(true)
        } catch (error) {
          // Token is invalid or expired, clear localStorage
          localStorage.removeItem('token')
          localStorage.removeItem('user')
          setUser(null)
          setIsAuthenticated(false)
        }
      } else {
        setIsAuthenticated(false)
      }
    }

    checkAuthStatus()
  }, [])

  const authProps = {
    isAuthenticated,
    setIsAuthenticated,
    user,
    setUser
  }
  
 
  let location=useLocation()
  const renderHeader=()=>{

    if (location.pathname=="/"){
      return <Header header="home" {...authProps}/>
    }
    else if (location.pathname=="/Coding"){
      return <Header header="coding" {...authProps}/>
    }
    else{
      return <Header header="home" {...authProps}/>

    }
  }
 

  
    return ( 
     
      <Flex direction="column" minH="100vh" width="100vw"> 
        {renderHeader()} 
        <Routes>
          <Route path="/" element={<HomePage />} />

          <Route  path="/Coding" element={<CodingPage/>}/>
          <Route  path="/tool/:id" element={<ToolPage {...authProps}/>}/>
          <Route  path="/dashboard" element={<Dashboard   {...authProps}/>}/>
          <Route  path="/my-tools" element={<MyTools/>}/>
          <Route path="/AddTool" element={<AddTool/>}/>
        </Routes>
        <Footer/>
        {/* <ColorModeButton position={"fixed"} right={0} bottom={0} />  */}
     
      </Flex> 
    
  ); 

  
}

function App(){
  return(
  <Router>
    <ScrollToTop/>
    <AppContent/>
  </Router>
  );
}

export default App
