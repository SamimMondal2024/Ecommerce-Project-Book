import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Books from "./pages/Books";
import BookDetails from "./pages/BookDetails";
import Cart from "./pages/Cart";

import "./App.css";

function App() {
  return (
    <BrowserRouter>

      <div className="min-h-screen flex flex-col">

        <Navbar />

        <main className="flex-grow">

          <Routes>

            <Route
              path="/"
              element={<Home />}
            />

            <Route
              path="/books"
              element={<Books />}
            />

            <Route
              path="/book/:id"
              element={<BookDetails />}
            />

            <Route
              path="/cart"
              element={<Cart />}
            />

          </Routes>

        </main>

        <Footer />

      </div>

    </BrowserRouter>
  );
}

export default App;