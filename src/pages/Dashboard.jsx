import { useState } from "react";

import KPI from "../components/dashboard/KPI";
import RecentActivities from "../components/dashboard/RecentActivities";
import KPIDetailsModal from "../components/dashboard/KPIDetailsModal";

import {
  FolderKanban,
  ListTodo,
  CircleCheck,
  Clock,
  CircleAlert,
} from "lucide-react";

import TeamMembers from "../components/dashboard/TeamMembers";
import Navbar from "../components/Navbar";

function Dashboard() {
  const [activeKPI, setActiveKPI] = useState(null);

  const kpiData = [
    {
      id: 1,
      key: "projects",
      title: "Total Projects",
      value: 24,
      icon: FolderKanban,
      color: "purple",
      trend: "↗ +12%",
      status: "Active",
    },

    {
      id: 2,
      key: "totalTasks",
      title: "Total Tasks",
      value: 148,
      icon: ListTodo,
      color: "blue",
      trend: "↗ +8.4%",
      status: "Assigned",
    },

    {
      id: 3,
      key: "completed",
      title: "Completed Tasks",
      value: 112,
      icon: CircleCheck,
      color: "green",
      trend: "↗ +18%",
      status: "",
      percentage: "75.7%",
    },

    {
      id: 4,
      key: "pending",
      title: "Pending Tasks",
      value: 27,
      icon: Clock,
      color: "orange",
      status: "In Progress",
      percentage: "18.2%",
    },

    {
      id: 5,
      key: "overdue",
      title: "Overdue Tasks",
      value: 9,
      icon: CircleAlert,
      color: "red",
      trend: "↘ -2",
      status: "",
      percentage: "6.1%",
    },
  ];

  return (
    <div className="overflow-hidden">
      <Navbar />

      <div className="p-6 bg-main h-screen w-screen">
        <h1 className="mb-6 text-4xl font-bold text-white text-center overflow-hidden">
          Dashboard Overview
        </h1>

        <div className="flex xl:gap-16 lg:gap-10 md:gap-6 sm:gap-4 gap-1 flex-wrap justify-center">
          {kpiData.map((item) => (
            <KPI
              key={item.id}
              {...item}
              onClick={() => setActiveKPI(item.key)}
            />
          ))}
        </div>

        <RecentActivities />

        <TeamMembers className="overflow-hidden" />
        <KPIDetailsModal
          activeKPI={activeKPI}
          onClose={() => setActiveKPI(null)}
        />
      </div>
    </div>
  );
}

export default Dashboard;
