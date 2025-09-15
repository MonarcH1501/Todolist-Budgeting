import { Layout } from 'antd';

const { Footer } = Layout;

const AppFooter = () => {
  return (
    <Footer style={{ textAlign: 'center', background: '#f0f2f5', height:10 }}>
      To Do List + Spending Tracker ©2025 Steven Edmund
    </Footer>
  );
};

export default AppFooter;