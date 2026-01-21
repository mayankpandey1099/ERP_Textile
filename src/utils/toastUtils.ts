import { notification } from 'antd';
import { toast } from 'react-toastify';

export const showSuccessToast = (message: string): any => {
  toast.success(message, {
    position: 'top-right',
    autoClose: 1500,
    hideProgressBar: false,
    closeOnClick: true,
    pauseOnHover: true,
    draggable: true,
    progress: undefined,
    theme: 'light',
  });
};

export const showErrorToast = (message: string): any => {
  toast.error(message, {
    position: 'top-right',
    autoClose: 1500,
    hideProgressBar: false,
    closeOnClick: true,
    pauseOnHover: true,
    draggable: true,
    progress: undefined,
    theme: 'light',
  });
};

export const showSuccessMessage = (content: string): void => {
  notification.success({
      message: "Success",
      description: content,
      duration: 3,
  });
};
export const showErrorMessage = (content: string): void => {
  notification.error({
      message: "Error",
      description: content,
      duration: 10,
  });
};