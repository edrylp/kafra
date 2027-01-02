import { BrowserRouter, Routes, Route } from "react-router";
import AuthLayout from "./layouts/AuthLayout";
import Layout from "./layouts/Layout";
import Login from "./pages/Login";
import Home from "./pages/Home";
import ProtectedRoute from "./components/ProtectedRoute";
import Placeholder from "./components/Placeholder";
import ApplicationDetails from "./pages/ApplicationDetails";
import AddApplication from "./pages/AddApplication";
import EditApplication from "./pages/EditApplication";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
        </Route>

        <Route element={<Layout />}>
          <Route element={<ProtectedRoute />}>
            <Route path="/" element={<Home />} />
            <Route
              path="/applications"
              element={<Placeholder name="My Applications" />}
            />
            <Route
              path="/applications/new"
              element={<AddApplication />}
            />
            <Route
              path="/applications/:id"
              element={<ApplicationDetails />}
            />
            <Route
              path="/applications/:id/edit"
              element={<EditApplication />}
            />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
