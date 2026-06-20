import { useNavigate } from "react-router-dom";
import { useState } from "react";
export default function Nav(){
    const [hide,setHide] = useState(true) ;
    const [button,setButton] = useState(false)
    function hiding(){
        if(button === true){
            setButton(false)
        }else{
            setButton(true)
        }
    }
    function hidding(){
        if(hide === true){
            setHide(false)
        }else{
            setHide(true)
        }
    }
    const navigation = useNavigate();

    function openHome(){
        navigation('/');
    }
    function openAbout(){
        navigation('/About')
    }
    function openContact(){
        navigation('/Contact')
    }
    return(
        <div className="navigation-wrapper">
            <div className="navigation">
                <div className="logo">
                    <h1>Coffee Point</h1>
                </div>
                <ul>
                    <li onClick={openHome}>Home</li>
                    <li onClick={openAbout}>About</li>
                    <li onClick={openContact}>Contact Us</li>
                </ul>
            </div>
            <div className="smaller-device">
                <div className="logo">
                    <h1>Coffee Point</h1>
                </div>
                <div className="icon">
                    
                 
                    {
                        hide === false ?<i class="fa fa-times" aria-hidden="true" onClick={hidding}></i> : <i className="fa fa-bars" aria-hidden="true" onClick={hidding}></i>
                    }
                    {
                        hide === false ? <div className="verticle-list">
                        <ul>
                            <li onClick={openHome}>Home</li>
                            <li onClick={openAbout}>About</li>
                            <li onClick={openContact}>Contact Us</li>
                        </ul>
                    </div> 
                    :""
                    }
                </div>
            </div>
        </div>
    )
}