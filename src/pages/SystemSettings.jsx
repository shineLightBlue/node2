import React, { useState, useEffect } from 'react';
import { Card, Tabs, Form, Input, Button, Switch, InputNumber, Divider, message, Row, Col } from 'antd';
import { useNavigate } from 'react-router-dom';
import AppLayout from '../components/AppLayout';
import { 
  SettingOutlined, 
  SafetyCertificateOutlined, 
  BellOutlined, 
  SaveOutlined 
} from '@ant-design/icons';

const { TabPane } = Tabs;

const SystemSettings = () => {
  const navigate = useNavigate();
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user'));
    if (!user) {
      navigate('/login');
    }
  }, [navigate]);

  // 模拟初始数据
  const initialValues = {
    systemName: 'RuoYi-React 管理系统',
    footerText: 'Copyright © 2024 RuoYi-React. All Rights Reserved.',
    fileUploadSize: 10,
    passwordMinLength: 6,
    passwordSpecialChar: true,
    sessionTimeout: 30,
    emailNotification: true,
    smsNotification: false,
    systemAlert: true,
  };

  const handleFinish = (values) => {
    setLoading(true);
    // 模拟保存请求
    setTimeout(() => {
      setLoading(false);
      message.success('系统设置已保存');
      console.log('Received values of form: ', values);
    }, 1000);
  };

  return (
    <AppLayout currentMenuKey="3">
      <div style={{ padding: '24px' }}>
        <Card title="系统设置" bordered={false}>
        <Form
          form={form}
          layout="vertical"
          initialValues={initialValues}
          onFinish={handleFinish}
        >
          <Tabs defaultActiveKey="1">
            {/* 基础设置 */}
            <TabPane 
              tab={
                <span>
                  <SettingOutlined />
                  基础设置
                </span>
              } 
              key="1"
            >
              <Row gutter={24}>
                <Col span={12}>
                  <Form.Item
                    label="系统名称"
                    name="systemName"
                    rules={[{ required: true, message: '请输入系统名称' }]}
                  >
                    <Input placeholder="请输入系统名称" />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item
                    label="页脚文本"
                    name="footerText"
                  >
                    <Input placeholder="请输入页脚版权信息" />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item
                    label="文件上传限制 (MB)"
                    name="fileUploadSize"
                  >
                    <InputNumber min={1} max={100} style={{ width: '100%' }} />
                  </Form.Item>
                </Col>
              </Row>
            </TabPane>

            {/* 安全设置 */}
            <TabPane 
              tab={
                <span>
                  <SafetyCertificateOutlined />
                  安全设置
                </span>
              } 
              key="2"
            >
              <Row gutter={24}>
                <Col span={12}>
                  <Form.Item
                    label="密码最小长度"
                    name="passwordMinLength"
                  >
                    <InputNumber min={4} max={20} style={{ width: '100%' }} />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item
                    label="会话超时时间 (分钟)"
                    name="sessionTimeout"
                  >
                    <InputNumber min={5} max={1440} style={{ width: '100%' }} />
                  </Form.Item>
                </Col>
                <Col span={24}>
                  <Form.Item
                    label="强制包含特殊字符"
                    name="passwordSpecialChar"
                    valuePropName="checked"
                  >
                    <Switch checkedChildren="开启" unCheckedChildren="关闭" />
                  </Form.Item>
                </Col>
              </Row>
            </TabPane>

            {/* 通知设置 */}
            <TabPane 
              tab={
                <span>
                  <BellOutlined />
                  通知设置
                </span>
              } 
              key="3"
            >
              <Form.Item
                label="邮件通知"
                name="emailNotification"
                valuePropName="checked"
                extra="开启后，重要系统消息将发送至管理员邮箱"
              >
                <Switch checkedChildren="开启" unCheckedChildren="关闭" />
              </Form.Item>
              <Divider />
              <Form.Item
                label="短信通知"
                name="smsNotification"
                valuePropName="checked"
                extra="开启后，紧急告警将发送短信至管理员手机"
              >
                <Switch checkedChildren="开启" unCheckedChildren="关闭" />
              </Form.Item>
              <Divider />
              <Form.Item
                label="系统站内信"
                name="systemAlert"
                valuePropName="checked"
              >
                <Switch checkedChildren="开启" unCheckedChildren="关闭" />
              </Form.Item>
            </TabPane>
          </Tabs>

          <Divider />
          
          <Form.Item>
            <Button type="primary" htmlType="submit" icon={<SaveOutlined />} loading={loading}>
              保存设置
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
    </AppLayout>
  );
};

export default SystemSettings;
