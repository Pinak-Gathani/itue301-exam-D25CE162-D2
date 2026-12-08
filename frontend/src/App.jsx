import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import { AuthProvider } from "./context/AuthContext";
import Login from "./pages/Login";
import BookParcel from "./pages/BookParcel";
import MyParcels from "./pages/MyParcels";
import "./App.css";

const AgentPanel = lazy(() => import("./pages/AgentPanel"));
export default function App() {
 return <AuthProvider><BrowserRouter><Navbar/><Routes>
  <Route path="/" element={<Login/>}/>
  <Route element={<ProtectedRoute/>}><Route path="/book" element={<BookParcel/>}/><Route path="/my-parcels" element={<MyParcels/>}/></Route>
  <Route element={<ProtectedRoute roles={["agent"]}/>}>
   <Route path="/agent" element={<Suspense fallback={<p className="page">Loading Agent Panel...</p>}><AgentPanel/></Suspense>}/>
  </Route>
  <Route path="*" element={<main className="page"><h1>Page not found</h1></main>}/>
 </Routes></BrowserRouter></AuthProvider>;
}
