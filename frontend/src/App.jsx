import { Routes, Route, Navigate } from "react-router-dom";


//import RequireRole from "./components/protectedRoute";

// general pages
import Home from "./pages/Home";


// corporation pages
import CorpLogin from "./pages/corporation/CorpLogin";
import CorpHome from "./pages/corporation/CorpHome";
import CorpDashboard from "./pages/corporation/CorpDashboard";
import VerifyBiogas from "./pages/corporation/VerifyBiogas";
import BinInstall from "./pages/corporation/BinInstall";
import TrackBin from "./pages/TrackBin.jsx";
import CameraPage from "./pages/a.jsx";

// biogas pages

import BiogasRegister from "./pages/biogas/BiogasRegister";
import BiogasLogin from "./pages/biogas/BiogasLogin";

import BiogasDashboard from "./pages/biogas/BiogasDashboard";
import ExplorePage from "./pages/ExplorePage.jsx";

export default function App() {
  return (
   <>
     

      <main style={{ paddingTop: 20 }}>
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<Home />} />
           <Route path="/explore" element={<ExplorePage />} />
         

          {/* Corporation */}
          <Route path="/corporation" element={<Navigate to="/corporation/login" replace />} />
          <Route path="/corporation/login" element={<CorpLogin />} />

          <Route
            path="/corporation/home"
            element={
            
                <CorpHome />
            
            }
          />

         <Route path="/corporation/track/:id" element={<TrackBin />} />


          <Route
            path="/corporation/dashboard"
            element={
              
                <CorpDashboard />
             
            }
          />
        

          <Route
            path="/corporation/verify"
            element={
              
                <VerifyBiogas />
             
            }
          />

          <Route
            path="/corporation/install"
            element={
              
                <BinInstall />
             
            }
          />

          {/* Biogas */}
          
          <Route path="/biogas/register" element={<BiogasRegister />} />
          <Route path="/biogas/login" element={<BiogasLogin />} />

          

          <Route
            path="/biogas/dashboard"
            element={
             
                <BiogasDashboard />
             
            }
          />
          <Route path="/abc/capture" element={<CameraPage />} />

          

          {/* Catch-all Route */}
          <Route
            path="*"
            element={
              <div className="container">
                <div className="card">Page not found.</div>
              </div>
            }
          />
        </Routes>
      </main>
   </>
  );
}
