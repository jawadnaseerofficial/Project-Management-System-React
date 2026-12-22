
import { useState } from "react";

import Navbar from "../components/Navbar";
import TaskHeader from "../components/tasks/TaskHeader";
import TaskStats from "../components/tasks/TaskStats";

function Task() {

  const [view, setView] = useState("list");

  return (
    <>
      <Navbar />

      <div className="bg-main min-h-screen w-full">

        <div className="max-w-[1600px] mx-auto px-5 sm:px-8 py-8">

          <TaskHeader
            view={view}
            setView={setView}
          />

          <TaskStats />

        </div>

      </div>
    </>
  );
}

export default Task;
