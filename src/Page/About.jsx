import Nav from "../componets/Nav"
import image2 from './../assets/image2.png'

export default function About(){
    return(
        <div>
            <Nav></Nav>
            <div className="about-wrapper">
                <div className="about">
                    <div className="image">
                        <img src={image2} alt="" />
                    </div>
                    <div className="about-text">
                        <h1>Our Story</h1>
                        <span className="line"></span>
                        <p>Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis. Tempus leo eu aenean sed diam urna tempor. Pulvinar vivamus fringilla lacus nec metus bibendum egestas. Iaculis massa nisl malesuada lacinia integer nunc posuere. Ut hendrerit semper vel class aptent taciti sociosqu. Ad litora torquent per conubia nostra inceptos himenaeos.</p>
                    </div>
                </div>
            </div>
        </div>
    )
}