import Sidebar from "../components/Sidebar";
import StockDetails from "../components/StockDetails";

const Dashboard = () => {
  return (
    <div className="flex h-screen bg-slate-950 text-white overflow-hidden">
      <Sidebar />
      <StockDetails />
    </div>
  );
};

export default Dashboard;