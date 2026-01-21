/* eslint-disable @typescript-eslint/strict-boolean-expressions */
import "./JetSequence.css";
import React, { useState } from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { type Task } from "./slice";

interface SortableTaskProps {
  id: number;
  task: Task;
  index: number;
  onMachineNoChange: (
    taskId: number,
    toMachin: string,
    fabricTo: string,
    index: number,
    machine: string,
    value: string,
  ) => any;
  onStatusChange: (
    taskId: number,
    toMachine: string,
    fabricTo: string,
    value: string,
  ) => any;
  showCard: boolean;
}

const SortableTask: React.FC<SortableTaskProps> = ({
  id,
  task,
  index,
  onMachineNoChange,
  onStatusChange,
  showCard,
}) => {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id });
  const style: React.CSSProperties = {
    transition,
    transform: CSS.Transform.toString(transform),
  };
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [machine, setMachine] = useState(task.fabricTo);

  return (
    <div
      ref={setNodeRef}
      {...attributes}
      {...listeners}
      style={style}
      className="task"
    >
      <div
        className={`task-container ${showCard ? 'h-[300px]' : 'h-[60px]'}
          ${task.isPriority ? 'bg-[#ffe5e5]' : 
            task.status === 'request' ? 'bg-[#e5f3ff]' : 
            task.status === 'available' ? 'bg-[#e5ffe6]' : 'bg-[#efdf8f]'}
        `}
      >
        <div
          className={`task-sections task-sections-center ${task.isPriority ? 'bg-red-500' : 
              task.status === 'request' ? 'bg-[#5ab0ff]' : 
              task.status === 'available' ? 'bg-[#00c304]' : 'bg-[#e4de3f]'}
            w-52
            h-10
            flex
            flex-row
            justify-between
          `}
        >
          <div
            className={`h-full ${showCard ? 'w-full' : 'w-[70%]'}`}
          >
            <h2
              className="mt-0.5"
            >
              {task.pid === null ? `R-${task.id}` : task.pid}
            </h2>
          </div>
          {!showCard && (
            <div
              style={{
                width: "30%",
                height: "100%",
                backgroundColor: `${task.hexCode}`,
              }}
            ></div>
          )}
        </div>
        {showCard && (
          <>
            <div
              className="task-sections task-sections-center w-52 h-8 mt--10px"             
            >
              <h3
                className="mt-0.5 overflow-hidden"
              >
                lotNo: {task.lotNo}
              </h3>
            </div>
            <div className="mt-2.5 h-8 w-52 flex justify-between"
            >
              <div
                className="task-sections task-sections-center w-[34%] h-[45px]"

              >
                <p
                  className="p-0 m-0 text-xs"
                >{`partycode`}</p>
                <h5 className="p-0 m-0">{task.partyCode}</h5>
              </div>
              <div
                className="task-sections task-sections-center w-[62%] h-[45px]">
                <p
                  className="p-0 m-0 text-xs"
                >{`qualitycode`}</p>
                <h5 className="p-0 m-0 overflow-hidden">
                  {task.qualityCode}
                </h5>
              </div>
            </div>
            <div
              className="h-8 w-52 mt-0.5 flex justify-between"
            >
              <div className="task-sections task-sections-center task-sections-meter">
                <p
                  className="p-0 m-0 text-xs"
                >{`taka's`}</p>
                <h4 className="p-0 m-0 mt-[-2px]">
                  {task.takaList?.split(",").length}
                </h4>
              </div>
              <div className="task-sections task-sections-center task-sections-meter">
                <p className="p-0 m-0 text-xs">mtr</p>
                <h4 className="p-0 m-0 mt-[-2px]">
                  {task.mtr === null || task.mtr === undefined
                    ? "--"
                    : task.mtr.toFixed(2)}
                </h4>
              </div>
              <div className="task-sections task-sections-center task-sections-meter">
                <p className="p-0 m-0 text-xs">wt</p>
                <h4 className="p-0 m-0 mt-[-2px]">
                  {task.wt === null || task.wt === undefined
                    ? "--"
                    : task.wt.toFixed(2)}
                </h4>
              </div>
            </div>
            <div
              className="flex flex-row mt-1 h-8 w-52 justify-between"
            >
              <div className="w-[60%]">
                <select
                  value={machine ?? ""}
                  onChange={(e) => {
                    setMachine(e.target.value);
                  }}
                  className="task-sections-center w-full h-7 text-xl bg-transparent">
                  <option value="">Select Machine</option>
                  <option value="Jet">Jet</option>
                </select>
              </div>
              <div className="w-[35%]">
                <select
                  className="task-sections-center w-full h-7 text-[20px] bg-transparent"
                  value={task.toMc ?? ""}
                  onChange={(e) =>
                    onMachineNoChange(
                      task.id,
                      task.toMc,
                      task.fabricTo,
                      index,
                      machine,
                      e.target.value,
                    )
                  }
                >
                  <option value="">Select Machine No</option>
                  {Array.from({ length: 12 }, (_, i) => (
                    <option key={i + 1} value={i + 1}>
                      {i + 1}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div
              className="task-sections task-sections-center mt-[-10px] h-8 w-52"
            >
              <select
                className="task-sections-center w-full h-8 text-xl bg-transparent"
                value={task.isPriority ? "priority" : `${task.status}`}
                onChange={(e) =>
                  onStatusChange(
                    task.id,
                    task.toMc,
                    task.fabricTo,
                    e.target.value,
                  )
                }
              >
                <option value="">{task.status}</option>
                <option value="none">none</option>
                <option value="priority">priority</option>
              </select>
            </div>
            {/* <div
              style={{
                display: "flex",
                flexDirection: "row",
                marginTop: "-30px",
                height: "30px",
                width: "207px",
                justifyContent: "space-between",
              }}
            >
              <div style={{ width: "60%" }}>
                <p
                  className="task-sections-center"
                  style={{
                    width: "100%",
                    height: "30px",
                    fontSize: "20px",
                    background: "transparent",
                  }}
                >
                  {task.labNo}
                </p>
              </div>
              <div style={{ width: "35%" }}>
                <p
                  className="task-sections-center"
                  style={{
                    width: "100%",
                    height: "30px",
                    fontSize: "20px",
                    background: "transparent",
                  }}
                >
                  {task.labNo}
                </p>
              </div>
            </div> */}
            <div
              className="mt--10px h-8 w-52 justify-between flex flex-row"
            >
              <div
                className="task-sections task-sections-center w-1/2 h-8"
              >
                <h3 className="p-0 mt-0.75">
                  {task.labNo ?? "--"}
                </h3>
              </div>
              <div
                className="task-sections task-sections-center"
                style={{
                  width: "45%",
                  height: "35px",
                  backgroundColor: `${task.hexCode}`,
                }}
              ></div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default SortableTask;
