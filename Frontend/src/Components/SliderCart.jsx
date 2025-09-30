 import React from 'react';
import Slider from "react-slick";
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";

import img1 from '../sakir/s6.jpg';
import img2 from '../sakir/s1.webp';
import img3 from '../sakir/s3.jpg';
import img4 from '../sakir/s7.jpg';

function SliderCart() {
    const settings = {
        dots: true,
        arrows: true,
        infinite: true,
        speed: 500,
        slidesToShow: 2,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 2000,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1,
                    dots: true
                }
            },
            {
                breakpoint: 600,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1
                }
            }
        ]
    };

    const imageClass = "w-full h-[60vh] object-cover rounded";

    return (
        <div className="container mx-auto mt-5 px-4 ">
            <Slider {...settings}>
                <div>
                    <img src={img1} alt="image1" className={imageClass} />
                </div>
                <div>
                    <img src={img2} alt="image2" className={imageClass} />
                </div>
                <div>
                    <img src={img3} alt="image3" className={imageClass} />
                </div>
                <div>
                    <img src={img4} alt="image4" className={imageClass} />
                </div>
            </Slider>
        </div>
    );
}

export default SliderCart;

