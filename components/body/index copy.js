// import { useState } from "react";
// import { TrafficPolicy } from "../../features/trafficPolicy";
// // import { MapBox } from "../../features/Dashboard/mapbox";
// import { CongestionTrend } from "/dashboard/congestionTrend";
// export const Body = (props) => {
// const{children,page} = props
// const [chooseMenu,setChooseMenu] = useState('traffic-policy')


//     return (
// <div className="row"  style={{height:"100vh"}}>
//     <div className="col">
//         <MapBox/>
//     </div>
//     <div className="col" style={{backgroundColor:'#F5F5F5', paddingLeft:0}}>
//                 <div className=" navbar-expand-lg bg-white border-bottom shadow-sm">
//                         <div className="container-fluid">
//                         <ul className="navbar-nav">
//                             <li onClick={()=>{setChooseMenu('traffic-policy')}} className={chooseMenu=='traffic-policy'?"nav-item  me-3 py-3 border-bottom border-3 border-dark":'nav-item  me-3 py-3 text-secondary'}>
//                             {chooseMenu=='traffic-policy'?<b>Traffic Policy</b>:<>Traffic Policy</>}
//                             </li>
//                             <li onClick={()=>{setChooseMenu('congestion-trend')}} className={chooseMenu=='congestion-trend'?"nav-item  me-3 py-3  border-bottom border-3 border-dark":'nav-item  me-3 py-3 text-secondary'}>
//                             {chooseMenu=='congestion-trend'?<b>Congestion Trend</b>:<>Congestion Trend</>}
                            
//                             </li>
//                         </ul>
//                         </div>
//                 </div>
//                 <div className="p-3">
//                     {chooseMenu=='traffic-policy'?<TrafficPolicy/>:<CongestionTrend/>}
//                 </div>
//     </div>
//   </div>
//     );
//   };
  
  