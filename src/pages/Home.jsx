import React, { useEffect, useState } from 'react';
import { Card, Row, Col, Typography, Button, List, Avatar, Timeline, Tag, Space } from 'antd';
import { useNavigate } from 'react-router-dom';
import { 
  UserOutlined, 
  TeamOutlined, 
  SettingOutlined, 
  ArrowUpOutlined, 
  BellOutlined,
  ClockCircleOutlined,
  SafetyCertificateOutlined,
  DashboardOutlined
} from '@ant-design/icons';
import AppLayout from '../components/AppLayout';

const { Title, Text } = Typography;

// 统计卡片组件
const StatCard = ({ title, value, icon, color, trend }) => (
  <Card 
    hoverable 
    style={{ height: '100%', borderRadius: '8px' }}
    bodyStyle={{ padding: '20px 24px' }}
  >
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
      <div style={{ width: '100%' }}>
        <Text type="secondary" style={{ fontSize: '14px' }}>{title}</Text>
        <div style={{ display: 'flex', alignItems: 'center', marginTop: '4px', justifyContent: 'space-between' }}>
          <Title level={2} style={{ margin: 0 }}>{value}</Title>
          <div style={{ 
            backgroundColor: `${color}15`, 
            padding: '8px', 
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            {React.cloneElement(icon, { style: { fontSize: '24px', color: color } })}
          </div>
        </div>
        {trend && (
          <div style={{ marginTop: '8px', fontSize: '12px' }}>
            <Text type={trend > 0 ? 'success' : 'danger'}>
              {trend > 0 ? <ArrowUpOutlined /> : <ArrowUpOutlined rotate={180} />} 
              {Math.abs(trend)}%
            </Text>
            <Text type="secondary" style={{ marginLeft: '4px' }}>较上周</Text>
          </div>
        )}
      </div>
    </div>
  </Card>
);

// 快捷导航组件
const QuickNav = ({ navigate }) => {
  const actions = [
    { title: '员工管理', icon: <TeamOutlined />, path: '/employee', color: '#1890ff' },
    { title: '用户管理', icon: <UserOutlined />, path: '/user', color: '#52c41a' },
    { title: '系统设置', icon: <SettingOutlined />, path: '/system', color: '#722ed1' },
    { title: '操作日志', icon: <SafetyCertificateOutlined />, path: '/', color: '#fa8c16' }, // 暂无路径
  ];

  return (
    <Card title="快捷导航" bordered={false} style={{ height: '100%', borderRadius: '8px' }}>
      <Row gutter={[16, 16]}>
        {actions.map((action, index) => (
          <Col span={6} key={index} style={{ textAlign: 'center' }}>
            <Button 
              type="text" 
              style={{ height: 'auto', padding: '12px', display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}
              onClick={() => navigate(action.path)}
            >
              <div style={{ 
                backgroundColor: `${action.color}15`, 
                padding: '12px', 
                borderRadius: '12px',
                marginBottom: '8px',
                display: 'inline-flex'
              }}>
                {React.cloneElement(action.icon, { style: { fontSize: '24px', color: action.color } })}
              </div>
              <Text>{action.title}</Text>
            </Button>
          </Col>
        ))}
      </Row>
    </Card>
  );
};

// 系统公告组件
const Announcement = () => {
  const data = [
    { title: '系统维护通知：本周日凌晨2点进行升级', tag: '重要', type: 'error' },
    { title: '新功能上线：员工考勤模块已发布', tag: '新功能', type: 'success' },
    { title: '关于加强账户安全的温馨提示', tag: '通知', type: 'processing' },
    { title: '2025年度优秀员工评选活动开始啦', tag: '活动', type: 'warning' },
  ];

  return (
    <Card 
      title={<div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><BellOutlined /> 系统公告</div>} 
      bordered={false} 
      style={{ height: '100%', borderRadius: '8px' }}
      extra={<Button type="link">查看更多</Button>}
    >
      <List
        itemLayout="horizontal"
        dataSource={data}
        renderItem={item => (
          <List.Item>
            <List.Item.Meta
              title={
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Text ellipsis style={{ maxWidth: '70%' }}>{item.title}</Text>
                  <Tag color={item.type}>{item.tag}</Tag>
                </div>
              }
            />
          </List.Item>
        )}
      />
    </Card>
  );
};

// 最近动态组件
const RecentActivity = () => (
  <Card 
    title={<div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><ClockCircleOutlined /> 最近动态</div>} 
    bordered={false} 
    style={{ height: '100%', borderRadius: '8px' }}
  >
    <Timeline
      items={[
        { color: 'green', children: '管理员admin 登录了系统 10分钟前' },
        { color: 'blue', children: '新增员工 "张三" 30分钟前' },
        { color: 'red', children: '系统检测到异常登录尝试 2小时前' },
        { color: 'gray', children: '完成系统数据备份 昨天 23:00' },
      ]}
    />
  </Card>
);

const Home = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));
  const [greeting, setGreeting] = useState('');

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    const hour = new Date().getHours();
    if (hour < 12) setGreeting('早上好');
    else if (hour < 18) setGreeting('下午好');
    else setGreeting('晚上好');
  }, [user, navigate]);

  if (!user) return null;

  return (
    <AppLayout currentMenuKey="0">
      <div style={{ width: '100%', paddingBottom: '24px' }}>
        
        {/* 欢迎 Banner */}
        <Card 
          style={{ 
            marginBottom: '24px', 
            borderRadius: '8px', 
            background: 'linear-gradient(135deg, #E3F2FD 0%, #F3E5F5 100%)',
            border: 'none'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
            <Avatar size={64} style={{ backgroundColor: '#1890ff', fontSize: '24px' }}>
              {user.username?.[0]?.toUpperCase() || 'U'}
            </Avatar>
            <div>
              <Title level={3} style={{ margin: '0 0 8px 0' }}>
                {greeting}，{user.username}，祝你今天工作愉快！
              </Title>
              <Text type="secondary">
                当前角色：管理员 | 上次登录时间：2025-01-14 09:30:00
              </Text>
            </div>
          </div>
        </Card>

        {/* 统计数据 */}
        <Row gutter={[24, 24]} style={{ marginBottom: '24px' }}>
          <Col xs={24} sm={12} md={6}>
            <StatCard 
              title="总用户数" 
              value="2" 
              icon={<UserOutlined />} 
              color="#1890ff"
              trend={12.5}
            />
          </Col>
          <Col xs={24} sm={12} md={6}>
            <StatCard 
              title="在职员工" 
              value="15" 
              icon={<TeamOutlined />} 
              color="#52c41a"
              trend={-2.4}
            />
          </Col>
          <Col xs={24} sm={12} md={6}>
            <StatCard 
              title="待处理事项" 
              value="8" 
              icon={<BellOutlined />} 
              color="#fa8c16"
              trend={5.0}
            />
          </Col>
          <Col xs={24} sm={12} md={6}>
            <StatCard 
              title="系统访问量" 
              value="1,293" 
              icon={<DashboardOutlined />} 
              color="#722ed1"
              trend={18.2}
            />
          </Col>
        </Row>

        {/* 内容区域 */}
        <Row gutter={[24, 24]}>
          <Col xs={24} md={16}>
            <Space direction="vertical" size="large" style={{ width: '100%' }}>
              <QuickNav navigate={navigate} />
              <Announcement />
            </Space>
          </Col>
          <Col xs={24} md={8}>
            <RecentActivity />
          </Col>
        </Row>
      </div>
    </AppLayout>
  );
};

export default Home;
