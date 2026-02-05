import React, { useEffect, useState } from 'react';
import { Card, Button, Typography, Space, Table, Form, Input, Select, message, Tooltip, Popconfirm, Modal } from 'antd';
import { useNavigate } from 'react-router-dom';
import { 
  SearchOutlined, 
  ReloadOutlined, 
  PlusOutlined, 
  EditOutlined, 
  DeleteOutlined,
  UploadOutlined
} from '@ant-design/icons';
import AppLayout from '../components/AppLayout';
import { listEmployee, delEmployee, updateEmployee } from '@/api/employee';

const { Title } = Typography;
const { Option } = Select;

const EmployeeManagement = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);
  const [pagination, setPagination] = useState({
    current: 1,
    pageSize: 10,
    total: 0
  });
  const [queryParams, setQueryParams] = useState({
    name: undefined,
    employeeId: undefined,
    department: undefined,
  });

  const [form] = Form.useForm();
  const [editForm] = Form.useForm();
  const [isEditModalVisible, setIsEditModalVisible] = useState(false);
  const [currentEditId, setCurrentEditId] = useState(null);
  const [editingRecord, setEditingRecord] = useState(null);

  // 获取员工列表
  const fetchEmployees = async (params = {}) => {
    setLoading(true);
    try {
      const res = await listEmployee({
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
      message.error('获取员工列表失败');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user'));
    if (!user) {
      navigate('/login');
    } else {
      fetchEmployees();
    }
  }, [navigate]);

  // 搜索
  const handleSearch = () => {
    setPagination({ ...pagination, current: 1 });
    fetchEmployees({ current: 1 });
  };

  // 重置
  const handleReset = () => {
    form.resetFields();
    setQueryParams({
      name: undefined,
      employeeId: undefined,
      department: undefined,
    });
    setPagination({ ...pagination, current: 1 });
    
    listEmployee({
      pageNum: 1,
      pageSize: pagination.pageSize
    }).then(res => {
      if (res.code === 200) {
        setData(res.rows);
        setPagination(prev => ({ ...prev, current: 1, total: res.total }));
      }
    });
  };

  // 删除员工
  const handleDelete = async (id) => {
    try {
      const res = await delEmployee(id);
      if (res.code === 200) {
        message.success('删除成功');
        fetchEmployees();
      }
    } catch (error) {
      message.error('删除失败');
    }
  };

  // 打开编辑模态框
  const handleEdit = (record) => {
    setCurrentEditId(record.id);
    setEditingRecord(record);
    setIsEditModalVisible(true);
  };

  // 提交编辑
  const handleEditSubmit = async () => {
    try {
      const values = await editForm.validateFields();
      const res = await updateEmployee({ ...values, id: currentEditId });
      if (res.code === 200) {
        message.success('更新成功');
        setIsEditModalVisible(false);
        fetchEmployees();
      } else {
        message.error(res.msg || '更新失败');
      }
    } catch (error) {
      console.error('Update error:', error);
    }
  };

  const columns = [
    {
      title: '工号',
      dataIndex: 'employeeId',
      key: 'employeeId',
      align: 'center',
      width: 120,
    },
    {
      title: '姓名',
      dataIndex: 'name',
      key: 'name',
      align: 'center',
      width: 120,
    },
    {
      title: '部门',
      dataIndex: 'department',
      key: 'department',
      align: 'center',
      width: 120,
    },
    {
      title: '职位',
      dataIndex: 'position',
      key: 'position',
      align: 'center',
      width: 120,
    },
    {
      title: '邮箱',
      dataIndex: 'email',
      key: 'email',
      align: 'center',
      width: 200,
    },
    {
      title: '手机号码',
      dataIndex: 'phone',
      key: 'phone',
      align: 'center',
      width: 150,
    },
    {
      title: '操作',
      key: 'action',
      align: 'center',
      width: 150,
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
              title="确定要删除该员工吗？"
              onConfirm={() => handleDelete(record.id)}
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
        </Space>
      ),
    },
  ];

  return (
    <AppLayout currentMenuKey="1">
      <div style={{ width: '100%', paddingBottom: '24px' }}>
        <Space direction="vertical" size="middle" style={{ width: '100%' }}>
          {/* 搜索栏 */}
          <Card bodyStyle={{ padding: '24px 24px 0 24px' }}>
            <Form
              form={form}
              layout="inline"
              onValuesChange={(_, allValues) => setQueryParams(allValues)}
            >
              <Form.Item name="name" label="姓名" style={{ marginBottom: '24px' }}>
                <Input placeholder="请输入姓名" allowClear style={{ width: 150 }} />
              </Form.Item>
              <Form.Item name="employeeId" label="工号" style={{ marginBottom: '24px' }}>
                <Input placeholder="请输入工号" allowClear style={{ width: 150 }} />
              </Form.Item>
              <Form.Item name="department" label="部门" style={{ marginBottom: '24px' }}>
                <Select placeholder="请选择部门" allowClear style={{ width: 150 }}>
                  <Option value="研发部">研发部</Option>
                  <Option value="市场部">市场部</Option>
                  <Option value="人事部">人事部</Option>
                  <Option value="财务部">财务部</Option>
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
            title="员工列表"
            extra={
              <Space>
                <Button icon={<UploadOutlined />} onClick={() => message.info('导入功能开发中')}>
                  批量导入
                </Button>
                <Button type="primary" icon={<PlusOutlined />} onClick={() => message.info('新增功能开发中')}>
                  添加员工
                </Button>
              </Space>
            }
          >
            <Table
              columns={columns}
              dataSource={data}
              rowKey="id"
              loading={loading}
              pagination={{
                ...pagination,
                showTotal: (total) => `共 ${total} 条`,
                showSizeChanger: true,
                showQuickJumper: true,
                onChange: (page, pageSize) => fetchEmployees({ current: page, pageSize }),
              }}
              scroll={{ x: 1000 }}
            />
          </Card>
        </Space>
      </div>

      {/* 编辑员工模态框 */}
      <Modal
        title="编辑员工信息"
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
          key={editingRecord?.id}
        >
          <Form.Item
            name="name"
            label="姓名"
            rules={[{ required: true, message: '请输入姓名' }]}
          >
            <Input placeholder="请输入姓名" />
          </Form.Item>
          <Form.Item
            name="employeeId"
            label="工号"
            rules={[{ required: true, message: '请输入工号' }]}
          >
            <Input placeholder="请输入工号" />
          </Form.Item>
          <Form.Item
            name="department"
            label="部门"
            rules={[{ required: true, message: '请选择部门' }]}
          >
            <Select placeholder="请选择部门">
              <Option value="研发部">研发部</Option>
              <Option value="市场部">市场部</Option>
              <Option value="人事部">人事部</Option>
              <Option value="财务部">财务部</Option>
            </Select>
          </Form.Item>
          <Form.Item
            name="position"
            label="职位"
            rules={[{ required: true, message: '请输入职位' }]}
          >
            <Input placeholder="请输入职位" />
          </Form.Item>
          <Form.Item
            name="email"
            label="邮箱"
            rules={[
              { required: true, message: '请输入邮箱' },
              { type: 'email', message: '请输入有效的邮箱地址' }
            ]}
          >
            <Input placeholder="请输入邮箱" />
          </Form.Item>
          <Form.Item
            name="phone"
            label="手机号码"
            rules={[{ required: true, message: '请输入手机号码' }]}
          >
            <Input placeholder="请输入手机号码" />
          </Form.Item>
        </Form>
      </Modal>
    </AppLayout>
  );
};

export default EmployeeManagement;
