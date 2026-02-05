import React, { useEffect, useState } from 'react';
import { Card, Button, Typography, Space, Table, Tag, Form, Input, Select, DatePicker, message, Tooltip, Popconfirm, Modal, Radio } from 'antd';
import { useNavigate } from 'react-router-dom';
import { 
  UserOutlined, 
  SearchOutlined, 
  ReloadOutlined, 
  PlusOutlined, 
  EditOutlined, 
  DeleteOutlined, 
  KeyOutlined 
} from '@ant-design/icons';
import AppLayout from '../components/AppLayout';
import { listUser, delUser, updateUser } from '@/api/user';

const { Title } = Typography;
const { Option } = Select;

const UserManagement = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);
  const [pagination, setPagination] = useState({
    current: 1,
    pageSize: 10,
    total: 0
  });
  const [queryParams, setQueryParams] = useState({
    userName: undefined,
    phonenumber: undefined,
    status: undefined,
  });

  const [form] = Form.useForm();
  const [editForm] = Form.useForm();
  const [isEditModalVisible, setIsEditModalVisible] = useState(false);
  const [editingRecord, setEditingRecord] = useState(null);

  // 获取用户列表
  const fetchUsers = async (params = {}) => {
    setLoading(true);
    try {
      const res = await listUser({
        pageNum: params.current || pagination.current,
        pageSize: params.pageSize || pagination.pageSize,
        ...queryParams
      });
      if (res.code === 200) {
        setData(res.rows);
        setPagination({
          ...pagination,
          current: params.current || pagination.current,
          pageSize: params.pageSize || pagination.pageSize,
          total: res.total
        });
      }
    } catch (error) {
      message.error('获取用户列表失败');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // 搜索
  const handleSearch = () => {
    setPagination({ ...pagination, current: 1 });
    fetchUsers({ current: 1 });
  };

  // 重置
  const handleReset = () => {
    form.resetFields();
    setQueryParams({
      userName: undefined,
      phonenumber: undefined,
      status: undefined,
    });
    setPagination({ ...pagination, current: 1 });
    // 这里需要注意，setState是异步的，所以直接调用fetchUsers可能拿不到最新的queryParams
    // 建议直接传空对象或者等待状态更新
    // 简单起见，这里直接调用 fetchUsers 并传入重置后的参数
    listUser({
      pageNum: 1,
      pageSize: pagination.pageSize
    }).then(res => {
      if (res.code === 200) {
        setData(res.rows);
        setPagination(prev => ({ ...prev, current: 1, total: res.total }));
      }
    });
  };

  // 删除用户
  const handleDelete = async (userId) => {
    try {
      const res = await delUser(userId);
      if (res.code === 200) {
        message.success('删除成功');
        fetchUsers();
      }
    } catch (error) {
      message.error('删除失败');
    }
  };

  // 打开编辑模态框
  const handleEdit = (record) => {
    setEditingRecord(record);
    setIsEditModalVisible(true);
  };

  // 提交编辑
  const handleEditSubmit = async () => {
    try {
      const values = await editForm.validateFields();
      const res = await updateUser({ ...values, userId: editingRecord.userId });
      if (res.code === 200) {
        message.success('修改成功');
        setIsEditModalVisible(false);
        fetchUsers();
      } else {
        message.error(res.msg || '修改失败');
      }
    } catch (error) {
      console.error('Update error:', error);
    }
  };

  const columns = [
    {
      title: '用户编号',
      dataIndex: 'userId',
      key: 'userId',
      width: 100,
      align: 'center',
    },
    {
      title: '用户名称',
      dataIndex: 'userName',
      key: 'userName',
      align: 'center',
    },
    {
      title: '用户昵称',
      dataIndex: 'nickName',
      key: 'nickName',
      align: 'center',
    },
    {
      title: '部门',
      dataIndex: ['dept', 'deptName'],
      key: 'deptName',
      align: 'center',
      render: (text) => text || '-'
    },
    {
      title: '手机号码',
      dataIndex: 'phonenumber',
      key: 'phonenumber',
      align: 'center',
      width: 120,
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      align: 'center',
      width: 80,
      render: (status) => (
        <Tag color={status === '0' ? 'success' : 'error'}>
          {status === '0' ? '正常' : '停用'}
        </Tag>
      ),
    },
    {
      title: '创建时间',
      dataIndex: 'createTime',
      key: 'createTime',
      align: 'center',
      width: 160,
    },
    {
      title: '操作',
      key: 'action',
      align: 'center',
      width: 200,
      render: (_, record) => (
        <Space size="middle">
          <Tooltip title="编辑">
            <Button 
              type="text" 
              icon={<EditOutlined style={{ color: '#1890ff' }} />} 
              onClick={() => handleEdit(record)}
            />
          </Tooltip>
          <Tooltip title="删除">
            <Popconfirm
              title="确定要删除该用户吗？"
              onConfirm={() => handleDelete(record.userId)}
              okText="确定"
              cancelText="取消"
            >
              <Button 
                type="text" 
                danger
                icon={<DeleteOutlined />} 
              />
            </Popconfirm>
          </Tooltip>
          <Tooltip title="重置密码">
            <Button 
              type="text" 
              icon={<KeyOutlined style={{ color: '#fa8c16' }} />}
              onClick={() => message.info('重置密码功能开发中')}
            />
          </Tooltip>
        </Space>
      ),
    },
  ];

  return (
    <AppLayout currentMenuKey="2">
      <div style={{ width: '100%', paddingBottom: '24px' }}>
        <Space direction="vertical" size="middle" style={{ width: '100%' }}>
          {/* 搜索栏 */}
          <Card bodyStyle={{ padding: '24px 24px 0 24px' }}>
            <Form
              form={form}
              layout="inline"
              onValuesChange={(_, allValues) => setQueryParams(allValues)}
            >
              <Form.Item name="userName" label="用户名称" style={{ marginBottom: '24px' }}>
                <Input placeholder="请输入用户名称" allowClear style={{ width: 150 }} />
              </Form.Item>
              <Form.Item name="phonenumber" label="手机号码" style={{ marginBottom: '24px' }}>
                <Input placeholder="请输入手机号码" allowClear style={{ width: 150 }} />
              </Form.Item>
              <Form.Item name="status" label="状态" style={{ marginBottom: '24px' }}>
                <Select placeholder="用户状态" allowClear style={{ width: 150 }}>
                  <Option value="0">正常</Option>
                  <Option value="1">停用</Option>
                </Select>
              </Form.Item>
              <Form.Item style={{ marginBottom: '24px' }}>
                <Space>
                  <Button type="primary" icon={<SearchOutlined />} onClick={handleSearch}>
                    搜索
                  </Button>
                  <Button icon={<ReloadOutlined />} onClick={handleReset}>
                    重置
                  </Button>
                </Space>
              </Form.Item>
            </Form>
          </Card>

          {/* 表格区域 */}
          <Card 
            title="用户列表"
            extra={
              <Space>
                <Button type="primary" icon={<PlusOutlined />} onClick={() => message.info('新增功能开发中')}>
                  新增用户
                </Button>
              </Space>
            }
          >
            <Table
              columns={columns}
              dataSource={data}
              rowKey="userId"
              loading={loading}
              pagination={{
                ...pagination,
                showTotal: (total) => `共 ${total} 条`,
                showSizeChanger: true,
                showQuickJumper: true,
                onChange: (page, pageSize) => fetchUsers({ current: page, pageSize }),
              }}
              scroll={{ x: 1000 }}
            />
          </Card>
        </Space>
      </div>

      {/* 编辑用户模态框 */}
      <Modal
        title="编辑用户信息"
        open={isEditModalVisible}
        onOk={handleEditSubmit}
        onCancel={() => setIsEditModalVisible(false)}
        destroyOnClose
      >
        <Form
          form={editForm}
          layout="vertical"
          preserve={false}
          initialValues={editingRecord}
          key={editingRecord?.userId}
        >
          <Form.Item
            name="userName"
            label="用户名称"
            rules={[{ required: true, message: '请输入用户名称' }]}
          >
            <Input placeholder="请输入用户名称" />
          </Form.Item>
          <Form.Item
            name="phonenumber"
            label="手机号码"
            rules={[{ required: true, message: '请输入手机号码' }]}
          >
            <Input placeholder="请输入手机号码" />
          </Form.Item>
          <Form.Item
            name="status"
            label="状态"
            rules={[{ required: true, message: '请选择状态' }]}
          >
            <Radio.Group>
              <Radio value="0">正常</Radio>
              <Radio value="1">停用</Radio>
            </Radio.Group>
          </Form.Item>
        </Form>
      </Modal>
    </AppLayout>
  );
};

export default UserManagement;
