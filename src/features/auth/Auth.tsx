import React, { useEffect } from 'react'
import { Layout, Button, Form, Input } from 'antd'
import { LOGIN_USER_TOKEN_LOCALSTORAGE_KEY } from '../../constants/constants'
import { useNavigate } from 'react-router-dom'
import { EyeInvisibleOutlined, EyeTwoTone } from '@ant-design/icons'
import { useAppDispatch, useAppSelector } from '../../redux/hooks'
import { jwtDecode } from 'jwt-decode';
import { loginUser } from './authAction';
const { Content } = Layout

interface SignInFormValues {
  userName: string
  password: string
  usertype: string
}

const Auth: React.FC = () => {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
  const { data, isLoading }: { data: any; isLoading: boolean } = useAppSelector(
    (state: any) => state.auth
  )
  // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
  if (Object.keys(data).length !== 0) {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    localStorage.setItem(LOGIN_USER_TOKEN_LOCALSTORAGE_KEY, data.access_token)
  }

  useEffect(() => {
    const token = localStorage.getItem(LOGIN_USER_TOKEN_LOCALSTORAGE_KEY)
    if (token !== null && token !== undefined) {
      const decoded: any = jwtDecode(token)
      const admin: boolean = decoded?.roles?.includes('admin')
      if (admin) {
        navigate('/dashboard/sales')
      } else {
        if (decoded?.permissions?.pa !== null) {
          navigate('/party/add')
        } else if (decoded?.permissions?.qu !== null) {
          navigate('/quality')
        } else {
          navigate('/404')
        }
      }
    }
  }, [data])

  const onFinish = (values: SignInFormValues): void => {
    values.usertype = 'erp'
    dispatch(loginUser(values))
  }

  const onFinishFailed = (errorInfo: any): void => {
    console.log('Failed:', errorInfo)
  }

  return (
    <Content className='flex items-center justify-center auth-wrapper min-h-screen relative bg-color2'>
      <div className="bg-white p-8 m-2.5 rounded-3xl max-w-[550px] w-full z-[1] relative border border-color2">   {/* color2: #2ca58d */}
        <h1 className='text-3xl mb-3 text-center'>Glory ERP</h1>
        {/* <img 
              src={}
              alt="logo"
              width={150}
              height={70}
          /> */}
        <Form
          onFinish={onFinish}
          onFinishFailed={onFinishFailed}
          layout="vertical"
        >
          <Form.Item
            label="User Name"
            name="userName"
            rules={[
              {
                required: true,
                message: 'Please input your User Name!',
              },
            ]}
          >
            <Input placeholder="User Name" />
          </Form.Item>

          <Form.Item
            className="username"
            label="Password"
            name="password"
            rules={[
              {
                required: true,
                message: 'Please input your password!',
              },
            ]}
          >
            <Input.Password
              placeholder="Password"
              type="password"
              iconRender={(visible) =>
                visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />
              }
            />
          </Form.Item>

          <Button
            type="primary"
            htmlType="submit"
            disabled={isLoading}
            className="w-full"
            size='large'
          >
            {isLoading !== undefined && isLoading ? 'Please Wait' : 'SIGN IN'}
          </Button>

        </Form>
      </div>
      
    </Content>
  )
}

export default Auth
