import { Dashboard } from "../../features/dashboard";
export const Body = (props) => {
const{children,page} = props

    return (
<>
{page=='dashboard'?<Dashboard/>:'tidak ada'}
</>
    );
  };
  
  