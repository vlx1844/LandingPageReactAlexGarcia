import React from "react";

const Card = () => {
    return (
        <div className="card h-100">
            <img src="https://wallpaper.forfun.com/fetch/1d/1dc1946f00cd38501d9b955adaa44b0b.jpeg?w=1470&r=0.5625&f=webp" className="card-img-top" alt="card image" />
            <div className="card-body text-center">
                <h5 className="card-title">Card title</h5>
                <p className="card-text">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sapiente esse necessitatibus neque.</p>
            </div>
            <div className="card-footer bg-light border-top-0">
                <a href="#" className="btn btn-primary">Find Out More!</a>
            </div>
        </div>
    );
};

export default Card;