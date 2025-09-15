import React, { useState } from 'react';
import { Layout, theme } from 'antd';
import SidebarMenu from './sidebar';
import TopHeader from './header';
import AppFooter from './footer';
import { Outlet } from 'react-router-dom';

const { Sider, Content, Footer } = Layout;

const LayoutWrapper = () => {
  const [collapsed, setCollapsed] = useState(false);
  
  const {
    token: {borderRadiusLG },
  } = theme.useToken();

  return (
    <Layout style={{ display: 'flex', flexDirection: 'row' }}>
      <Sider
        trigger={null}
        collapsible
        collapsed={collapsed}
        style={{
          boxShadow: '2px 0 8px rgba(0, 0, 0, 0.1)',
          height: '100vh',
          position: 'fixed',
          left: 0,
        }}
      >
        <div className="demo-logo-vertical" />
        <SidebarMenu />
      </Sider>
      <Layout
        style={{
          marginLeft: collapsed ? 80 : 200,
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          minHeight: '100vh',
          overflow: 'auto',
        }}
      >
        <TopHeader
          collapsed={collapsed}
          toggleCollapsed={() => setCollapsed(!collapsed)}
        />
        
        <Content
          style={{
            margin: '24px 16px',
            padding: 10,
            minHeight: 'auto',
            borderRadius: borderRadiusLG,
          }}
        >
          <Outlet />
        </Content>
        <Footer style={{ textAlign: 'center' }}>
          <AppFooter />
        </Footer>
      </Layout>
    </Layout>
  );
};

export default LayoutWrapper;
