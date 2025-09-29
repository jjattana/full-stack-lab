import "./App.css";
import { Nav } from "./components/nav/Nav";
import { EmployeeList } from "./components/employee-list/EmployeeList";
import { Footer } from "./components/footer/footer";
import Header from "./components/header/Header";
import { Routes, Route } from "react-router-dom";
import OrganizationPage from './components/organization/organization';


function App() {
  return (
    <>
      <Nav />
      <Routes>
        <Route path ="/" element={<Header />} />
        <Route path="/employees" element={<EmployeeList />} />
        <Route path="/organization" element={<OrganizationPage />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
