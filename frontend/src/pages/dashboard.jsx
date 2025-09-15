import { Card } from 'antd';
import WeeklySpendChart from '../components/WeeklySpendingChart';
import ListToDO from '../components/ListToDo';
import SpendingBarChart from '../components/SpendingBarChart';

export default function Dashboard() {
  return (
    <>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr 1fr',
          gap: '1vh',
          width: '100%',
        }}
      >
        <Card
          title="Pengeluaran Mingguan"
          style={{
            height: '400px',
            width: '100%',
            gridColumn: 'span 1',
            boxShadow: '0 0 10px rgba(0, 0, 0, 0.1)',
          }}
        >
          <WeeklySpendChart />
        </Card>

        <Card
          title="Yang perlu di lakukan"
          style={{
            height: 'auto',
            width: '100%',
            gridColumn: 'span 2',
            overflowY: 'auto',
            boxShadow: '0 0 10px rgba(0, 0, 0, 0.1)',
          }}
        ><ListToDO/></Card>
      </div>

      <br />

      <div
      style={{
      display: "flex",
      flexDirection: "column",
      gap: "20px",
      width: "100%",
      maxHeight: "auto",
      boxShadow: "0 0 10px rgba(0, 0, 0, 0.1)",
    }}
      >
        <Card title="Pengeluaran Bulanan" style={{width: '100%' }}><SpendingBarChart/></Card>
      </div>
    </>
  );
}
