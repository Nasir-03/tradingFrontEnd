import { Button } from "@/components/ui/button";
import { fetchMarketChart } from "@/state/coin/Action";
import { store } from "@/state/Store";
import React, { useEffect } from "react";
import ReactApexChart from "react-apexcharts";
import { useDispatch, useSelector } from "react-redux";

const timeSeries = [
  {
    keyword: "DIGITAL_CURRENCY_DAILY",
    key: "Time Series (Daily)",
    label: "1 Day",
    value: "1",
  },

  {
    keyword: "DIGITAL_CURRENCY_WEEKLY",
    key: "Weekly Time Series ",
    label: "1 week",
    value: "7",
  },

  {
    keyword: "DIGITAL_CURRENCY_MONTHLY",
    key: "Monthly Time Series",
    label: "1 month",
    value: "30",
  },

  {
    keyword: "DIGITAL_CURRENCY_YEARLY",
    key: "yearly Time Series",
    label: "1 year",
    value: "365",
  },
];

const StockChart = ({coinId}) => {

  const coin = useSelector(store => store.coin)

  // const series = [
  //   {
  //     data: coin.marketChart.data,
  //   },
  // ];

  const series = [{
  name: "Price",
  data: coin.marketChart.data || []
}];


  const options = {
    chart: {
      id: "area-datetime",
      type: "area",
      height: 350,
      zoom: { autoScaleYaxis: true },
    },
    dataLabels: { enabled: false },
    xaxis: { type: "datetime", tickAmount: 6 },
    colors: ["#758AA2"],
    tooltip: { theme: "dark" },
    fill: {
      type: "gradient",
      gradient: {
        shadeIntensity: 1,
        opacityFrom: 0.8,
        opacityTo: 0.9,
        stops: [0, 100],
      },
    },
  };

  const [activeLabel, setActiveLabel] = React.useState(timeSeries[0].label);

  // const handleActiveLabel = (label) => {
  //   setActiveLabel(label);
  // };

  const handleActiveLabel = (item) => {
  setActiveLabel(item.label);
  dispatch(fetchMarketChart({
    coinId,
    days: item.value,
    jwt: localStorage.getItem("jwt")
  }));
};


  const dispatch = useDispatch()

  useEffect(() => {
  if (coinId) {
    dispatch(fetchMarketChart({
      coinId,
      days: 30
    }));
  }
}, [coinId]);

useEffect(() => {
  console.log("Redux chart data =>", coin.marketChart.data);
}, [coin.marketChart.data]);



  return (
    <div>
      <div className="space-x-3">
        {timeSeries.map((item, index) => (
          <Button
            key={index}
            onClick={() => handleActiveLabel(item)}
            className={`rounded-2xl px-4 cursor-pointer transition-all ${
              activeLabel === item.label
                ? "bg-white text-black border border-white"
                : "bg-transparent text-white border border-gray-500"
            }`}
          >
            {item.label}
          </Button>
        ))}
      </div>
      <div>

        <ReactApexChart
          options={options}
          series={series}
          type="area"
          height={450}
        />
      </div>
    </div>
  );
};

export default StockChart;
