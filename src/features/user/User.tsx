// eslint-disable-next-line @typescript-eslint/consistent-type-imports
import React, { KeyboardEvent, ChangeEvent, useEffect, useState } from 'react'
import {
  Form,
  Input,
  Row,
  Col,
  Button,
  Space,
  Checkbox,
  Table,
  Select,
} from 'antd'
import './user.css'

import { useAppDispatch, useAppSelector } from '../../redux/hooks'
import {
  getEmployeeVerifyFalse,
  getpermisionNameNull,
} from './slice'

import { createUserAsync, getEmployeeIdAsync, permissionNameActionAsync, permissionNameByIdActionAsync } from './userAction'
import { getMasterAsync } from '../party/PartyAction'

const { Option } = Select

const columns = [
  {
    title: 'Forms',
    dataIndex: 'forms',
    key: 'forms',
  },
  {
    title: 'Select All',
    dataIndex: 'selectAll',
    key: 'selectAll',
  },
  {
    title: 'View',
    dataIndex: 'view',
    key: 'view',
  },
  {
    title: 'Add',
    dataIndex: 'add',
    key: 'add',
  },
  {
    title: 'Edit',
    dataIndex: 'edit',
    key: 'edit',
  },
  {
    title: 'Delete',
    dataIndex: 'delete',
    key: 'delete',
  },
  {
    title: 'View All',
    dataIndex: 'viewAll',
    key: 'viewAll',
  },
  {
    title: 'Add All',
    dataIndex: 'addAll',
    key: 'addAll',
  },
  {
    title: 'Edit All',
    dataIndex: 'editAll',
    key: 'editAll',
  },
  {
    title: 'Delete All',
    dataIndex: 'deleteAll',
    key: 'deleteAll',
  },
]

const formsData = [
  {
    name: 'Party',
    permissions: '00000000',
    shortName: 'pa',
  },
  {
    name: 'Quality',
    permissions: '00000000',
    shortName: 'qu',
  },
  {
    name: 'User',
    permissions: '00000000',
    shortName: 'u',
  },
  {
    name: 'Department',
    permissions: '00000000',
    shortName: 'dep',
  },
  {
    name: 'Greige Inward',
    permissions: '00000000',
    shortName: 'gs',
  },
  {
    name: 'Boiler',
    permissions: '00000000',
    shortName: 'b',
  },
  {
    name: 'Dispatch',
    permissions: '00000000',
    shortName: 'dp',
  },
  {
    name: 'Employee',
    permissions: '00000000',
    shortName: 'emp',
  },
  {
    name: 'Attendance',
    permissions: '00000000',
    shortName: 'atd',
  },
  {
    name: 'Report',
    permissions: '00000000',
    shortName: 'rpt',
  },
  {
    name: 'Pln',
    permissions: '00000000',
    shortName: 'pln',
  },
]

