import Nav from "../componets/Nav"
import image from './../assets/image.png'
export default function Home(){
    return(
        <div>
            <Nav></Nav>
            <div className="banner">
                <div className="image-wrapper">
                    <img src={image} alt="" />
                </div>
                <div className="cover">
                    <div className="card">
                        <div className="text">
                            <h1>Coffee</h1>
                            <p>Free Murtiples</p>
                            <p>ResponsiveLanding 2020</p>
                            <button>Book Now</button>
                        </div>
                        <div className="form">
                            <div className="form-container">
                                <input type="text" placeholder="Name" />
                                <input type="email" placeholder="Email" />
                                <input type="password" placeholder="Password" />
                                <textarea name="" id="" placeholder="Meassage: "></textarea>
                                <button>Send</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}