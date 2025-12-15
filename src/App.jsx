import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import NetflixLanding from "./Components/NetflixLanding";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Netflix_Login from "./Components/Netflix_Login";
import Netflix_Sign from "./Components/Netflix_Sign";
import Netflix_MoviesList from "./Components/Netflix_MoviesList";
import Choose from "./Components/Choose";
import Chooseplan from "./Components/Chooseplan";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<NetflixLanding />} />
        <Route path="/login" element={<Netflix_Login />} />
        <Route path="/signup" element={<NetflixLanding />} />
        <Route path="/sign" element={<Netflix_Sign />} />
        <Route path="/movies" element={<Netflix_MoviesList />} />
        <Route path="/choose" element={<Choose />} />
        <Route path="/chooseplan" element={<Chooseplan />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;


