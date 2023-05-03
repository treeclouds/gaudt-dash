import { NavbarMap } from "./NavbarMap";
import Sidebar from "./Sidebar";
import Footer from "./footer";


const Layout = (props) => {
const{children,page} = props
    return (
<>
<NavbarMap page={page}/>
<div>{children}</div>
<Sidebar/>
<Footer/>
</>
    );
  };
  
  export default Layout;
  