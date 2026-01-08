import React from "react";
import "./Dashboard.css";
import { FaRegCalendarAlt, FaRegClock, FaBookOpen, FaCheckCircle, FaUserGraduate } from "react-icons/fa";

const menuItems = [
  { name: "O'quv reja", icon: <FaBookOpen /> },
  { name: "Dars jadvali", icon: <FaRegCalendarAlt /> },
  { name: "Nazorat jadvali", icon: <FaCheckCircle /> },
  { name: "Fan tanlovi", icon: <FaCheckCircle /> },
  { name: "Fanlar resurslari", icon: <FaBookOpen /> },
  { name: "Unilibrary", icon: <FaBookOpen /> },
];

const studyActivities = [
  { name: "Davomat", icon: <FaRegClock /> },
  { name: "O'zlashtirish", icon: <FaCheckCircle /> },
  { name: "Reyting daftarcha", icon: <FaBookOpen /> },
  { name: "Imtihonlar", icon: <FaCheckCircle /> },
  { name: "Bitiruv ishi", icon: <FaUserGraduate /> },
];

export default function Dashboard() {
  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <h2 className="sidebar-title">HEMIS Student</h2>
        <ul className="sidebar-menu">
          <li className="menu-item">O'quv reja</li>
          <li className="menu-item">Qayta o'qish</li>
          <li className="menu-item">Talaba ma'lumoti</li>
          <li className="menu-item">Moliya to'lov</li>
          <li className="menu-item">Xabarlar</li>
          <li className="menu-item">Tizim</li>
          <li className="menu-item">Elektron kutubxona</li>
        </ul>
      </aside>
      {/* Main Content */}
      <main className="main-content">
        {/* Announcements & News */}
        <div className="top-section">
          <div className="announcement">
            <h3>E'lonlar</h3>
            <p>Announcements are empty</p>
          </div>
          <div className="news">
            <h3>Yangiliklar</h3>
            <p>News is empty</p>
          </div>
        </div>
        
        <div className="section">
          <h3 className="section-title">Fanlar va resurslar</h3>
          <div className="grid-container">
            {menuItems.map((item, index) => (
              <div key={index} className="grid-item">
                <div className="icon">{item.icon}</div>
                <span className="item-text">{item.name}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="section">
          <h3 className="section-title">O'quv faoliyati</h3>
          <div className="grid-container">
            {studyActivities.map((item, index) => (
              <div key={index} className="grid-item">
                <div className="icon">{item.icon}</div>
                <span className="item-text">{item.name}</span>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}