import React from "react";
import Navbar from "./Navbar";
import Jumbotron from "./Jumbotron";
import Card from "./Card";
import Footer from "./Footer";

const Home = () => {
    return (
        
        <div className="d-flex flex-column min-vh-100">
            
            <Navbar />

            
            <div className="container flex-grow-1">
                <Jumbotron />
                
                <div className="row pb-5">
                    <div className="col-xl-3 col-md-6 mb-4">
                        <Card />
                    </div>
                    <div className="col-xl-3 col-md-6 mb-4">
                        <Card />
                    </div>
                    <div className="col-xl-3 col-md-6 mb-4">
                        <Card />
                    </div>
                    <div className="col-xl-3 col-md-6 mb-4">
                        <Card />
                    </div>
                </div>
            </div>

            
            <Footer />
        </div>
    );
};

export default Home;