
import {Body} from "../body";
import {Filter} from "../filter";
import {Navbar} from "../navbar";


const Layout = (props) => {
const{children,page} = props
    return (
<>
<Navbar />
<Filter/>
<Body page={page}/>
</>
    );
  };
  
  export default Layout;
  