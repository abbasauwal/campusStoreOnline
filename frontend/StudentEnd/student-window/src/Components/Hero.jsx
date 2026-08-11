import HeroPic from "../assets/Store Stock img.jpg";
import "./HeroStyle.css";


const Hero=({darkMode, setDarkMode})=>{
    return(
        <>
        <div className="everything">
            <div className="leftside">
                <h4 className="welcome">Welcome to</h4>
                <h1>Campus Store</h1>
                <h1 className="online">Online</h1>
                <p className="Ptop">Everything you need, right here on campus.</p>
                <p>Check stock, store status and more.</p>
                <search>
                    <form>
                        <div className="searchBox">
                            <input type="search" placeholder="Search for products..."></input>
                            <button type="submit" className="searchbtn">ok</button>
                        </div>
                    </form>
                </search>
            </div>
            <img src={HeroPic} alt="hero" className="rightside"></img>
        </div>
        </>
    );
};

export default Hero