import React from "react";
import { Column } from "@ant-design/plots";

const SpendingBarChart = () => {
  const data = [
    { category: "Makanan", value: 120 },
    { category: "Transport", value: 80 },
    { category: "Hiburan", value: 50 },
    { category: "Tagihan", value: 150 },
  ];

  const config = {
    data,
    xField: "category",
    yField: "value",
    colorField: "category",
  };

  return <Column {...config} />;
};

export default SpendingBarChart;
