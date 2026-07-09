import React from "react";
import {BrowserRouter,Routes,Route} from "react-router-dom";
import Home from "./pages/Home";
import ReelsPage from "./pages/ReelsPage";
import ReelFeed from "./components/ReelFeed";
import './App.css';
import Topics from "./components/Topic";
import LandingPage from "./pages/LandingPage";
import SignupPage from "./pages/SignPage";
import LoginPage from "./pages/login";
import ProtectedRoute from "./components/ProtectedRoute";
function App() {
  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<LandingPage/>}/>
       <Route path="/home" element={ 
        <ProtectedRoute>
        <Home/>
        </ProtectedRoute> }/>
     <Route path="/home/reels/:topic" element={
      <ProtectedRoute>
      <ReelFeed/>
      </ProtectedRoute>}/>
     <Route path="/signup" element={<SignupPage/>}></Route>
     <Route path="/login" element={<LoginPage/>}></Route>
    </Routes>
    </BrowserRouter>
    </>
  );
}

export default App;
