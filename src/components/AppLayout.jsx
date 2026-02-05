import React from 'react';
import { Layout, Menu, Button, Typography } from 'antd';
import { useNavigate, useLocation } from 'react-router-dom';

const { Header, Content, Sider } = Layout;
const { Title, Text } = Typography;

const AppLayout = ({ children, currentMenuKey = '0' }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const user = JSON.parse(localStorage.getItem('user'));

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  const handleMenuClick = (key) => {
    switch(key) {
      case '0':
        navigate('/');
        break;
      case '1':
        navigate('/employee');
        break;
      case '2':
        navigate('/user');
        break;
      case '3':
        navigate('/system');
        break;
      default:
        break;
    }
  };

  return (
    <Layout style={{ minHeight: '100vh' }}>
      {/* 顶部导航栏 */}
      <Header style={{ 
        backgroundColor: 'white', 
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.09)',
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        padding: '0 24px'
      }}>
        <Title level={4} style={{ color: '#1890ff', margin: '0' }}>
          后台管理系统
        </Title>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <Text style={{ color: '#666' }}>
            欢迎，{user?.username}
          </Text>
          <Button 
            danger 
            onClick={handleLogout}
            style={{ borderRadius: '4px' }}
          >
            退出登录
          </Button>
        </div>
      </Header>

      <Layout>
        {/* 左侧导航菜单 */}
        <Sider 
          width={200} 
          style={{ 
            backgroundColor: 'white',
            boxShadow: '2px 0 8px rgba(0, 0, 0, 0.09)'
          }}
          breakpoint="lg"
          collapsedWidth="0"
        >
          <Menu
            mode="inline"
            selectedKeys={[currentMenuKey]}
            style={{ height: '100%', borderRight: 0 }}
            onSelect={(info) => {
              handleMenuClick(info.key);
            }}
            items={[
              {
                key: '0',
                label: '首页',
              },
              {
                key: '1',
                label: '员工管理',
              },
              {
                key: '2',
                label: '用户管理',
              },
              {
                key: '3',
                label: '系统设置',
              },
            ]}
          />
        </Sider>

        {/* 主要内容 */}
        <Content style={{ padding: '24px', backgroundColor: '#f0f2f5', minHeight: 'calc(100vh - 64px)' }}>
          <div style={{ width: '100%' }}>
            {children}
          </div>
        </Content>
      </Layout>
    </Layout>
  );
};

export default AppLayout;
