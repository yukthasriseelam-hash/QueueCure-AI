import {
 FaHome,
 FaUsers,
 FaChartLine,
 FaClock,
 FaCog
} from "react-icons/fa";

export default function Sidebar() {

 return (
  <div className="sidebar">

   <div className="logo">

    <div className="logo-icon">
      QC
    </div>

    <div>
      <h2>Queue Cure</h2>
      <p>Healthcare Intelligence</p>
    </div>

   </div>

   <ul>

    <li className="active">
      <FaHome /> Dashboard
    </li>

    <li>
      <FaUsers /> Patients
    </li>

    <li>
      <FaClock /> Queue
    </li>

    <li>
      <FaChartLine /> Analytics
    </li>

    <li>
      <FaCog /> Settings
    </li>

   </ul>

   <div className="sidebar-footer">

      <img
      src="https://i.pravatar.cc/80"
      alt="profile"
      />

      <h4>Yuktha Sri</h4>

      <p>Admin</p>

   </div>

  </div>
 );
}