// import React from "react";
// import { useState } from "react";
// import 'bootstrap/dist/js/bootstrap.bundle.min.js';
// import { useNavigate } from "react-router-dom";
// import axios from "axios";

// export default function Admin() {
//     let navigate = useNavigate();

//     let [Name, setName] = useState("");
//     let [Email, setEmail] = useState("");
//     let [Password, setPassword] = useState("");

//     let[LogName,setLogName] = useState("");

//     let addAdminData = async (e) => {
//         e.preventDefault();
//         try {
//             let res = await axios.post("http://localhost:8080/addAdmin", {
//                 Name, Email, Password
//             });

//             if (res.data.success) navigate("/showAdmin");
//             // Clear form if needed
//             setName("");
//             setEmail("");
//             setPassword("");

//             alert("Admin added successfully!");
//         } catch (err) {
//             alert(err.response?.data?.message || "Something went wrong");
//         }
//     }

//       let logAdmin = async (e)=>{
//         e.preventDefault();
//         try{
//             let res = await axios.post("http://localhost:8080/logAdmin",{Name:LogName});

//               if (res.data.success) navigate("/showAdmin");
//             // Clear form if needed
//               setLogName("");
//             alert("Admin Login successfully!");
            
//         }catch(err){
//             console.error(err);
//         }
//       }

//       let LogOut = async ()=>{
//         try{
//          let res = await axios.get("http://localhost:8080/LogOut");
           
//          if(res.data.success){
//               alert("Admin LogOut successfully!");
//          }

//         }catch(err){
//           console.error(err);
//         }
           
//       }

//     let gotoMainPage = () => {
//         navigate("/");
//     }

//     return (
//         <div className="container">
//             <div className="row">
//                 <div className="col-3"></div>
//                 <div className="col-6 text-center mt-4">

//                     <h1>Sign Up First For Become Admin</h1>

//                     <form onSubmit={addAdminData}>
//                         <div style={{ display: "flex", alignItems: "center", marginTop: "1rem" }}>
//                             <label style={{ width: "100px" }}>Name :</label>
//                             <input className="form-control" placeholder="Type Name" style={{ flex: 1 }} value={Name} onChange={(el) => setName(el.target.value)} required />
//                         </div>

//                         <div style={{ display: "flex", alignItems: "center", marginTop: "1rem" }}>
//                             <label style={{ width: "100px" }}>Email :</label>
//                             <input className="form-control" placeholder="Type Email" style={{ flex: 1 }} value={Email} onChange={(el) => setEmail(el.target.value)} required />
//                         </div>

//                         <div style={{ display: "flex", alignItems: "center", marginTop: "1rem" }}>
//                             <label style={{ width: "100px" }}>Password :</label>
//                             <input className="form-control" type="password" placeholder="Type Password" style={{ flex: 1 }} value={Password} onChange={(el) => setPassword(el.target.value)} required />
//                         </div>

//                         <button type="submit" className="btn btn-primary mt-3">Submit</button>
//                     </form>

//                     <button className="btn btn-warning mt-3"  onClick={gotoMainPage} >Go To MainPage</button>


//                 </div>

//                 <div className="col-3 mt-4">
//                <button className="btn btn-danger" style={{marginLeft:"14rem"}} onClick={LogOut}>LogOut</button>
//                 </div>
//             </div>

//             <hr className="mt-4"></hr>


//               <div className="container">
//                 <div className="row mt-5">
//                     <div className="col-12 text-center">
//                         <form onSubmit={logAdmin}>

//                         <h1>If You Already Sign Up</h1>
//                          <div className="d-flex align-items-center justify-content-center mt-3">
//                             <p style={{marginTop:"1rem"}}>Name : </p> <input className="form-control" placeholder="type Your Name" value={LogName} onChange={(ele)=>setLogName(ele.target.value)} style={{width:"20%",marginLeft:"2rem"}}></input> 
//                          </div>
//                          <button className="btn btn-primary mt-3" type="submit">Submit</button>

//                           </form>
//                     </div>

//                 </div>

//               </div>


//         </div>
//     )
// }