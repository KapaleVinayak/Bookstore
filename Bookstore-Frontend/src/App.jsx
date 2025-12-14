import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import AddBook from "./pages/AddBook";
import EditBook from "./pages/EditBook";
import { Toaster } from "react-hot-toast";
import React from "react";

function App() {
  return (
    <>
      <Toaster
        position='top-right'
        toastOptions={{
          style: {
            background: "#334155",
            color: "#fff",
            borderRadius: "10px",
          },
          success: {
            iconTheme: {
              primary: "#10b981",
              secondary: "#fff",
            },
          },
        }}
      />
      <Routes>
        <Route path='/' element={<Layout />}>
          <Route index element={<Home />} />
          <Route path='add' element={<AddBook />} />
          <Route path='edit/:id' element={<EditBook />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
