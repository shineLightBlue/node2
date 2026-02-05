import React, { useState } from 'react';
import { Form, Input, Button, Card, message, Typography, Space, Divider } from 'antd';
import { useNavigate } from 'react-router-dom';

const { Title, Text } = Typography;

const Login = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (values) => {
    setLoading(true);

    try {
      // 调用后端登录API
      const response = await fetch('http://localhost:8080/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          username: values.username, 
          password: values.password 
        }),
      });

      const data = await response.json();

      if (data.code !== 200) {
        message.error(data.msg);
        return;
      }

      // 存储登录状态和token
      localStorage.setItem('user', JSON.stringify({ 
        username: data.data.username,
        token: data.data.token
      }));
      navigate('/');
    } catch (err) {
      message.error('登录失败，请检查后端服务是否运行');
      console.error('Login error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      backgroundImage: `url('https://neeko-copilot.bytedance.net/api/text2image?prompt=modern%20business%20technology%20background%20blue%20gradient%20abstract&image_size=landscape_16_9')`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      padding: '20px'
    }}>
      <Card 
        style={{
          width: 400,
          borderRadius: '12px',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
          backgroundColor: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(4px)'
        }}
        bordered={false}
      >
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <Title level={2} style={{ color: '#1890ff', fontWeight: 'bold', marginBottom: '10px' }}>
            后台管理系统
          </Title>
          <Title level={4} style={{ color: '#666', marginBottom: '0' }}>
            登录
          </Title>
        </div>

        <Form
          name="login"
          initialValues={{ remember: true }}
          onFinish={handleLogin}
        >
          <Form.Item
            name="username"
            rules={[{ required: true, message: '请输入账号!' }]}
          >
            <Input 
              placeholder="账号" 
              size="large"
              style={{ borderRadius: '8px' }}
            />
          </Form.Item>

          <Form.Item
            name="password"
            rules={[{ required: true, message: '请输入密码!' }]}
          >
            <Input.Password 
              placeholder="密码" 
              size="large"
              style={{ borderRadius: '8px' }}
            />
          </Form.Item>

          <Form.Item>
            <Button 
              type="primary" 
              htmlType="submit" 
              size="large"
              loading={loading}
              block
              style={{
                height: '48px',
                borderRadius: '8px',
                marginTop: '20px',
                marginBottom: '20px'
              }}
            >
              {loading ? '登录中...' : '登录'}
            </Button>
          </Form.Item>

          <Divider style={{ margin: '20px 0' }} />

          <div style={{ textAlign: 'center' }}>
            <Text style={{ color: '#666', fontSize: '14px', lineHeight: '1.5' }}>
              测试账号：admin / admin123<br />
              或：user / user123
            </Text>
            <div style={{ marginTop: '10px' }}>
              <Text style={{ color: '#999', fontSize: '12px' }}>
                © 2026 后台管理系统
              </Text>
            </div>
          </div>
        </Form>
      </Card>
    </div>
  );
};

export default Login;
