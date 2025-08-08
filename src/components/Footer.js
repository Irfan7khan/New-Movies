import React from 'react'
import './Footer.css'
const Footer = () => {
    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        })
    }
    return (
        <div className='footer-container'>
            <div className="phoneContact">
                <div className="contactContainer">

                <span className='AddresDiv'>
                    <i className="fa-solid fa-location-dot"></i>
                    <h3 className='addresText' >New Haider Ganj Campbell Road, Lucknow   </h3>
                </span>
                <span className='phone'>
                    <i className="fa-solid fa-phone-volume"></i>
                    <a className='addreslinkTage' href="tel:+919696255752">+91 9696255752</a>
                </span>
                <span className="gmail">
                    <i className="fa-solid fa-envelope"></i>
                    <a className='addreslinkTage' href="mailto:ik854997@gmail.com">ik854997@gmail.com</a>
                </span>
                </div>
            </div>
            <div className="social_media">
                <div className="AboutApp">

                  <span className='titleTool'>New_Movies ©. All Right Reserved</span>
                <span className='titleTool'>Build with React.Js</span>
                </div>
                <div className="LinkIcon">

                <a className='linkTage' href="https://github.com/Irfan7khan"><i className="fa-brands fa-github"></i></a>
                <a className='linkTage' href="/"><i className="fa-brands fa-square-linkedin"></i></a>
                <a className='linkTage' href="/"><i className="fa-brands fa-square-twitter"></i></a>
                <a className='linkTage' href="https://www.instagram.com/irfan__k.h.a.n?igsh=cTF1b2xuNHdyMmts"><i className="fa-brands fa-instagram"></i></a>
                <a className='linkTage' href="https://www.facebook.com/profile.php?id=100012420880461"><i className="fa-brands fa-square-facebook"></i></a>
                </div>
            </div>
            <div className="topDiv">
                <span className='arrow' onClick={scrollToTop}>
                  
                     <span>Top</span><i className=" toparrow fa-solid fa-arrow-up"></i>
                </span>
            </div>
        </div>
    )
}
export default Footer
