import React, { useEffect } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import SignUpPage from "./pages/SignUpPage";
import LoginPage from "./pages/LoginPage";
import HomePage from "./pages/home/HomePage"
import Footer from "./components/Footer";
import { Toaster } from "react-hot-toast";
import { Loader } from "lucide-react";
import { useAuthStore } from "./store/authUser";
function App() {
  const {user, isCheckingAuth, authCheck}=useAuthStore()
  console.log("Auth user is here ", user)
  useEffect(()=>{
    authCheck()
  },[authCheck])

  if(isCheckingAuth){
    return(
     <div className="h-screen">
      <div className="flex justify-center items-center bg-black h-full"> <Loader className="animate-sprin text-red-600 size-10"/></div>

     </div>
    )
  }
  return (
    <>
   <Routes>
    <Route path="/"  element={<HomePage/>}/>
    <Route path="/login"  element={!user ? <LoginPage/> : <Navigate to={"/"}/>}/>
    <Route path="/signup"  element={!user ? <SignUpPage/> : <Navigate to={"/"} />}/>
   </Routes>
    <Toaster/>
    <Footer/>
   </>
  );
}

export default App;
