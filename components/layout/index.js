import { Body } from "../body";
import { Navbar } from "../navbar";

const Layout = (props) => {
  const { children, page } = props;
  return (
    <>
      <Navbar />
      <Body>{children}</Body>
    </>
  );
};

export default Layout;
