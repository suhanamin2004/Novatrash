import { Outlet } from "react-router-dom";
import AdminHeader from "./corpHeader";

const Layout = () => {
  return (
    <div className="admin-viewport">
      <AdminHeader /> {/* Header stays here, static and still */}
      <div className="dashboard-content">
        <Outlet /> {/* Only this part changes when you navigate */}
      </div>
    </div>
  );
};

export default Layout;