import { Body } from "../body";
import { Navbar } from "../navbar";

const Layout = (props) => {
  const { children, page } = props;
  return (
    <div style={{ minWidth: "1280px" }}>
      <Navbar />
      <Body>{children}</Body>
    </div>
  );
};

export default Layout;
