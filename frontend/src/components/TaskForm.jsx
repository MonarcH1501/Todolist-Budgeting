import { useEffect, useState } from "react";
import apiUrl from "../../apiConfig";
import axios from "axios";
import {
  Button,
  Form,
  Input,
  Select,
  List,
  Card,
  Tag,
  Typography,
  DatePicker,
  InputNumber,
  message,
  Row,
  Col,
} from "antd";

const { Title, Paragraph, Text } = Typography;
const { TextArea } = Input;

function TaskForm() {
  const [tasks, setTasks] = useState([]);
  const [form] = Form.useForm();

  const fetchTasks = async () => {
    try {
      const res = await axios.get(`${apiUrl}/task`);
      setTasks(res.data);
    } catch (err) {
      console.error(err);
      message.error("Gagal memuat data tasks");
    }
  };

  const addTask = async (values) => {
    try {
      await axios.post(`${apiUrl}/task`, {
        ...values,
        description: values.description || "",
      });
      message.success("✅ Task berhasil ditambahkan!");
      form.resetFields();
      fetchTasks();
    } catch (err) {
      console.error(err.response?.data || err.message);
      message.error("Gagal menambahkan task");
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case "completed":
        return "success";
      case "in_progress":
        return "processing";
      case "overdue":
        return "error";
      default:
        return "warning";
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "#fff", padding: "40px" }}>
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: 40 }}>
        <Title level={2} style={{ marginBottom: 8 }}>
          📌 My Task Board
        </Title>
        <Text type="secondary">
          Organize your tasks efficiently with a modern & clean interface
        </Text>
      </div>

      {/* Form Section */}
      <Title level={4} style={{ marginBottom: 20 }}>
        ➕ Add New Task
      </Title>

      <Form
        form={form}
        layout="vertical"
        onFinish={addTask}
      >
        <Row gutter={24}>
          <Col xs={24} md={12}>
            <Form.Item
              name="name"
              label="Task Title"
              rules={[{ required: true, message: "Masukkan judul task!" }]}
            >
              <Input placeholder="Contoh: Belajar React.js" />
            </Form.Item>

            <Form.Item name="description" label="Description">
              <TextArea
                placeholder="Tambahkan detail task..."
                autoSize={{ minRows: 2, maxRows: 4 }}
              />
            </Form.Item>

            <Form.Item
              name="category_id"
              label="Category ID"
              tooltip="Masukkan ID kategori (opsional)"
            >
              <Input placeholder="misal: 1" />
            </Form.Item>

            <Form.Item
              name="priority"
              label="Priority"
              initialValue="medium"
              rules={[{ required: true }]}
            >
              <Select>
                <Select.Option value="low">Low</Select.Option>
                <Select.Option value="medium">Medium</Select.Option>
                <Select.Option value="high">High</Select.Option>
              </Select>
            </Form.Item>
          </Col>

          <Col xs={24} md={12}>
            <Form.Item
              name="status"
              label="Status"
              initialValue="pending"
              rules={[{ required: true }]}
            >
              <Select>
                <Select.Option value="pending">Pending</Select.Option>
                <Select.Option value="in_progress">In Progress</Select.Option>
                <Select.Option value="completed">Completed</Select.Option>
                <Select.Option value="overdue">Overdue</Select.Option>
              </Select>
            </Form.Item>

            <Form.Item name="due_date" label="Due Date">
              <DatePicker style={{ width: "100%" }} />
            </Form.Item>

            <Form.Item name="reminder_at" label="Reminder At">
              <DatePicker showTime style={{ width: "100%" }} />
            </Form.Item>

            <Form.Item name="estimated_cost" label="Estimated Cost">
              <InputNumber min={0} style={{ width: "100%" }} />
            </Form.Item>

            <Form.Item name="actual_cost" label="Actual Cost">
              <InputNumber min={0} style={{ width: "100%" }} />
            </Form.Item>
          </Col>
        </Row>

        <Form.Item style={{ textAlign: "right" }}>
          <Button
            type="primary"
            htmlType="submit"
            size="large"
            style={{
              borderRadius: 10,
              padding: "0 28px",
              height: 44,
              fontWeight: 500,
            }}
          >
            Add Task
          </Button>
        </Form.Item>
      </Form>

      {/* Task List */}
      <List
        grid={{ gutter: 24, column: 3 }}
        dataSource={tasks}
        renderItem={(task) => (
          <List.Item>
            <Card
              hoverable
              style={{
                borderRadius: 18,
                boxShadow: "0 6px 14px rgba(0,0,0,0.05)",
                minHeight: 160,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                transition: "transform 0.2s ease",
              }}
              bodyStyle={{ padding: "20px 24px" }}
            >
              <div>
                <Title level={5} style={{ marginBottom: 6 }}>
                  {task.name}
                </Title>
                {task.description && (
                  <Paragraph
                    style={{ fontSize: 13, color: "#666", marginBottom: 10 }}
                    ellipsis={{ rows: 2 }}
                  >
                    {task.description}
                  </Paragraph>
                )}
                <Text type="secondary" style={{ fontSize: 12 }}>
                  Priority:{" "}
                  <Text strong style={{ textTransform: "capitalize" }}>
                    {task.priority}
                  </Text>
                </Text>
                <br />
                <Text type="secondary" style={{ fontSize: 12 }}>
                  Est: {task.estimated_cost ?? 0} | Act: {task.actual_cost ?? 0}
                </Text>
              </div>
              <div style={{ marginTop: 12, textAlign: "right" }}>
                <Tag
                  color={getStatusColor(task.status)}
                  style={{
                    borderRadius: 8,
                    padding: "4px 10px",
                    fontWeight: 500,
                    textTransform: "capitalize",
                  }}
                >
                  {task.status.replace("_", " ")}
                </Tag>
              </div>
            </Card>
          </List.Item>
        )}
      />
    </div>
  );
}

export default TaskForm;
