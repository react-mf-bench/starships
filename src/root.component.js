import React from "react";
import { BrowserRouter, Route } from "react-router-dom";
import StarshipsPage from "./starships-page/starships-page.component.js";

export default function Root(props) {
  return (
    <BrowserRouter>
      <Route path="/starships" component={StarshipsPage} />
    </BrowserRouter>
  );
}
