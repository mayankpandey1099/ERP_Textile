/* eslint-disable @typescript-eslint/strict-boolean-expressions */
import "./JetSequence.css";
import {
  DndContext,
  MouseSensor,
  type SensorDescriptor,
  TouchSensor,
  closestCorners,
  useSensor,
  type PointerSensorOptions,
  type TouchSensorOptions,
} from "@dnd-kit/core";
import React, { useEffect, useState } from "react";
import {
  arrayMove,
  SortableContext,
  horizontalListSortingStrategy,
} from "@dnd-kit/sortable";
import { useDispatch, useSelector } from "react-redux";
import {
  type Task,
  fetchJetsStart,
  fullScreen,
  updateJetsStart,
} from "./slice";
import { type RootState } from "../../redux/store";
import { LuMaximize } from "react-icons/lu";
import { MdOutlineMinimize } from "react-icons/md";
import SortableTask from "./SortableTask";
import LabNoModal from "./LabNoModal";

export type JetTasks = Record<string, Task[]>;

const JetSequence: React.FC = () => {
  const dispatch = useDispatch();
  const {
    jetSequence,
    updataJetSequence,
  }: {
    jetSequence: JetTasks[];
    updataJetSequence: [];
  } = useSelector((state: RootState) => state.jets);
  const [jets, setJets] = useState<JetTasks[]>([]);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showFullCard, setShowFullCard] = useState(true);
  const [isModalVisible, setIsModalVisible] = useState(false);
  // eslint-disable-next-line @typescript-eslint/explicit-function-return-type
  const handleFullscreenToggle = () => {
    setIsFullscreen((prevState) => !prevState);
  };

  const fetchData = (): any => {
    dispatch(fetchJetsStart());
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 300000);
    return () => {
      clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    dispatch(fullScreen(isFullscreen));
  }, [isFullscreen]);

  useEffect(() => {
    dispatch(fetchJetsStart());
  }, [updataJetSequence]);

  useEffect(() => {
    if (jetSequence !== null && jetSequence !== undefined) {
      setJets(jetSequence);
    }
  }, [jetSequence]);

  const getTaskPos = (tasks: Task[], preference: number): number =>
    tasks.findIndex((task) => task.preference === preference);

  const handleDragEnd = (event: any, jetKey: string): any => {
    const { active, over } = event;

    if (!over || active.id === over.id) return;

    setJets((jets) =>
      jets.map((jet) => {
        console.log(jet);
        // eslint-disable-next-line @typescript-eslint/strict-boolean-expressions
        if (jet[jetKey]) {
          const tasks = jet[jetKey];
          console.log("tasks: ", tasks);
          const originalPos = getTaskPos(tasks, active.id as number);
          const newPos = getTaskPos(tasks, over.id as number);
          const newTasks = arrayMove(tasks, originalPos, newPos);
          console.log("newTasks: ", newTasks);
          const newData = updatePreference(newTasks);
          dispatch(updateJetsStart(newData));
          return { ...jet, [jetKey]: newData };
        }
        return jet;
      }),
    );
  };

  const updatePreference = (data: Task[]): Task[] => {
    const startItems = data
      .filter((item) => item.status === "start")
      .map((item) => ({ ...item }));
    const availableItems = data
      .filter((item) => item.status === "available")
      .map((item) => ({ ...item }));
    const requestItems = data
      .filter((item) => item.status === "request")
      .map((item) => ({ ...item }));

    startItems.sort((a, b) => a.preference - b.preference);

    const sortedData: Task[] = [
      ...startItems,
      ...availableItems,
      ...requestItems,
    ];

    sortedData.forEach((item, index) => {
      item.preference = index + 1;
    });

    return sortedData;
  };

  const handleMachineNoChange = (
    taskId: number,
    toMachine: string,
    fabricTo: string,
    _index: number,
    machine: string,
    value: string,
  ): any => {
    const newMachineNo = value;
    const fromJet = jets.find((j) => j[`${fabricTo}-${toMachine}`]);
    const toJet = jets.find((j) => j[`${fabricTo}-${newMachineNo}`]);
    let fromJetData: Task[] = [];
    let toJetData: Task[] = [];

    if (fromJet) {
      // eslint-disable-next-line array-callback-return
      Object.entries(fromJet).flatMap(([_key, data]): any => {
        fromJetData = data
          .filter((item) => item.id !== taskId)
          .map((item) => ({ ...item }));
        toJetData = data
          .filter((item) => item.id === taskId)
          .map((item) => ({ ...item, toMc: newMachineNo, fabricTo: machine }));
      });
    }
    if (toJet) {
      // eslint-disable-next-line array-callback-return
      Object.entries(toJet).flatMap(([_key, data]): any => {
        const taskData = data.map((item) => ({ ...item }));
        toJetData = [...toJetData, ...taskData];
      });
    }
    let updateprefernceData = [];
    fromJetData = updatePreference(fromJetData);
    toJetData = updatePreference(toJetData);
    updateprefernceData = [...fromJetData, ...toJetData];
    dispatch(updateJetsStart(updateprefernceData));
  };

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const handleStatusChange = (
    taskId: number,
    toMachine: string,
    fabricTo: string,
    value: string,
  ): any => {
    const isPriority = value === "priority";
    const fromJet = jets.find((j) => j[`${fabricTo}-${toMachine}`]);
    let fromJetData: Task[] = [];
    let toJetData: Task[] = [];

    if (fromJet) {
      // eslint-disable-next-line array-callback-return
      Object.entries(fromJet).flatMap(([_key, data]): any => {
        fromJetData = data
          .filter((item) => item.id === taskId)
          .map((item) => ({ ...item, isPriority }));
        toJetData = data
          .filter((item) => item.id !== taskId)
          .map((item) => ({ ...item }));
      });
    }

    const updateprefernceData = [...fromJetData, ...toJetData];
    fromJetData = updatePreference(updateprefernceData);
    dispatch(updateJetsStart(fromJetData));
  };

  const mouseSensorOptions: PointerSensorOptions = {
    /* specify options for MouseSensor */
  };
  const touchSensorOptions: TouchSensorOptions = {
    /* specify options for TouchSensor */
  };

  const mouseSensorDescriptor: SensorDescriptor<PointerSensorOptions> =
    useSensor(MouseSensor, mouseSensorOptions);
  const touchSensorDescriptor: SensorDescriptor<TouchSensorOptions> = useSensor(
    TouchSensor,
    touchSensorOptions,
  );

  const sensors: Array<SensorDescriptor<any>> = [
    mouseSensorDescriptor,
    touchSensorDescriptor,
  ];
  return (
    <div>
      <div className={isFullscreen ? "fullscreen-table" : ""}>
        <div className={isFullscreen ? "FullSrceenApp" : "App"}>
          <div className="jet-table-container">
            <table className="table">
              <thead>
                <tr>
                  <th
                    className="w-[10%]"
                  >
                    <h2>Jet</h2>
                  </th>
                  <th
                    className="w-[83%]"
                  >
                    <div className="flex flex-row text-center justify-between px-5">
                      <h2>Preference</h2>
                      <div className="flex gap-2.5 justify-center items-center">
                        <button
                          onClick={() => {
                            setIsModalVisible(!isModalVisible);
                          }}
                        >
                          Add LabNo
                        </button>
                        <button
                          className=".table-min-max"
                          onClick={() => {
                            setShowFullCard(!showFullCard);
                          }}
                        >
                          {!showFullCard ? (
                            <LuMaximize className="text-15px" />
                          ) : (
                            <MdOutlineMinimize className="text-15px" />
                          )}
                        </button>
                      </div>
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody>
                {jets.map((jet, index) => {
                  const jetKey = Object.keys(jet)[0];
                  const tasks = jet[jetKey];
                  return (
                    <tr key={index}>
                      <td>
                        <h2>{jetKey}</h2>
                      </td>
                      <td>
                        <div className="column">
                          <DndContext
                            sensors={sensors}
                            onDragEnd={(event: any) => {
                              handleDragEnd(event, jetKey);
                            }}
                            collisionDetection={closestCorners}
                          >
                            <SortableContext
                              items={tasks.map((task) => task.preference)}
                              strategy={horizontalListSortingStrategy}
                            >
                              {tasks.map((task, i) => (
                                <SortableTask
                                  key={task.preference}
                                  id={task.preference}
                                  task={task}
                                  index={i}
                                  onMachineNoChange={handleMachineNoChange}
                                  onStatusChange={handleStatusChange}
                                  showCard={showFullCard}
                                />
                              ))}
                            </SortableContext>
                          </DndContext>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
        <button onClick={handleFullscreenToggle}>
          {isFullscreen ? "Exit Fullscreen" : "Fullscreen"}
        </button>
      </div>
      <div>
        {isModalVisible && (
          <LabNoModal
            setIsModalVisible={setIsModalVisible}
            jetSequence={jetSequence}
          />
        )}
      </div>
    </div>
  );
};

export default JetSequence;
