import { Table, Tag, Space, Button } from 'antd';
import { Component } from 'react';
import type { ColumnsType } from "antd/es/table";

interface Student {
  key: string;
  stt: number;
  maSV: string;
  tenSV: string;
  ngaySinh: string;
  email: string;
  trangThai: string;
}

const data: Student[] = [
  {
    key: '1',
    stt: 1,
    maSV: 'SV001',
    tenSV: 'Nguyễn Văn A',
    ngaySinh: '21/12/2023',
    email: 'nva@gmail.com',
    trangThai: 'Đang hoạt động',
  },
  {
    key: '2',
    stt: 2,
    maSV: 'SV002',
    tenSV: 'Nguyễn Thị B',
    ngaySinh: '21/11/2022',
    email: 'ntb@gmail.com',
    trangThai: 'Ngừng hoạt động',
  },
];

const columns: ColumnsType<Student> = [
  { title: 'STT', dataIndex: 'stt', key: 'stt' },
  { title: 'Mã sinh viên', dataIndex: 'maSV', key: 'maSV' },
  { title: 'Tên sinh viên', dataIndex: 'tenSV', key: 'tenSV' },
  { title: 'Ngày sinh', dataIndex: 'ngaySinh', key: 'ngaySinh' },
  { title: 'Email', dataIndex: 'email', key: 'email' },
  { 
    title: 'Trạng thái',
    dataIndex: 'trangThai',
    key: 'trangThai',
    render: (_, record) => (
      <Tag color={record.trangThai === 'Đang hoạt động' ? 'green' : 'red'}>
        {record.trangThai}
      </Tag>
    ),
  },
  {
    title: 'Chức năng',
    key: 'action',
    render: () => (
      <Space>
        <Button type="primary">Chặn</Button>
        <Button>Sửa</Button>
        <Button danger>Xóa</Button>
      </Space>
    ),
  },
];

export default class StudentTable extends Component {
  render() {
    return <Table columns={columns} dataSource={data} pagination={{ pageSize: 2 }} />;
  }
}
