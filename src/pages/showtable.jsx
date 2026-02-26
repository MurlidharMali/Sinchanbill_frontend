


import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./showtable.css";

function ShowTable() {
  const navigate = useNavigate();
  const { state } = useLocation();

  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    // If user opens page directly or refreshes
    if (!state) {
      navigate("/", { replace: true });
      return;
    }

    fetchTableData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchTableData = async () => {
    try {
      setErrorMsg("");

      const res = await fetch(
        `https://sinchanbill-backend.vercel.app/api/showtable?villageCode=${state.villageCode}`
      );

      if (!res.ok) {
        throw new Error("API error");
      }

      const data = await res.json();
      setRows(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("ShowTable Fetch Error:", err);
      setErrorMsg("❌ Failed to load Karkhana Bill data");
    } finally {
      setLoading(false);
    }
  };

  

  if (!state) return null;

  return (
    <div className="showtable-wrapper">
{/* 
      🔙 Back Button
      <button
        className="back-btn"
        onClick={() => navigate("/home", { replace: true })}
      >
        ← Back
      </button>


<button
  onClick={async () => {
    try {
      const response = await fetch(
        `https://sinchanbill-backend.vercel.app/api/showtable/download-all?villageCode=${state.villageCode}`
      );

      if (!response.ok) {
        throw new Error("Download failed");
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;
      link.download = "Village_Bills.zip";
      document.body.appendChild(link);
      link.click();
      link.remove();

      window.URL.revokeObjectURL(url);
    } catch (error) {
      alert("Download failed");
      console.error(error);
    }
  }}
>
  Download All Bills (ZIP)
</button> */}

<div className="button-row">
  <button
    className="back-btn"
    onClick={() => navigate("/home", { replace: true })}
  >
    ← Back
  </button>
<button
  className="download-btn"
  style={{
    backgroundColor: downloading ? "#4CAF50" : "",   // filled color while processing
    color: downloading ? "#fff" : "",
    cursor: downloading ? "not-allowed" : "pointer"
  }}
  disabled={downloading}
  onClick={async () => {
    try {
      setDownloading(true);   // 🔹 start color fill

      const response = await fetch(
        `https://sinchanbill-backend.vercel.app/api/showtable/download-all?villageCode=${state.villageCode}`
      );

      if (!response.ok) {
        throw new Error("Download failed");
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;
      link.download = "Village_Bills.zip";
      document.body.appendChild(link);
      link.click();
      link.remove();

      window.URL.revokeObjectURL(url);
    } catch (error) {
      alert("Download failed");
      console.error(error);
    } finally {
      setDownloading(false);  // 🔹 reset color after complete
    }
  }}
>
  {downloading ? "Downloading..." : "Download All Bills (ZIP)"}
</button>
</div>


      {/* ℹ️ Selected Information */}
      <div className="info-card">
        <h3>Selected Information</h3>

        <p><b>State:</b> {state.stateLabel}</p>
        <p><b>Corporation:</b> {state.corporationLabel}</p>
        <p><b>Region:</b> {state.regionLabel}</p>
        <p><b>Circle:</b> {state.circleLabel}</p>
        <p><b>Division:</b> {state.divisionLabel}</p>
        <p><b>Sub Division:</b> {state.subDivisionLabel}</p>
        <p><b>Village:</b> {state.villageLabel}</p>
      </div>

      {/* 📋 Table */}
      <h3 className="table-title">Karkhana Bill Details</h3>
      
       {loading ? (
        <p>Loading...</p>
      ) : errorMsg ? (
        <p style={{ color: "red" }}>{errorMsg}</p>
      ) : (
        <table className="data-table">
          <thead>
            <tr>
              <th>SI.No</th>
              {/* <th>Sr No</th> */}
              <th>KNO</th>
              <th>GName</th>  
              <th>Farmer Name</th>
              <th>Consumer No</th>
              <th>Area (Ha)</th>
              <th>Akararik</th>
              <th>Vasuli</th>
              <th>Gut</th>
              <th>Upgat</th>
              <th>From Date</th>
              <th>To Date</th>
            </tr>
          </thead>

          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td colSpan="11" align="center">
                  No Data Found
                </td>
              </tr>
            ) : (
              rows.map((row, index) => (
                <tr key={index}>
                  <td>{index + 1}</td>
                  {/* <td>{row.srno}</td> */}
                  <td>{row.kno}</td>
                  <td>{row.GName}</td>
                  <td>{row.fname}</td>
                  <td>{row.ConsumerNo}</td>
                  <td>{row.areaha}</td>
                  <td>{row.akaranik ? Number(row.akaranik).toFixed(2) : "0.00"}</td>
                  <td>{row.vasuli}</td>
                  <td>{row.gut}</td>
                  <td>{row.upgat}</td>
                 <td>{row.frdate ? row.frdate.split("T")[0] : "-"}</td>
                  <td>{row.tdate ? row.tdate.split("T")[0] : "-"}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default ShowTable;
