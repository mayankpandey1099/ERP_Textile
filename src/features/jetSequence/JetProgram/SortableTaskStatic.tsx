import "../JetSequence.css";
import React, { useState } from "react";
import { type Task } from "../slice";
import { PlusOutlined } from "@ant-design/icons";
import JetPopupModal from "./JetPopupModal";

interface SortableTaskProps {
  id: number;
  task: Task;
  index: number;
  showCard: boolean;
}

const SortableTaskStatic: React.FC<SortableTaskProps> = ({
  id,
  task,
  index,
  showCard,
}) => {
  const [isModalVisible, setIsModalVisible] = useState(false);
  console.log(id);
  const openPopup = (): any => {
    setIsModalVisible(!isModalVisible);
  };

  return (
    <div className="task">
      <div
        className={`task-container
          ${showCard ? 'h-[400px]' : 'h-[60px]'}
          ${task.isPriority ? 'bg-[#ffe5e5]' : 
            task.status === 'request' ? 'bg-[#e5f3ff]' : 
            task.status === 'available' ? 'bg-[#e5ffe6]' : 'bg-[#efdf8f]'}
        `}
      >
        <div
          className={`${
            task.isPriority
              ? "bg-red-500"
              : task.status === "request"
              ? "bg-blue-400"
              : task.status === "available"
              ? "bg-green-500"
              : "bg-yellow-400"
          } w-52 h-11 flex justify-between flex-row task-sections task-sections-center`}
        >
          <div
            className={`${showCard ? "w-full" : "w-3/5"} h-full`}
          >
            <p
              className={`mt-1 font-bold ${!showCard ? "text-lg" : "text-xl"}`}
            >
              {task.pid === null ? `R-${task.id}` : task.pid}
            </p>
          </div>
          {!showCard && (
            <div
            className={`h-full w-1/3 bg-[${task.hexCode}]`}
            ></div>
          )}
          <div
            className="w-[15%] border-2 border-solid border-red-500 cursor-pointer"
            onClick={openPopup}
          >
            <PlusOutlined className="mt-3" />
          </div>
        </div>
        {showCard && (
          <>
            <div className="flex w-52 h-8 mb-1 border border-gray-500 rounded-md">
              <h3 className="w-full h-full overflow-hidden justify-center flex items-center">
                lotNo: {task.lotNo}
              </h3>
            </div>
            <div className="flex w-52 h-16 mb-1 gap-2">
              <div className="w-2/5 h-full overflow-hidden flex flex-col justify-center items-center border border-gray-500 rounded-md">
                <p className="p-0 m-0 text-xs">partycode</p>
                <h5 className="p-0 m-0">{task.partyCode}</h5>
              </div>
              <div className="w-3/5 h-full overflow-hidden flex flex-col justify-center items-center border border-gray-500 rounded-md">
                <p className="p-0 m-0 text-xs">qualitycode</p>
                <h5 className="p-0 m-0 overflow-hidden">{task.qualityCode}</h5>
              </div>
            </div>
            <div className="h-8 w-52 mb-1 flex flex-row justify-between gap-2">
              <div className="w-1/3 h-full overflow-hidden flex flex-col justify-center items-center border border-gray-500 rounded-md">
                <p className="p-0 m-0 text-xs">taka's</p>
                <h4 className="p-0 m-0">
                  {task.status.toLowerCase() === "request"
                    ? task.takaList
                    : task.takaList?.split(",").length}
                </h4>
              </div>
              <div className="w-1/3 h-full overflow-hidden flex flex-col justify-center items-center border border-gray-500 rounded-md">
                <p className="p-0 m-0 text-xs">mtr</p>
                <h4 className="p-0 m-0">
                  {task.mtr === undefined || task.mtr === null ? "--" : task.mtr.toFixed(2)}
                </h4>
              </div>
              <div className="w-1/3 h-full overflow-hidden flex flex-col justify-center items-center border border-gray-500 rounded-md">
                <p className="p-0 m-0 text-xs">wt</p>
                <h4 className="p-0 m-0">
                  {task.wt === undefined || task.wt === null ? "--" : task.wt.toFixed(2)}
                </h4>
              </div>
            </div>
            <div className="flex flex-row h-8 w-52 justify-between mb-1 text-xl gap-2">
              <div className="w-3/5 h-full overflow-hidden flex justify-center items-center border border-gray-500 rounded-md">
                <p>
                  {task.fabricTo}
                </p>
              </div>
              <div className="w-2/5 h-full overflow-hidden flex justify-center items-center border border-gray-500 rounded-md">
                <p>
                  {task.toMc}
                </p>
              </div>
            </div>
            <div className="flex h-8 w-52 justify-center items-center gap-2 border border-gray-500 rounded-md text-xl">
              <p>
                {task.status.toUpperCase()}
              </p>
            </div>
            <div className="flex flex-row h-8 w-52 justify-between mb-1 text-xl gap-2">
              <div className="w-1/2 h-full overflow-hidden flex justify-center items-center border border-gray-500 rounded-md">
                <h3>{task.labNo ?? "--"}</h3>
              </div>
              <div
                className={`w-1/2 h-full bg-[${task.hexCode}] overflow-hidden flex justify-center items-center border border-gray-500 rounded-md`}
              ></div>
            </div>
          </>
        )}
      </div>
      <div>
        {isModalVisible && (
          <JetPopupModal
            isModalVisible={isModalVisible}
            setIsModalVisible={setIsModalVisible}
            task={task}
            index={index}
          />
        )}
      </div>
    </div>
  );
};

export default SortableTaskStatic;
