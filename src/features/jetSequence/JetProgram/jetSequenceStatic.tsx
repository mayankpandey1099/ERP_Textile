/* eslint-disable @typescript-eslint/explicit-function-return-type */
import "../JetSequence.css";
import React, { useCallback, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  type Task,
  fetchJetsStart,
  fullScreen,
  clearJetSequence,
} from "../slice";
import { Table, Button } from "antd";
import { type RootState } from "../../../redux/store";
import { LuMaximize } from "react-icons/lu";
import { MdOutlineMinimize, MdRefresh } from "react-icons/md";
import SortableTaskStatic from "./SortableTaskStatic";
import { AiOutlinePlusCircle } from "react-icons/ai";
import PlnRequestModal from "../PlnRequestModal";

export type JetTasks = Record<string, Task[]>;

const JetSequenceStatic: React.FC = () => {
  const dispatch = useDispatch();
  const {
    jetSequence,
    updataJetSequence,
  }: {
    jetSequence: JetTasks[];
    updataJetSequence: [];
  } = useSelector((state: RootState) => state.jets);
  const [jets, setJets] = useState<JetTasks[]>([]);
  const [isFullscreen, setIsFullscreen] = useState(true);
  const [showFullCard, setShowFullCard] = useState(true);
  const [isModalVisible, setIsModalVisible] = useState(false);

  const handleFullscreenToggle = () => {
    setIsFullscreen((prevState) => !prevState);
  };

  const handleEsc = useCallback((event: KeyboardEvent) => {
    if (event.key === "Escape") {
      setIsFullscreen(false);
    }
  }, []);

  useEffect(() => {
    if (isFullscreen) {
      window.addEventListener("keydown", handleEsc);
    }
    return () => {
      window.removeEventListener("keydown", handleEsc);
    };
  }, [isFullscreen, handleEsc]);

  const fetchData = useCallback(() => {
    dispatch(clearJetSequence());
    dispatch(fetchJetsStart());
  }, [dispatch]);

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 300000);
    return () => {
      clearInterval(interval);
    };
  }, [fetchData]);

  useEffect(() => {
    dispatch(fullScreen(isFullscreen));
  }, [isFullscreen]);

  useEffect(() => {
    dispatch(fetchJetsStart());
  }, [updataJetSequence]);

  useEffect(() => {
    if (jetSequence !== null && jetSequence !== undefined) {
      setJets(() => jetSequence);
    }
  }, [jetSequence]);

  const handleNewRequest = useCallback(() => {
    setIsModalVisible(true);
  }, []);

  const columns = [
    {
      title: <h2>Jet</h2>,
      dataIndex: "jetKey",
      key: "jetKey",
      width: "10%",
      render: (text: string) => <h2>{text}</h2>,
    },
    {
      title: (
        <div className="flex flex-row text-center justify-between px-5">
          <h2>Preference</h2>
          <div className="flex gap-2.5 justify-center items-center">
            <Button
              onClick={fetchData}
              icon={<MdRefresh className="text-xl" />}
            />
            <Button
              className=".table-min-max"
              onClick={() => {
                setShowFullCard(!showFullCard);
              }}
              icon={
                showFullCard ? (
                  <MdOutlineMinimize className="text-xl" />
                ) : (
                  <LuMaximize className="text-xl" />
                )
              }
            />
            <Button onClick={handleFullscreenToggle}>
              {isFullscreen ? "Exit Fullscreen" : "Fullscreen"}
            </Button>
          </div>
        </div>
      ),
      dataIndex: "tasks",
      key: "tasks",
      width: 1200,
      render: (tasks: Task[]) => (
        <div className="flex column items-center">
          {tasks.map((task, i) => (
            <SortableTaskStatic
              key={task.preference}
              id={task.preference}
              task={task}
              index={i}
              showCard={showFullCard}
            />
          ))}
        </div>
      ),
    },
    {
      title: "Action",
      key: "operation",
      dataIndex: "operation",
      width: 100,
      render: () => (
        <AiOutlinePlusCircle
          className="text-40px"   
          onClick={handleNewRequest}
        />
      ),
    },
  ];

  const dataSource = jets.map((jet, index) => {
    const jetKey = Object.keys(jet)[0];
    const tasks = jet[jetKey];
    return {
      key: index,
      jetKey,
      tasks,
    };
  });

  return (
    <div>
      <div className={isFullscreen ? "fullscreen-table" : ""}>
        <div className={isFullscreen ? "FullSrceenApp" : "App"}>
          <div className="jet-table-container">
            <Table
              columns={columns}
              dataSource={dataSource}
              pagination={false}
              bordered
              scroll={{ x: 1200 }}
            />
          </div>
        </div>
      </div>
      <div>
        {isModalVisible && (
          <PlnRequestModal
            isModalVisible={isModalVisible}
            setIsModalVisible={setIsModalVisible}
          />
        )}
      </div>
    </div>
  );
};

export default JetSequenceStatic;
