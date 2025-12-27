import React from "react";
import Routers from "./Routers";
import { BrowserRouter } from "react-router";

export default function App() {
  return (
    <BrowserRouter>
      <Routers />
    </BrowserRouter>
  );
}
