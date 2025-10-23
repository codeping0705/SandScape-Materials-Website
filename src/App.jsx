import { useState, useEffect } from "react";
import "./App.css";
import AboutUs from "./components/AboutUs";
import Background from "./components/Background";
import Background2 from "./components/Background2";
import ChooseUs from "./components/ChooseUs";
import Deliver from "./components/Deliver";
import Faq from "./components/Faq";
import Footer from "./components/Footer";
import GetinTouch from "./components/GetinTouch";
import Navbar from "./components/Navbar";
import Products from "./components/Products";
import Services from "./components/Services";
import Trusted from "./components/Trusted";
import Loader from "./components/Loader"; // Loader component
import Team from "./components/Team";

function App() {

  return (
    <>
      <Navbar /> {/* Sections with IDs for smooth scroll */}
      <section id="home" name="home">
        <Background />
      </section>
      <section id="products" name="products">
        <Products />
      </section>
      <section>
        <Background2 />
      </section>
      <section id="trusted" name="trusted">
        <Trusted />
      </section>
      <section id="services" name="services">
        <Services />
      </section>
      <section id="chooseus" name="chooseus">
        <ChooseUs />
      </section>
      <section id="aboutus" name="aboutus">
        <AboutUs />
      </section>
      <section id="team" name="team">
        <Team />
      </section>
      <section id="deliver" name="deliver">
        <Deliver />
      </section>
      <section id="contact" name="contact">
        <GetinTouch />
      </section>
      <section id="faq" name="faq">
        <Faq />
      </section>
      <Footer />
    </>
  );
}

export default App;
