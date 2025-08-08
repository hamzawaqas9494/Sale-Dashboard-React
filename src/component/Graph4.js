import React, { Component } from "react";

import Chart from "react-apexcharts";
class ApexChart extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      series: [80],
      options: {
        chart: {
          type: "radialBar",
          offsetY: -20,
          sparkline: {
            enabled: true,
          },
        },
        plotOptions: {
          radialBar: {
            startAngle: -90,
            endAngle: 90,
            track: {
              background: "#2B2B36",
              strokeWidth: "97%",

              margin: 5,
            },
            dataLabels: {
              name: {
                show: false,
              },
              value: {
                offsetY: -2,
                fontSize: "30px",
                color: "White",
              },
            },

            // hollow: {
            //   margin: 5,
            //   size: "50%",
            //   background: "red",
            //   image: undefined,
            //   imageWidth: 150,
            //   imageHeight: 150,
            //   imageOffsetX: 0,
            //   imageOffsetY: 0,
            //   imageClipped: true,
            //   position: "front",
            //   dropShadow: {
            //     enabled: false,
            //     top: 0,
            //     left: 0,
            //     blur: 3,
            //     opacity: 0.5,
            //   },
            // },
          },
        },
        grid: {
          padding: {
            top: -10,
          },
        },
        // fill: {
        //   type: "gradient",
        //   gradient: {
        //     shade: "dark",
        //     shadeIntensity: 0.4,
        //     inverseColors: false,
        //     opacityFrom: 1,
        //     opacityTo: 1,
        //     stops: [0, 50, 53, 91],
        //   },
        // },
        // labels: ["Average Results"],
      },
    };
  }

  render() {
    return (
      <div id="chart">
        <Chart
          options={this.state.options}
          series={this.state.series}
          type="radialBar"
          height={200}
          width={"100%"}
        />
      </div>
    );
  }
}

export default ApexChart;
