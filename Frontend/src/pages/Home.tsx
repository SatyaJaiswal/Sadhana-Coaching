// src/pages/Home.tsx
import React from "react";
import Layout from "../components/Layout/Layout";
import HeroSection from "../components/Hero/HeroSection";

const Home: React.FC = () => {
  return (
    <Layout>
      <HeroSection />
    </Layout>
  );
};

export default Home;
