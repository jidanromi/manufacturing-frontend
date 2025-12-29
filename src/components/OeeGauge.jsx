import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement } from "chart.js";

ChartJS.register(ArcElement);

function OeeGauge({ value }) {
    const data = {
        labels: ["Used", "Remaining"],
        datasets: [
            {
                data: [value, 100 - value],
                backgroundColor: ["#22c55e", "#1e293b"],
                borderWidth: 0,
            },
        ],
    };

    const options = {
        cutout: "50%", // bikin lebih tipis
        responsive: false, // supaya width/height bekerja
    };

    return (
        <div style={{ width: "300px", height: "300px", margin: "0 auto" }}>
            <Doughnut data={data} options={options} />
            <p style={{ textAlign: "center", marginTop: "10px", fontSize: "28px" }}>
                {value}%
            </p>
        </div>
    );
}

export default OeeGauge;