const User: React.FC = () => {
  const [form] = Form.useForm()
  const dispatch = useAppDispatch()
  const [DataSource, setDataSource] = useState<any>([])
  const [groupMasterId, setGroupMasterId] = useState<any[]>([])
  const [FormData, setFormData] = useState<any[]>(formsData)

  const { employeeVerify, isLoading, permisionName, permisionNameById } =
    useAppSelector((state: any) => state.user)
  const { masterData } = useAppSelector((state: any) => state.party)

  useEffect(() => {
    dispatch(getEmployeeVerifyFalse())
  }, [])

  useEffect(() => {
    if (employeeVerify !== null && employeeVerify !== false) {
      dispatch(getMasterAsync())
      dispatch(permissionNameActionAsync())
    }
  }, [employeeVerify])

  useEffect(() => {
    if (permisionNameById !== null) {
      const newValue = [
        {
          name: 'Party',
          permissions: '00000000',
          shortName: 'pa',
        },
        {
          name: 'Quality',
          permissions: '00000000',
          shortName: 'qu',
        },
        {
          name: 'User',
          permissions: '00000000',
          shortName: 'u',
        },
        {
          name: 'Department',
          permissions: '00000000',
          shortName: 'dep',
        },
        {
          name: 'Greige Inward',
          permissions: '00000000',
          shortName: 'gs',
        },
        {
          name: 'Boiler',
          permissions: '00000000',
          shortName: 'b',
        },
        {
          name: 'Dispatch',
          permissions: '00000000',
          shortName: 'dp',
        },
        {
          name: 'Employee',
          permissions: '00000000',
          shortName: 'emp',
        },
        {
          name: 'Attendance',
          permissions: '00000000',
          shortName: 'atd',
        },
        {
          name: 'Report',
          permissions: '00000000',
          shortName: 'rpt',
        },
        {
          name: 'Pln',
          permissions: '00000000',
          shortName: 'pln',
        },
      ]
      for (const form of newValue) {
        const permissionKey = form.shortName
        if (
          Object.prototype.hasOwnProperty.call(permisionNameById, permissionKey)
        ) {
          const binaryPermission = permisionNameById[permissionKey]
          if (binaryPermission !== null) {
            const binaryString = binaryPermission.toString(2).padStart(8, '0')
            form.permissions = binaryString
          } else {
            form.permissions = '00000000'
          }
        }
      }
      setFormData(newValue)
    }
  }, [permisionNameById])

  const getPermissionOutSide = (name: string): number => {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    const formDataItem = FormData.find((item: any) => item.name === name)
    const permissions = formDataItem?.permissions ?? '0'
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    return parseInt(permissions, 2)
  }
  const permissionsOuterObject = {
    pa: getPermissionOutSide('Party'),
    qu: getPermissionOutSide('Quality'),
    u: getPermissionOutSide('User'),
    dep: getPermissionOutSide('Department'),
    gs: getPermissionOutSide('Greige Inward'),
    b: getPermissionOutSide('Boiler'),
    dp: getPermissionOutSide('Dispatch'),
    emp: getPermissionOutSide('Employee'),
    atd: getPermissionOutSide('Attendance'),
    rpt: getPermissionOutSide('Report'),
    pln: getPermissionOutSide('Pln'),
  }

  const compareObjects = (obj1: any, obj2: any): any => {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    const commonKeys = Object.keys(obj1).filter((key) =>
      // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
      Object.keys(obj2).includes(key)
    )
    const areEqual = commonKeys.every((key) => obj1[key] === obj2[key])
    return areEqual
  }
  const result = compareObjects(permisionNameById, permissionsOuterObject)

  const onFinish = (values: any): void => {
    if (employeeVerify !== null && employeeVerify !== false) {
      const getPermission = (name: string): number => {
        // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
        const formDataItem = FormData.find((item: any) => item.name === name)
        const permissions = formDataItem?.permissions ?? '0'
        // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
        return parseInt(permissions, 2)
      }
      const permission = {
        name: result === true ? null : values.selectName,
        pa: getPermission('Party'),
        qu: getPermission('Quality'),
        u: getPermission('User'),
        dep: getPermission('Department '),
        gs: getPermission('Greige Inward'),
        b: getPermission('Boiler'),
        dp: getPermission('Dispatch'),
        emp: getPermission('Employee'),
        atd: getPermission('Attendance'),
        rpt: getPermission('Report'),
        pln: getPermission('Pln'),
      }
      const group = JSON.stringify(groupMasterId)
      const data: any = {
        userName: values.userName,
        password: values.password,
        empId: values.empId,
        group,
        userPermission: permission,
      }
      dispatch(createUserAsync(data))
    } else {
      dispatch(getEmployeeIdAsync(values.empId))
    }
  }

  useEffect(() => {
    updateTable()
  }, [FormData])

  const updateTable = (): void => {
    const dataSourceCopy = FormData.map((form: any, index: number) => {
      return {
        key: `form-${index}`,
        forms: form.name,
        selectAll: (
          <input
            className="user-checkbox"
            type="checkbox"
            id={`all-${index}`}
            onChange={(e: ChangeEvent<HTMLInputElement>) => {
              selectAllChange(e, index)
            }}
            // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
            checked={
              // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
              (parseInt(form?.permissions[0]) !== 0 &&
                // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
                parseInt(form?.permissions[1]) !== 0 &&
                // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
                parseInt(form?.permissions[2]) !== 0 &&
                // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
                parseInt(form?.permissions[3]) !== 0 &&
                // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
                parseInt(form?.permissions[4]) !== 0 &&
                // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
                parseInt(form?.permissions[5]) !== 0 &&
                // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
                parseInt(form?.permissions[6]) !== 0 &&
                // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
                parseInt(form?.permissions[7]) !== 0 &&
                true) ||
              false
            }
          />
        ),
        view: (
          <input
            className="user-checkbox"
            type="checkbox"
            id={`vvew-${index}`}
            onChange={(e: ChangeEvent<HTMLInputElement>) => {
              checkChange(e, index)
            }}
            // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
            checked={parseInt(form?.permissions[0]) !== 0}
          />
        ),
        add: (
          <input
            className="user-checkbox"
            type="checkbox"
            id={`aad-${index}`}
            onChange={(e: ChangeEvent<HTMLInputElement>) => {
              checkChange(e, index)
            }}
            // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
            checked={parseInt(form?.permissions[1]) !== 0}
          />
        ),
        edit: (
          <input
            className="user-checkbox"
            type="checkbox"
            id={`eeit-${index}`}
            onChange={(e: ChangeEvent<HTMLInputElement>) => {
              checkChange(e, index)
            }}
            // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
            checked={parseInt(form?.permissions[2]) !== 0}
          />
        ),
        delete: (
          <input
            className="user-checkbox"
            type="checkbox"
            id={`ddlete-${index}`}
            onChange={(e: ChangeEvent<HTMLInputElement>) => {
              checkChange(e, index)
            }}
            // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
            checked={parseInt(form?.permissions[3]) !== 0}
          />
        ),
        viewAll: (
          <input
            className="user-checkbox"
            type="checkbox"
            id={`viewAll-${index}`}
            onChange={(e: ChangeEvent<HTMLInputElement>) => {
              checkChange(e, index)
            }}
            // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
            checked={parseInt(form?.permissions[4]) !== 0}
          />
        ),
        addAll: (
          <input
            className="user-checkbox"
            type="checkbox"
            // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
            id={`addAll-${index}`}
            onChange={(e: ChangeEvent<HTMLInputElement>) => {
              checkChange(e, index)
            }}
            // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
            checked={parseInt(form?.permissions[5]) !== 0}
          />
        ),
        editAll: (
          <input
            className="user-checkbox"
            type="checkbox"
            // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
            id={`editAll-${index}`}
            onChange={(e: ChangeEvent<HTMLInputElement>) => {
              checkChange(e, index)
            }}
            // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
            checked={parseInt(form?.permissions[6]) !== 0}
          />
        ),
        deleteAll: (
          <input
            className="user-checkbox"
            type="checkbox"
            // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
            id={`deleteAll-${index}`}
            onChange={(e: ChangeEvent<HTMLInputElement>) => {
              checkChange(e, index)
            }}
            // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
            checked={parseInt(form?.permissions[7]) !== 0}
          />
        ),
      }
    })
    setDataSource(dataSourceCopy)
  }

  const handleCheckboxChange = (checked: boolean, masterId: number): void => {
    if (checked) {
      setGroupMasterId((prevIds: any) => [...prevIds, masterId])
    } else {
      setGroupMasterId((prevIds: any) =>
        prevIds.filter((id: number) => id !== masterId)
      )
    }
  }

  const selectAllChange = (e: any, index: number): void => {
    const FormDataCopy: any[] = JSON.parse(JSON.stringify(FormData))
    const permissionsCopy = [...FormData[index].permissions]

    if (typeof e.target.checked === 'boolean') {
      ;(document.getElementById(`vvew-${index}`) as HTMLInputElement).checked =
        true
      ;(document.getElementById(`aad-${index}`) as HTMLInputElement).checked =
        true
      ;(document.getElementById(`eeit-${index}`) as HTMLInputElement).checked =
        true
      ;(
        document.getElementById(`ddlete-${index}`) as HTMLInputElement
      ).checked = true
      ;(
        document.getElementById(`viewAll-${index}`) as HTMLInputElement
      ).checked = true
      ;(
        document.getElementById(`addAll-${index}`) as HTMLInputElement
      ).checked = true
      ;(
        document.getElementById(`editAll-${index}`) as HTMLInputElement
      ).checked = true
      ;(
        document.getElementById(`deleteAll-${index}`) as HTMLInputElement
      ).checked = true
      permissionsCopy[0] = '1'
      permissionsCopy[1] = '1'
      permissionsCopy[2] = '1'
      permissionsCopy[3] = '1'
      permissionsCopy[4] = '1'
      permissionsCopy[5] = '1'
      permissionsCopy[6] = '1'
      permissionsCopy[7] = '1'
    } else {
      ;(document.getElementById(`vvew-${index}`) as HTMLInputElement).checked =
        false
      ;(document.getElementById(`aad-${index}`) as HTMLInputElement).checked =
        false
      ;(document.getElementById(`eeit-${index}`) as HTMLInputElement).checked =
        false
      ;(
        document.getElementById(`ddlete-${index}`) as HTMLInputElement
      ).checked = false
      ;(
        document.getElementById(`viewAll-${index}`) as HTMLInputElement
      ).checked = false
      ;(
        document.getElementById(`addAll-${index}`) as HTMLInputElement
      ).checked = false
      ;(
        document.getElementById(`editAll-${index}`) as HTMLInputElement
      ).checked = false
      ;(
        document.getElementById(`deleteAll-${index}`) as HTMLInputElement
      ).checked = false
      permissionsCopy[0] = '0'
      permissionsCopy[1] = '0'
      permissionsCopy[2] = '0'
      permissionsCopy[3] = '0'
      permissionsCopy[4] = '0'
      permissionsCopy[5] = '0'
      permissionsCopy[6] = '0'
      permissionsCopy[7] = '0'
    }

    FormDataCopy[index].permissions = permissionsCopy
      .toString()
      .replace(/,/g, '')
    setFormData(FormDataCopy)
  }

  const checkChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    index: number
  ): void => {
    const FormDataCopy: any[] = JSON.parse(JSON.stringify(FormData))
    const permissionsCopy = [...FormData[index].permissions]
    if (
      typeof e.target.checked === 'boolean' &&
      typeof e.target.id === 'string'
    ) {
      if (e.target.id.includes('view')) {
        permissionsCopy[0] = e.target.checked ? '1' : '0'
      } else if (e.target.id.includes('add')) {
        permissionsCopy[1] = e.target.checked ? '1' : '0'
      } else if (e.target.id.includes('edit')) {
        permissionsCopy[2] = e.target.checked ? '1' : '0'
      } else if (e.target.id.includes('delete')) {
        permissionsCopy[3] = e.target.checked ? '1' : '0'
      } else if (e.target.id.includes('viewAll')) {
        permissionsCopy[4] = e.target.checked ? '1' : '0'
      } else if (e.target.id.includes('addAll')) {
        permissionsCopy[5] = e.target.checked ? '1' : '0'
      } else if (e.target.id.includes('editAll')) {
        permissionsCopy[6] = e.target.checked ? '1' : '0'
      } else if (e.target.id.includes('deleteAll')) {
        permissionsCopy[7] = e.target.checked ? '1' : '0'
      }
      FormDataCopy[index].permissions = permissionsCopy
        .toString()
        .replace(/,/g, '')
      setFormData(FormDataCopy)
    }
  }

  const handleSelectChange = (selectedValues: any): void => {
    dispatch(permissionNameByIdActionAsync(selectedValues))
  }

  const handleInputEnter = (e: KeyboardEvent<HTMLInputElement>): void => {
    e.preventDefault()
  }

  return (
    <div>
      <Form layout="vertical" form={form} onFinish={onFinish}>
        <Row
          gutter={{ xs: 6, sm: 12, md: 18, lg: 24 }}>
          <Col xs={24} sm={8} md={8} lg={8}>
            <Form.Item
              label="User Name"
              required
              name="userName"
              rules={[{ required: true, message: 'Please input a user name!' }]}
            >
              <Input
                placeholder="User Name"
                onPressEnter={handleInputEnter}
              />
            </Form.Item>
          </Col>

          <Col xs={24} sm={8} md={8} lg={8}>
            <Form.Item
              label="Password"
              required
              name="password"
              rules={[{ required: true, message: 'Please input a password!' }]}
            >
              <Input
                placeholder="Password"
                onPressEnter={handleInputEnter}
              />
            </Form.Item>
          </Col>

          <Col xs={24} sm={8} md={8} lg={8}>
            <Form.Item
              label="Employee Id"
              required
              name="empId"
              rules={[
                { required: true, message: 'Please input a employee id!' },
              ]}
            >
              <Input
                type="text"
                onChange={() => {
                  dispatch(getEmployeeVerifyFalse())
                  dispatch(getpermisionNameNull())
                  // form.setFieldsValue({slectName})
                }}
                placeholder="Employee"
              />
            </Form.Item>
          </Col>
        </Row>

        {employeeVerify > 0 && (
          <div className='txt-base my-3 font-semibold'>
            Master Name
          </div>
        )}
        {employeeVerify > 0 && (
          <Row
            gutter={{ xs: 6, sm: 12, md: 18, lg: 24 }}>
            {masterData.map((item: any, index: number) => {
              return (
                <Col xs={24} sm={8} md={8} lg={2} key={index}>
                  <Form.Item valuePropName="checked">
                    <Checkbox
                      onChange={(e) => {
                        // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
                        handleCheckboxChange(e.target.checked, item.id)
                      }}
                    >
                      {item.masterName}
                    </Checkbox>
                  </Form.Item>
                </Col>
              )
            })}
          </Row>
        )}

        {employeeVerify > 0 && (
          <div className='text-base font-semibold my-2'>
            Select Name
          </div>
        )}

        {employeeVerify > 0 && (
          <Row
            gutter={{ xs: 6, sm: 12, md: 18, lg: 24 }}>
            {result === true ? (
              <Col xs={24} sm={8} md={8} lg={8}>
                <Form.Item label="Select Name" name="slectName">
                  <Select
                    showSearch
                    placeholder="Select an option"
                    optionFilterProp="children"
                    filterOption={(input: any, option: any) =>
                      option.children
                        .toLowerCase()
                        .indexOf(input.toLowerCase()) >= 0
                    }
                    onChange={handleSelectChange}
                  >
                    {permisionName.map((option: any) => (
                      <Option key={option.id} value={option.id}>
                        {option.name}
                      </Option>
                    ))}
                  </Select>
                </Form.Item>
              </Col>
            ) : (
              <Col xs={24} sm={8} md={8} lg={8}>
                <Form.Item label="Select Name" name="selectName">
                  <Input
                    placeholder="User Name"
                    onPressEnter={handleInputEnter}
                  />
                </Form.Item>
              </Col>
            )}
          </Row>
        )}
        {employeeVerify > 0 && (
          <div className='text-base font-semibold my-3'>
            User Permission
          </div>
        )}

        <div className="permission">
          {employeeVerify > 0 && (
            <div>
              <Table
                dataSource={DataSource}
                columns={columns}
                pagination={false}
                size="small"
              />
            </div>
          )}
        </div>

       
        <Space wrap className="btn-group">
          <Button type="primary" htmlType="submit" disabled={isLoading}>
            Save
          </Button>
          <Button>Cancel</Button>
        </Space>
      </Form>
    </div>
  )
}

export default User
