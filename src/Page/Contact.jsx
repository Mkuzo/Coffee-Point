import Nav from "../componets/Nav"
import image3 from './../assets/image3.png'
export default function Contact(){
    return(
        <div>
            <Nav></Nav>
            <div className="contact-page">
                <div className="contact-cover">
                    <div className="contact-image">
                        <img src={image3} alt="" />
                    </div>
                    <div className="contact-text">
                        <div className="contact-card">
                           <h1>Best Coffee Shop</h1>
                           <p>Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis. Tempus leo eu aenean sed diam urna tempor. Pulvinar vivamus fringilla lacus nec metus bibendum egestas. Iaculis massa nisl malesuada lacinia integer nunc posuere. Ut hendrerit semper vel class aptent taciti sociosqu. Ad litora torquent per conubia nostra inceptos himenaeos.</p>
                        </div>
                        </div>
                </div>
            </div>
        </div>
    )
}