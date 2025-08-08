import React from "react";
import "../assets/css/bar.css";
import { Table } from "react-bootstrap";
function Bar() {
  const studentdata = [
    {
      name: "Home Decore Range",
      class: (
        <div className="progress">
          <div
            className="progress-bar one"
            role="progressbar"
            aria-valuenow="70"
            aria-valuemin="0"
            aria-valuemax="100"
          >
            <span className="sr-only"></span>
          </div>
        </div>
      ),
      roolno: <button className="btn1">46%</button>,
    },
    {
      name: "Disney Princess Dress",
      class: (
        <div className="progress">
          <div
            className="progress-bar two"
            role="progressbar"
            aria-valuenow="70"
            aria-valuemin="0"
            aria-valuemax="100"
          >
            <span className="sr-only"></span>
          </div>
        </div>
      ),
      roolno: <button className="btn2">17%</button>,
    },
    {
      name: "Bathroom Essentials",
      class: (
        <div className="progress">
          <div
            className="progress-bar three"
            role="progressbar"
            aria-valuenow="70"
            aria-valuemin="0"
            aria-valuemax="100"
          >
            <span className="sr-only"></span>
          </div>
        </div>
      ),
      roolno: <button className="btn3">19%</button>,
    },
    {
      name: "Apple Smartwatch",
      class: (
        <div className="progress">
          <div
            className="progress-bar four"
            role="progressbar"
            aria-valuenow="70"
            aria-valuemin="0"
            aria-valuemax="100"
          >
            <span className="sr-only"></span>
          </div>
        </div>
      ),
      roolno: <button className="btn4">29%</button>,
    },
  ];

  return (
    <Table>
      <tbody>
        <tr>
          <td className="td">#</td>
          <td className="td">Name</td>
          <td className="td">Popularity</td>
          <td className="td">Sales</td>
        </tr>
        {studentdata.map((data, key) => (
          <tr key={key}>
            <td className="td1">0{key + 1}</td>
            <td className="td1">{data.name}</td>
            <td className="td1">{data.class}</td>
            <td className="td1">{data.roolno}</td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}
export default Bar;
