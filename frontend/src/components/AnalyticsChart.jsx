import {
 ResponsiveContainer,
 BarChart,
 Bar,
 XAxis,
 YAxis,
 Tooltip
} from "recharts";

const data = [
 { name: "Waiting", value: 8 },
 { name: "Current", value: 1 },
 { name: "Completed", value: 15 }
];

export default function AnalyticsChart() {

 return (

  <div className="chart-card">

   <h2>Queue Analytics</h2>

   <ResponsiveContainer
    width="100%"
    height={250}
   >

    <BarChart data={data}>

     <XAxis dataKey="name" />

     <YAxis />

     <Tooltip />

     <Bar
      dataKey="value"
      fill="#3B82F6"
     />

    </BarChart>

   </ResponsiveContainer>

  </div>

 );
}