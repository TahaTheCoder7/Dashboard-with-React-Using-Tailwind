import { useState } from 'react'
import './App.css'

function Sidebar() {
  return (
    <div className="w-full md:w-48 p-4 text-xs text-white flex flex-col space-y-2" style={{ background: "#171a2e" }}>
      <h1 className="text-base font-bold">CRM Dashboard</h1>
      <p className="font-bold text-pink-400">PROFILE</p>
      <p className="font-bold text-pink-400">REPPORT</p>
      <p className="p-2" style={{ background: "#43305f" }}>Graphs</p>
      <p>Texts</p>
      <p className="font-bold text-pink-400">CHANNELS</p>
      <p>Email</p>
      <p>Phone Call</p>
      <p>Online Chat</p>
      <p className="font-bold text-pink-400">TICKETS STATUS</p>
      <p>Created</p>
      <p>Oppen</p>
      <p>Responded</p>
      <p>Solved <span className="rounded-full px-2 bg-pink-400">new</span></p>
      <p>Other</p>
      <p>Deleted</p>
      <p className="pt-6 mt-auto font-bold">Full Tickets Report</p>
      <button className="w-full rounded-full py-1 bg-purple-400">Download</button>
    </div>
  );
}

function TopCards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-white text-center">
      <div className="rounded-xl p-4 bg-purple-400 flex flex-col justify-center">
        <p className="text-xs">Avg First Reply Time</p>
        <p className="text-3xl font-bold">30h 15min</p>
      </div>
      <div className="rounded-xl p-4 bg-teal-400 flex flex-col justify-center">
        <p className="text-xs">Avg Full Resolve Time</p>
        <p className="text-3xl font-bold">22h 40min</p>
      </div>
      <div className="text-xs flex flex-col gap-2">
        <p className="rounded-xl p-3 text-left" style={{ background: "#171d33" }}>Messages -20%</p>
        <p className="rounded-xl p-3 text-left" style={{ background: "#171d33" }}>Emails +33%</p>
      </div>
    </div>
  );
}

function LineChart() {
  return (
    <div className="flex-grow flex flex-col rounded-xl p-4 text-white text-xs" style={{ background: "#171d33" }}>
      <p className="font-bold">Tickets Created vs Tickets Solved</p>
      <p className="text-right">
        <span className="text-blue-400">Solved</span> / <span className="text-purple-400">Created</span> (Max = 68)
      </p>
      <svg viewBox="0 0 300 100" preserveAspectRatio="none" className="w-full h-40 flex-grow">
        <polyline fill="none" stroke="#62b4ee" strokeWidth="2"
          points="0,95 25,68 40,74 75,52 110,76 140,70 165,77 200,60 225,35 260,50 280,45 300,62 325,40" />
        <polyline fill="none" stroke="#b566e8" strokeWidth="2" strokeDasharray="3"
          points="0,97 25,75 40,80 75,62 110,82 140,77 165,83 200,72 225,52 260,62 280,57 300,75" />
      </svg>
      <p className="flex justify-between">
        <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span><span>Jul</span>
      </p>
    </div>
  );
}

function Donuts() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-white text-xs">
      <div className="rounded-xl p-4" style={{ background: "#171d33" }}>
        <p className="font-bold mb-3">Tickets By Type</p>
        <div className="flex items-center justify-around gap-2">
        <div className="w-32 h-32 flex-shrink-0 rounded-full p-5"
          style={{ background: "conic-gradient(#146c9c 25%, #00fff0 0 37%, #003cff 0 56%, #0090ff 0)" }}>
          <div className="w-full h-full rounded-full" style={{ background: "#171d33" }}></div>
        </div>
          <div className="space-y-2">
          <p><span style={{ color: "#00fff0" }}>●</span> Sales 12%</p>
          <p><span style={{ color: "#146c9c" }}>●</span> Setup 25%</p>
          <p><span style={{ color: "#0090ff" }}>●</span> Bug 44%</p>
          <p><span style={{ color: "#003cff" }}>●</span> Features 19%</p>
        </div>
        </div>
      </div>
      <div className="rounded-xl p-4" style={{ background: "#171d33" }}>
        <p className="font-bold mb-3">New Tickets vs Returned Tickets</p>
        <div className="flex items-center justify-around gap-2">
        <div className="w-32 h-32 flex-shrink-0 rounded-full p-3"
          style={{ background: "conic-gradient(#b000ff 38%, #d914cc 0)" }}>
          <div className="w-full h-full rounded-full flex items-center justify-center" style={{ background: "#171d33" }}>
            Returned 1,200
          </div>
        </div>
          <div className="space-y-2">
          <p><span style={{ color: "#b000ff" }}>●</span> New 38.2%</p>
          <p><span style={{ color: "#d914cc" }}>●</span> Returned 62.8%</p>
        </div>
        </div>
      </div>
    </div>
  );
}

function RightSide() {
  return (
    <div className="w-full xl:w-72 h-full flex flex-col gap-4 text-white text-xs">
      <div className="rounded-xl p-4" style={{ background: "#171d33" }}>
        <p className="font-bold">First Reply and Full Resolve Time</p>
        <p className="mt-2 text-teal-400">04 October: 2.5 hours</p>
        <svg viewBox="0 0 200 80" className="w-full h-24">
          <polygon fill="#7868e6" points="0,40 30,50 60,55 90,40 120,35 150,55 200,35 200,80 0,80" />
          <polygon fill="#12a6d8" opacity="0.7" points="0,55 40,65 100,10 160,55 200,20 200,80 0,80" />
        </svg>
        <p className="mt-2">View full statement</p>
      </div>
      <div className="flex-grow flex flex-col rounded-xl p-4" style={{ background: "#171d33" }}>
        <p className="font-bold mb-3">Number of Tickets / Week Day</p>
        <div className="flex items-end justify-between h-48 flex-grow px-2">
          <div className="w-4 bg-teal-400" style={{ height: "60%" }}></div>
          <div className="w-4 bg-teal-400" style={{ height: "15%" }}></div>
          <div className="w-4 bg-teal-400" style={{ height: "75%" }}></div>
          <div className="w-4 bg-teal-400" style={{ height: "45%" }}></div>
          <div className="w-4 bg-teal-400" style={{ height: "92%" }}></div>
          <div className="w-4 bg-teal-400" style={{ height: "60%" }}></div>
        </div>
        <p className="flex justify-between">
          <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span>
        </p>
      </div>
    </div>
  );
}

export default function CrmDashboard() {
  return (
    <div className="flex flex-col md:flex-row min-h-screen xl:h-screen xl:overflow-hidden" style={{ background: "#121527" }}>
      <Sidebar />
      <div className="flex-1 min-w-0 flex flex-col xl:flex-row">
        <div className="flex-1 min-w-0 flex flex-col gap-4 p-4">
          <TopCards />
          <LineChart />
          <Donuts />
        </div>
        <div className="p-4 xl:pl-0">
          <RightSide />
        </div>
      </div>
    </div>
  );
}