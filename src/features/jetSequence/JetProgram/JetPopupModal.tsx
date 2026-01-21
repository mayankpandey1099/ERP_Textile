/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable array-callback-return */
/* eslint-disable @typescript-eslint/no-unsafe-argument */
import React, { useEffect, useRef, useState } from "react";
import { Button, Input, Modal, Select } from "antd";
import {
  type Task,
  fetchShadeNoStart,
  updateJetsStart,
  fetchDeleteRequestStart,
  fetchJetsStart,
  ApiStatus,
  clearShadeStatus,
} from "../slice";
import { useAppDispatch, useAppSelector } from "../../../redux/hooks";
import { type JetTasks } from "./jetSequenceStatic";
import { type RootState } from "../../../redux/store";
import { ExclamationCircleFilled, PlusOutlined } from "@ant-design/icons";
import ColorShadeModal from "./ColorShadeModal";

const { confirm } = Modal;

const { Option } = Select;

interface JetModalProps {
  isModalVisible: boolean;
  setIsModalVisible: (visible: boolean) => void;
  task: Task;
  index: number;
}

const JetPopupModal: React.FC<JetModalProps> = ({
  isModalVisible,
  setIsModalVisible,
  task,
  index
}) => {
  console.log('index' , index)
  const dispatch = useAppDispatch();
  const initialWeight = task.totalWeight;
  const [formData, setFormData] = useState<Task>(task);
  const initialFormData = useRef<Task>(task);
  const [preferenceLength, setPreferenceLength] = useState<number>(0);
  const [weight, setWeight] = useState<number>(100);
  const [isShadeModalVisible, setIsShadeModalVisible] = useState(false);
  const {
    shadeNos,
    jetSequence,
    status,
  }: {
    shadeNos: any;
    jetSequence: JetTasks[];
    status: ApiStatus;
  } = useAppSelector((state: RootState) => state.jets);

  const handleChange = (e: { target: { name: any; value: any } }): any => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };
  console.log(index);
  useEffect(() => {
    if (status === ApiStatus.success) {
      setIsModalVisible(false);
      dispatch(fetchJetsStart());
    }
    dispatch(clearShadeStatus());
  }, [status]);

  const openShadePopup = (): any => {
    setIsShadeModalVisible(!isShadeModalVisible);
  };

  useEffect(() => {
    const fromJet: any = jetSequence.find(
      (j) => j[`${task.fabricTo}-${task.toMc}`],
    );
    if (fromJet !== null || fromJet !== undefined) {
      const length: number = fromJet[`${task.fabricTo}-${task.toMc}`].length;
      setPreferenceLength(length);
    }
    dispatch(fetchShadeNoStart());
  }, [dispatch]);

  const moveArrayElementBetweenJet = (
    arr: any,
    fromIndex: number,
    toIndex: number,
    toArray: any,
  ): Task[] => {
    let array = [...arr];
    toArray = [...toArray];

    const [element] = array.splice(fromIndex, 1);
    const updatedElement = { ...element, ...formData };
    const adjustedToIndex =
      toIndex >= toArray.length ? toArray.length : toIndex;
    toArray.splice(adjustedToIndex, 0, updatedElement);

    array = updatePreferenceSequence(array);
    toArray = updatePreferenceSequence(toArray);
    return [...array, ...toArray];
  };

  const moveArrayElementInsideJet = (
    arr: Task[],
    fromIndex: number,
    toIndex: number,
  ): Task[] => {
    let array = [...arr];
    const [element] = array.splice(fromIndex, 1);
    const updatedElement = { ...element, ...formData };
    const adjustedToIndex = toIndex >= array.length ? array.length : toIndex;
    array.splice(adjustedToIndex, 0, updatedElement);
    array = updatePreferenceSequence(array);
    return array;
  };

  const updatePreferenceSequence = (data: Task[]): Task[] => {
    const startItems = data
      .filter((item) => item.status.toLowerCase() === "start")
      .map((item) => ({ ...item }));
    const availableItems = data
      .filter((item) => item.status.toLowerCase() === "available")
      .map((item) => ({ ...item }));
    const requestItems = data
      .filter((item) => item.status.toLowerCase() === "request")
      .map((item) => ({ ...item }));

    const sortedData: Task[] = [];
    sortedData.push(...startItems);
    sortedData.push(...availableItems);
    sortedData.push(...requestItems);

    sortedData.forEach((item, index) => {
      item.preference = index + 1;
    });

    return sortedData;
  };

  const onFinish = (): any => {
    if (JSON.stringify(initialFormData.current) !== JSON.stringify(formData)) {
      const fromJet = jetSequence.find(
        (j) => j[`${task.fabricTo}-${task.toMc}`],
      );
      let updateprefernceData: Task[] = [];

      if (fromJet != null) {
        if (task.toMc === formData.toMc) {
          if (task.preference === formData.preference) {
            Object.entries(fromJet).forEach(([_key, data]) => {
              const newData = moveArrayElementInsideJet(
                data,
                task.preference - 1,
                task.preference - 1,
              );
              updateprefernceData.push(...newData);
            });
          } else {
            Object.entries(fromJet).forEach(([_key, data]) => {
              const newData = moveArrayElementInsideJet(
                data,
                task.preference - 1,
                formData.preference - 1,
              );
              updateprefernceData.push(...newData);
            });
          }
          updateprefernceData = updatePreferenceSequence(updateprefernceData);
        } else {
          let toJet: any = null;
          try {
            toJet = jetSequence.find(
              (j) => j[`${task.fabricTo}-${formData.toMc}`],
            );

            if (toJet !== null || toJet !== undefined) {
              if (task.preference === formData.preference) {
                let fromJetArray;
                Object.entries(fromJet).map(([_key, data]) => {
                  fromJetArray = data;
                });
                let toJetArray;
                Object.entries(toJet).map(([_key, data]) => {
                  toJetArray = data;
                });
                const newData = moveArrayElementBetweenJet(
                  fromJetArray,
                  task.preference - 1,
                  10,
                  toJetArray,
                );
                updateprefernceData.push(...newData);
              } else {
                let fromJetArray;
                Object.entries(fromJet).map(([_key, data]) => {
                  fromJetArray = data;
                });
                let toJetArray;
                Object.entries(toJet).map(([_key, data]) => {
                  toJetArray = data;
                });
                const newData = moveArrayElementBetweenJet(
                  fromJetArray,
                  task.preference - 1,
                  formData.preference - 1,
                  toJetArray,
                );
                updateprefernceData.push(...newData);
              }
            }
          } catch (e) {
            let fromJetArray;
            Object.entries(fromJet).map(([_key, data]) => {
              fromJetArray = data;
            });
            const newData = moveArrayElementBetweenJet(
              fromJetArray,
              task.preference - 1,
              10,
              [],
            );
            updateprefernceData.push(...newData);
          }
        }
      }
      setIsModalVisible(false);
      dispatch(updateJetsStart(updateprefernceData));
    } else {
      setIsModalVisible(false);
    }
  };

  const filterOption = (
    input: string,
    option?: { label: string; value: string },
  ): any => (option?.label ?? "").toLowerCase().includes(input.toLowerCase());

  const ShadeNoHandler = (selectedValues: any): any => {
    setFormData({
      ...formData,
      shadeNo: selectedValues,
    });
  };

  const incrementWeight = (percentage: number): any => {
    setWeight((prevWeight) => {
      const newWeight = prevWeight + initialWeight * (percentage / 100);
      const maxWeight = initialWeight * 1.15;
      return newWeight > maxWeight ? maxWeight : newWeight;
    });
  };

  const decrementWeight = (percentage: number): any => {
    setWeight((prevWeight) => {
      const newWeight = prevWeight - initialWeight * (percentage / 100);
      const minWeight = initialWeight * 0.85;
      return newWeight < minWeight ? minWeight : newWeight;
    });
  };

  const showDeleteConfirm = (): any => {
    confirm({
      title: "Are you sure delete this request?",
      icon: <ExclamationCircleFilled />,
      okText: "Yes",
      okType: "danger",
      cancelText: "No",
      onOk() {
        dispatch(fetchDeleteRequestStart(task.id) as any);
        setIsModalVisible(false);
        dispatch(fetchJetsStart());
      },
      onCancel() {
        console.log("Cancel");
      },
    });
  };

  return (
    <Modal
      className="mt-[-50px]"
      title="shadeNo"
      open={isModalVisible}
      onOk={onFinish}
      onCancel={() => {
        setIsModalVisible(false);
      }}
    >
      <div>
        <div
          className="p-2.5 w-[326px] m-auto rounded-md h-[500px]"
        >
          {formData.pid === null && (
            <div
              className="p-2.5 w-[326px] rounded-md flex justify-between"
            >
              <p></p>
              <Button onClick={showDeleteConfirm} type="dashed">
                Delete
              </Button>
            </div>
          )}
          <div
            className={`task-sections task-sections-center ${
              task.isPriority
                ? 'bg-red-500' // red background for priority
                : task.status === 'request'
                ? 'bg-[#5ab0ff]' // blue for request
                : task.status === 'available'
                ? 'bg-[#00c304]' // green for available
                : 'bg-[#e4de3f]' // yellow for other statuses
            } h-[43px] flex justify-between`}
          >
            <div
              className="w-full h-full"
            >
              <h1
                className="mt-0.5"
              >
                {task.pid === null ? `R-${task.id}` : task.pid}
              </h1>
            </div>
          </div>
          <div
            className="task-sections task-sections-center h-10 mt-1"
          >
            <div className="w-[80%]">
              <h2
                className="mt-5px overflow-hidden"
              >
                lotNo: {task.lotNo}
              </h2>
            </div>
          </div>
          <div
            className="mt-5px h-[45px] flex justify-between flex-row"
          >
            <div
              className="task-sections task-sections-center w-1/3 h-12"
            >
              <p
                className="p-0 m-0 text-base"
              >{`partycode`}</p>
              <h3 className="p-0 m-[-4px]">{task.partyCode}</h3>
            </div>
            <div
              className="task-sections task-sections-center w-2/3 h-12"
            >
              <p
                className="p-0 m-0 text-base"
              >{`qualitycode`}</p>
              <h3 className="p-0 m-[-4px] overflow-hidden">
                {task.qualityCode}
              </h3>
            </div>
          </div>
          <div
            className="h-[45px] mt-5 flex justify-between flex-row"
          >
            <div className="task-sections task-sections-center task-sections-meter">
              <p
                className="p-0 m-0 text-14px"
              >{`taka's`}</p>
              <h3 className="p-0 m-0 mt-[-2px]">
                {task.takaList?.split(",").length}
              </h3>
            </div>
            <div className="task-sections task-sections-center task-sections-meter">
              <p className="p-0 m-0 text-14px">mtr</p>
              <h3 className="p-0 m-0 mt-[-2px]">
                {task.mtr === undefined || task.mtr === null
                  ? "--"
                  : task.mtr.toFixed(2)}
              </h3>
            </div>
            <div className="task-sections task-sections-center task-sections-meter">
              <p className="p-0 m-0 text-14px">wt</p>
              <h3 className="p-0 m-0 mt-[-2px]">
                {task.wt === undefined || task.wt === null
                  ? "--"
                  : task.wt.toFixed(2)}
              </h3>
            </div>
          </div>

          <div
            className="flex flex-row mt-5 h-40px justify-between"
          >
            <div className="w-3/5">
              <select
                name="frabicTo"
                value={formData.fabricTo}
                onChange={handleChange}
                className="task-sections-center w-full h-full text-xl font-bold bg-transparent"
              >
                <option value="">Select Machine</option>
                <option value="Jet">Jet</option>
              </select>
            </div>
            <div className="w-2/7">
              <select
                className="task-sections-center w-full h-full text-xl font-bold bg-transparent"
                name="toMc"
                value={formData.toMc}
                onChange={handleChange}
              >
                <option value="">Select Machine No</option>
                {Array.from({ length: 26 }, (_, i) => (
                  <option key={i + 1} value={i + 1}>
                    {i + 1}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div
            className="task-sections task-sections-center mt-1 h-10"
          >
            <select
              className="task-sections-center w-full h-full text-xl font-bold bg-transparent"
              name="status"
              value={formData.isPriority ? "priority" : `${formData.status}`}
              onChange={handleChange}
            >
              <option value="">{formData.status}</option>
              <option value="none">none</option>
              <option value="priority">priority</option>
            </select>
          </div>
          <div
            className="task-sections task-sections-center p-2 mt-1"
          >
            <div
              className="h-10 flex justify-between flex-row"
            >
              <h2  className="p-0 m-0">{`Preference:  `}</h2>
              <div
                className="rounded-lg text-center w-[58%] h-full text-xl"
              >
                <select
                  className="task-sections-center w-full h-[90%] text-2xl font-bold bg-transparent"
                  name="preference"
                  value={formData.preference}
                  onChange={handleChange}
                >
                  {Array.from({ length: preferenceLength }, (_, i) => (
                    <option key={i + 1} value={i + 1}>
                      {i + 1}
                    </option>
                  ))}
                  <option value="10">last</option>
                </select>
              </div>
            </div>
            <div
              className="h-10 mt-1 flex justify-between flex-row"
            >
              <h2  className="p-0 m-0">ShadeNo:</h2>
              <div
                className="rounded-lg text-center w-[58%] h-full flex flex-row justify-between text-lg"
              >
                <Select
                  className="task-sections-center w-4/5 h-9/10 text-xl font-bold bg-transparent"
                  showSearch
                  placeholder="Select an option"
                  optionFilterProp="children"
                  filterOption={filterOption}
                  onChange={ShadeNoHandler}
                  value={formData.shadeNo}
                >
                  {shadeNos.map((option: any) => (
                    <Option key={option.id} value={option.id}>
                      {option.shadeNo}
                    </Option>
                  ))}
                </Select>
                <Button
                  icon={<PlusOutlined />}
                  onClick={() => {
                    openShadePopup();
                  }}
                ></Button>
              </div>
            </div>
            <div
              className="w-[80%] h-[90%] text-xl font-bold bg-transparent"
            >
              <h2 className="m-0 p-0"> Weight:</h2>
              <div>
                <Button
                  onClick={() => decrementWeight(1)}
                  disabled={weight <= initialWeight * 0.85}
                  className="p-0 m-0 w-10 font-bold"
                >
                  -1%
                </Button>
                <Input
                  type="number"
                  value={formData.totalWeight}
                  name="totalWeight"
                  onChange={handleChange}
                  className="w-full text-center"
                />
                <Button
                  onClick={() => incrementWeight(1)}
                  disabled={weight >= initialWeight * 1.15}
                  className="p-0 m-0 w-10 font-bold"
                >
                  +1%
                </Button>
              </div>
            </div>
          </div>
        </div>
        <div>
          {isShadeModalVisible && (
            <ColorShadeModal
              isShadeModalVisible={isShadeModalVisible}
              setIsShadeModalVisible={setIsShadeModalVisible}
              setIsModalVisible={setIsModalVisible}
              task={task}
            />
          )}
        </div>
      </div>
    </Modal>
  );
};

export default JetPopupModal;
