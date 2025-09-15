import { theme } from "antd";
import TaskForm from "../components/TaskForm";
export default function UserTicket() {

  const {
    token: { borderRadiusLG },
  } = theme.useToken();

  return (
    <div
      style={{
        borderRadius: borderRadiusLG,
        width: "100%",
        background: "#fff",
        padding: "20px",
        boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
      }}
    >
      <TaskForm/>
    </div>
  );
}
