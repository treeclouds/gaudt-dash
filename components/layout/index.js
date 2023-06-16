import { Body } from "../body";
import { Navbar } from "../navbar";

const Layout = (props) => {
  const { children, page } = props;
  return (
    <div style={{ minWidth: "1280px", minHeight:'720px' }}>
      <Navbar />
      <div style={{marginTop: "56px"}}>
        {children}
      </div>
      
    </div>
  );
};

export default Layout;
