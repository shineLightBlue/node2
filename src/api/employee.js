import request from '@/utils/request';

// 查询员工列表
export function listEmployee(query) {
  return request({
    url: '/system/employee/list',
    method: 'get',
    params: query
  });
}

// 更新员工
export function updateEmployee(data) {
  return request({
    url: '/system/employee',
    method: 'put',
    data: data
  });
}

// 删除员工
export function delEmployee(id) {
  return request({
    url: '/system/employee/' + id,
    method: 'delete'
  });
}
