import React, { Component } from "react";

import Chart from "react-apexcharts";
class ApexChart extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      series: [
        {
          name: "PRODUCT C",
          data: [12, 15, 13, 6, 10, 14],
          //   backgroundColor: "#6C5DD3",
          //   backgroundBarColors: "red",
        },

        {
          name: "PRODUCT D",
          data: [8, 12, 8, 4, 12, 8],
        },
      ],

      options: {
        chart: {
          height: "auto",
          type: "bar",
          // height: 150,
          width: "5%",
          stacked: true,

          toolbar: {
            show: false,
          },
          zoom: {
            enabled: false,
          },
        },
        // track: {
        //   background: "#2B2B36",
        //   strokeWidth: "97%",
        //   margin: 5, // margin is in pixels
        //   dropShadow: {
        //     enabled: true,
        //     top: 2,
        //     left: 0,
        //     color: "#999",
        //     opacity: 1,
        //     blur: 2,
        //   },
        // },
        // style: {
        //   color: "#fff",
        //   background: "red",
        // },
        // backgroundBarColors: ["red", "blue"],
        // colors: ["red", "blue"],

        dataLabels: {
          enabled: false,
        },

        responsive: [
          {
            breakpoint: 480,
            options: {
              legend: {
                show: false,
              },
            },
          },
        ],
        plotOptions: {
          bar: {
            horizontal: false,
            borderRadius: 10,
            columnWidth: "40%",
          },
        },
        xaxis: {
          labels: {
            show: false,
          },
          axisTicks: {
            show: false,
          },
        },

        // axisBorder: {
        //   show: false,
        // },
        yaxis: {
          show: false,
        },
        legend: {
          show: false,
        },
        fill: {
          opacity: 1,
        },

        grid: {
          xaxis: {
            lines: {
              show: false,
            },
          },
          yaxis: {
            lines: {
              show: false,
            },
          },
        },
      },
    };
  }

  render() {
    return (
      <div id="chart">
        <Chart
          options={this.state.options}
          series={this.state.series}
          type="bar"
          // height={255}
          // width={"90%"}
        />
      </div>
    );
  }
}
export default ApexChart;
