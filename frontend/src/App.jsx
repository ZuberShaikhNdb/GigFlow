import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Provider } from "react-redux";
import { store } from "./app/store";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Gigs from "./pages/Gigs";
import PostGig from "./pages/PostGig";
import GigDetail from "./pages/GigDetail";
import ProtectedRoute from "./components/ProtectedRoute";
import MyGigBids from "./pages/MyGigBids";
import Navbar from "./components/Navbar";


function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
       <Navbar />
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Gigs />
              </ProtectedRoute>
            }
          />

          <Route
            path="/post"
            element={
              <ProtectedRoute>
                <PostGig />
              </ProtectedRoute>
            }
          />

          <Route
            path="/gig/:id"
            element={
              <ProtectedRoute>
                <GigDetail />
              </ProtectedRoute>
            }
          />

          <Route
            path="/my-gig/:gigId/bids"
            element={
               <ProtectedRoute>
                  <MyGigBids />
              </ProtectedRoute>
            }
          />
        </Routes>
      </BrowserRouter>
    </Provider>
  );
}

export default App;
