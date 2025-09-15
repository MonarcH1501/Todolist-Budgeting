import {
  UploadOutlined,
  UserOutlined,
  VideoCameraOutlined,
} from '@ant-design/icons';
import { Menu } from 'antd';
import { useNavigate, useLocation } from 'react-router-dom';

const menuItems = [
  {
    key: 'dashboard',
    icon: <UserOutlined />,
    label: 'Dashboard',
    path: '/',
  },
  {
    key: 'todo',
    icon: <VideoCameraOutlined />,
    label: 'Todo',
    path: '/todo',
  },
  {
    key: 'budget',
    icon: <UploadOutlined />,
    label: 'Budget',
    path: '/budget',
  },
];

const SidebarMenu = () => {

  const navigate = useNavigate();
  const location = useLocation();

const currentKey =
    menuItems.find((item) => item.path === location.pathname)?.key || 'dashboard';

  const handleClick = ({ key }) => {
    const item = menuItems.find((item) => item.key === key);
    if (item) navigate(item.path);
  };

  return (
    <Menu
      theme="dark"
      mode="inline"
      selectedKeys={[currentKey]}
      onClick={handleClick}
      items={menuItems.map(({ key, icon, label }) => ({
        key,
        icon,
        label,
      }))}
    />
  );
};

export default SidebarMenu;
