
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Bar } from "react-chartjs-2";
import "./ReportPage.css";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

function Report() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const selectedSubDivision = state?.subDivisionCode;

  const [villages, setVillages] = useState([]);
  const [akarniData, setAkarniData] = useState([]);
  const [vasuliData, setVasuliData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!selectedSubDivision) return;

    fetch(`https://sinchanbill-backend.vercel.app/api/village-summary/${selectedSubDivision}`)
      .then(res => res.json())
      .then(data => {
        const names = data.map(item => item.GName);
        const akarni = data.map(item => parseFloat(item.totalAkarni) || 0);
        const vasuli = data.map(item => parseFloat(item.totalVasuli) || 0);

        setVillages(names);
        setAkarniData(akarni);
        setVasuliData(vasuli);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });

  }, [selectedSubDivision]);

  const data = {
    labels: villages,
    datasets: [
      {
        label: "Akarni",
        data: akarniData,
        backgroundColor: "rgba(234, 21, 67, 0.6)"
      },
      {
        label: "Vasuli",
        data: vasuliData,
        backgroundColor: "rgba(22, 231, 68, 0.6)"
      }
    ]
  };



  const options = {
  responsive: true,
  plugins: {
    legend: { 
      position: "top",
      labels: {
        font: {
          size: 20
        }
      }
    },
    title: {
      display: true,
      text: "Village Wise Akarni & Vasuli Histogram",
      font: {
        size: 22,
        weight: "bold"
      }
    }
  },
  scales: {
    x: {
      title: {
        display: true,
        text: "Villages",   //  X-axis name
        font: {
          size: 18,
          weight: "bold"
        }
      }
    },
    y: {
      title: {
        display: true,
        text: "Amount",   // Y-axis name
        font: {
          size: 18,
          weight: "bold"
        }
      }
    }
  }
};

  if (loading) return <h2>Loading...</h2>;

 return (
  <div style={{ position: "relative", width: "95%", margin: "40px auto" }}>
    
    <button
      onClick={() => navigate("/home")}
      style={{
        position: "absolute",
        top: "-10px",
        left: "0",
        padding: "10px 18px",
        fontSize: "15px",
        fontWeight: "600",
        backgroundColor: " #007bff",
        color: "#fff",
        border: "none",
        borderRadius: "6px",
        cursor: "pointer"
      }}
    >
      ← Back
    </button>

    <Bar data={data} options={options} />
  </div>
);
}

export default Report;