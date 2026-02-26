
// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import "./Home.css";


// import { Pie } from "react-chartjs-2";
// import {
//   Chart as ChartJS,
//   ArcElement,
//   Tooltip,
//   Legend
// } from "chart.js";

// ChartJS.register(ArcElement, Tooltip, Legend);

// function Home() {
//   const navigate = useNavigate();

//   // ================= DROPDOWN STATES =================
//   const [states, setStates] = useState([]);
//   const [selectedState, setSelectedState] = useState("");

//   const [orgs, setOrgs] = useState([]);
//   const [selectedOrg, setSelectedOrg] = useState("");

//   const [regions, setRegions] = useState([]);
//   const [selectedRegion, setSelectedRegion] = useState("");

//   const [boards, setBoards] = useState([]);
//   const [selectedBoard, setSelectedBoard] = useState("");

//   const [divisions, setDivisions] = useState([]);
//   const [selectedDivision, setSelectedDivision] = useState("");

//   const [subDivisions, setSubDivisions] = useState([]);
//   const [selectedSubDivision, setSelectedSubDivision] = useState("");

//   const [villages, setVillages] = useState([]);
//   const [selectedVillage, setSelectedVillage] = useState("");

//   const [errorMsg, setErrorMsg] = useState("");
//   const [totalAkarni, setTotalAkarni] = useState(0);
// const [totalVasuli, setTotalVasuli] = useState(0);

// const [subTotalAkarni, setSubTotalAkarni] = useState(0);
// const [subTotalVasuli, setSubTotalVasuli] = useState(0);

// const remaining = totalAkarni - totalVasuli;

// const paidPercent =
//   totalAkarni > 0
//     ? ((totalVasuli / totalAkarni) * 100).toFixed(2)
//     : 0;

// const remainingPercent =
//   totalAkarni > 0
//     ? ((remaining / totalAkarni) * 100).toFixed(2)
//     : 0;

// // 🔥 Decide which data to show
// const isVillageSelected = selectedVillage && selectedVillage !== "";

// const chartAkarni = isVillageSelected
//   ? totalAkarni
//   : subTotalAkarni;

// const chartVasuli = isVillageSelected
//   ? totalVasuli
//   : subTotalVasuli;

// const chartRemaining = chartAkarni - chartVasuli;

// const dynamicPieData = {
//   labels: ["Vasuli", "Remaining"],
//   datasets: [
//     {
//       data: [chartVasuli, chartRemaining],
//       backgroundColor: ["#4CAF50", "#FF5252"],
//       borderWidth: 1
//     }
//   ]
// };
//   // ================= INITIAL LOAD =================
//   useEffect(() => {
//     setStates([{ code: "MH", name: "Maharashtra" }]);
//     setSelectedState("MH");
//   }, []);

//   // ================= LOAD CORPORATIONS =================
//   useEffect(() => {
//     fetch("https://sinchanbill-backend.vercel.app/api/main-orgs")
//       .then((res) => res.json())
//       .then((data) => {
//         const list = data || [];
//         setOrgs(list);
//         setSelectedOrg(list.length ? list[0].SNum : "");
//       })
//       .catch(() => {
//         setOrgs([]);
//         setSelectedOrg("");
//       });
//   }, []);

//   // ================= LOAD REGIONS =================
//   useEffect(() => {
//     setBoards([]);
//     setSelectedBoard("");
//     setDivisions([]);
//     setSelectedDivision("");
//     setSubDivisions([]);
//     setSelectedSubDivision("");
//     setVillages([]);
//     setSelectedVillage("");

//     if (!selectedOrg) {
//       setRegions([]);
//       setSelectedRegion("");
//       return;
//     }

//     fetch(`https://sinchanbill-backend.vercel.app/api/regions/${selectedOrg}`)
//       .then((res) => res.json())
//       .then((data) => {
//         const list = data || [];
//         setRegions(list);
//         setSelectedRegion(list.length ? list[0].SNum : "");
//       })
//       .catch(() => {
//         setRegions([]);
//         setSelectedRegion("");
//       });
//   }, [selectedOrg]);

//   // ================= LOAD BOARDS =================
//   useEffect(() => {
//     setDivisions([]);
//     setSelectedDivision("");
//     setSubDivisions([]);
//     setSelectedSubDivision("");
//     setVillages([]);
//     setSelectedVillage("");

//     if (!selectedRegion) {
//       setBoards([]);
//       setSelectedBoard("");
//       return;
//     }

//     fetch(`https://sinchanbill-backend.vercel.app/api/boards/${selectedRegion}`)
//       .then((res) => res.json())
//       .then((data) => {
//         const list = data || [];
//         setBoards(list);
//         setSelectedBoard(list.length ? list[0].SNum : "");
//       })
//       .catch(() => {
//         setBoards([]);
//         setSelectedBoard("");
//       });
//   }, [selectedRegion]);

//   // ================= LOAD DIVISIONS =================
//   useEffect(() => {
//     setSubDivisions([]);
//     setSelectedSubDivision("");
//     setVillages([]);
//     setSelectedVillage("");

//     if (!selectedBoard) {
//       setDivisions([]);
//       setSelectedDivision("");
//       return;
//     }

//     fetch(`https://sinchanbill-backend.vercel.app/api/divisions/${selectedBoard}`)
//       .then((res) => res.json())
//       .then((data) => {
//         const list = data || [];
//         setDivisions(list);
//         setSelectedDivision(list.length ? list[0].SNum : "");
//       })
//       .catch(() => {
//         setDivisions([]);
//         setSelectedDivision("");
//       });
//   }, [selectedBoard]);

//   // ================= LOAD SUB DIVISIONS =================
//   useEffect(() => {
//     setVillages([]);
//     setSelectedVillage("");

//     if (!selectedDivision) {
//       setSubDivisions([]);
//       setSelectedSubDivision("");
//       return;
//     }

//     fetch(`https://sinchanbill-backend.vercel.app/api/subdivisions/${selectedDivision}`)
//       .then((res) => res.json())
//       .then((data) => {
//         const list = data || [];
//         setSubDivisions(list);
//         setSelectedSubDivision(list.length ? list[0].SNum : "");
//       })
//       .catch(() => {
//         setSubDivisions([]);
//         setSelectedSubDivision("");
//       });
//   }, [selectedDivision]);

//   // ================= LOAD VILLAGES =================
//   useEffect(() => {
//     if (!selectedSubDivision) {
//       setVillages([]);
//       setSelectedVillage("");
//       return;
//     }

//     if (selectedSubDivision !== "ALL") {
//       fetch(
//         `https://sinchanbill-backend.vercel.app/api/villages/by-prefix5/${selectedSubDivision}`,
//       )
//         .then((res) => res.json())
//         .then((data) => setVillages(data || []))
//         .catch(() => setVillages([]));
//     } else {
//       const divisionParam = selectedDivision || "ALL";
//       fetch(`https://sinchanbill-backend.vercel.app/api/villages/by-division/${divisionParam}`)
//         .then((res) => res.json())
//         .then((data) => setVillages(data || []))
//         .catch(() => setVillages([]));
//     }
//   }, [selectedSubDivision, selectedDivision]);

//   useEffect(() => {
//   if (selectedSubDivision && selectedDivision) {
//     fetchSubdivisionSummary(selectedSubDivision);
//   }
// }, [selectedSubDivision, selectedDivision]);

//   // ==================== HANDLERS ====================
//   const handleCorporationChange = (value) => {
//     setSelectedOrg(value);
//     // Child dropdowns will reset in useEffect
//   };

//   const handleRegionChange = (value) => {
//     setSelectedRegion(value);
//     // Child dropdowns will reset in useEffect
//   };

//   const handleCircleChange = (value) => {
//     setSelectedBoard(value);
//     // Child dropdowns will reset in useEffect
//   };

//   const handleDivisionChange = (value) => {
//     setSelectedDivision(value);
//     // Child dropdowns will reset in useEffect
//   };

//   const handleSubDivisionChange = (value) => {
//     setSelectedSubDivision(value);
//     // Child dropdowns will reset in useEffect
//   };

//   // ================= SUMMARY FETCH =================
// const fetchSummary = async (villageCode) => {
//   try {
//     const res = await fetch(
//       `https://sinchanbill-backend.vercel.app/api/showtable?villageCode=${villageCode || "ALL"}`
//     );

//     const data = await res.json();

//     const totalA = data.reduce(
//       (sum, row) => sum + (parseFloat(row.akaranik) || 0),
//       0
//     );

//     const totalV = data.reduce(
//       (sum, row) => sum + (parseFloat(row.vasuli) || 0),
//       0
//     );

//     setTotalAkarni(totalA);
//     setTotalVasuli(totalV);
//   } catch (err) {
//     console.error("Summary error:", err);
//   }
// };


// const fetchSubdivisionSummary = async (subDivisionCode) => {
//   try {
//     const res = await fetch(
//       `https://sinchanbill-backend.vercel.app/api/subdivision-summary/${subDivisionCode}`
//     );
//     const data = await res.json();

//     setSubTotalAkarni(data.totalAkarni || 0);
//     setSubTotalVasuli(data.totalVasuli || 0);
//   } catch (err) {
//     console.error(err);
//   }
// };

//   const handleShow = () => {
//     setErrorMsg("");

//     // 🔹 FIND INDEXES (for numbering)
//     const corpIndex = orgs.findIndex((o) => o.SNum === selectedOrg);
//     const regIndex = regions.findIndex((r) => r.SNum === selectedRegion);
//     const cirIndex = boards.findIndex((b) => b.SNum === selectedBoard);
//     const divIndex = divisions.findIndex((d) => d.SNum === selectedDivision);
//     const subIndex = subDivisions.findIndex(
//       (s) => s.SNum === selectedSubDivision,
//     );
//     const vilIndex = villages.findIndex((v) => v.GavNum === selectedVillage);

//     // 🔹 BUILD UI LABELS
//     const stateLabel = "01 Maharashtra";

//     const corporationLabel =
//       corpIndex !== -1
//         ? `${String(corpIndex + 1).padStart(2, "0")} ${orgs[corpIndex].ofcname}`
//         : "00 All Corporations";

//     const regionLabel =
//       regIndex !== -1
//         ? `${String(regIndex + 1).padStart(2, "0")} ${regions[regIndex].ofcname}`
//         : "00 All Regions";

//     const circleLabel =
//       cirIndex !== -1
//         ? `${String(cirIndex + 1).padStart(2, "0")} ${boards[cirIndex].ofcname}`
//         : "00 All Circles";

//     const divisionLabel =
//       divIndex !== -1
//         ? `${String(divIndex + 1).padStart(2, "0")} ${divisions[divIndex].ofcname}`
//         : "00 All Divisions";

//     const subDivisionLabel =
//       subIndex !== -1
//         ? `${String(subIndex + 1).padStart(2, "0")} ${subDivisions[subIndex].ofcname}`
//         : "00 All Sub Divisions";

//     const villageLabel =
//       vilIndex !== -1
//         ? `${String(vilIndex + 1).padStart(2, "0")} (${villages[vilIndex].GavNum}) ${villages[vilIndex].GName}`
//         : "00 All Villages";


  
//     // 🔹 NAVIGATE TO SHOWTABLE
//     navigate("/showtable", {
//       state: {
//         stateLabel,
//         corporationLabel,
//         regionLabel,
//         circleLabel,
//         divisionLabel,
//         subDivisionLabel,
//         villageLabel,

//         // 🔹 codes used by ShowTable API
//         divisionCode: selectedDivision || "ALL",
//         subDivisionCode: selectedSubDivision || "ALL",
//         villageCode: selectedVillage || "ALL",
//       },
//     });
//   };

//   return (
//   <div className="home-page-wrapper">
//     <div className="home-main-layout">

//       {/* 🔴 LEFT SIDE FILTER */}
//       <div className="filter-wrapper">
//         <div className="form-grid">

//           <div className="form-col">
//             {/* State */}
//             <div className="field">
//               <label>State</label>
//               <select
//                 value={selectedState}
//                 onChange={(e) => setSelectedState(e.target.value)}
//               >
//                 {states.map((s) => (
//                   <option key={s.code} value={s.code}>
//                     {s.name}
//                   </option>
//                 ))}
//               </select>
//             </div>

//             {/* Corporation */}
//             <div className="field">
//               <label>Corporation</label>
//               <select
//                 value={selectedOrg}
//                 onChange={(e) => handleCorporationChange(e.target.value)}
//               >
//                 {orgs.map((o, i) => (
//                   <option key={o.SNum} value={o.SNum}>
//                     {String(i + 1).padStart(2, "0")} {o.ofcname}
//                   </option>
//                 ))}
//                 <option value="ALL">00 All Corporations</option>
//               </select>
//             </div>

//             {/* Region */}
//             <div className="field">
//               <label>Region</label>
//               <select
//                 value={selectedRegion}
//                 onChange={(e) => handleRegionChange(e.target.value)}
//               >
//                 {regions.map((r, i) => (
//                   <option key={r.SNum} value={r.SNum}>
//                     {String(i + 1).padStart(2, "0")} {r.ofcname}
//                   </option>
//                 ))}
//                 <option value="ALL">00 All Regions</option>
//               </select>
//             </div>

//             {/* Circle */}
//             <div className="field">
//               <label>Circle</label>
//               <select
//                 value={selectedBoard}
//                 onChange={(e) => handleCircleChange(e.target.value)}
//               >
//                 {boards.map((b, i) => (
//                   <option key={b.SNum} value={b.SNum}>
//                     {String(i + 1).padStart(2, "0")} {b.ofcname}
//                   </option>
//                 ))}
//                 <option value="ALL">00 All Circles</option>
//               </select>
//             </div>
//           </div>

//           <div className="form-col">
//             {/* Division */}
//             <div className="field">
//               <label>Division</label>
//               <select
//                 value={selectedDivision}
//                 onChange={(e) => handleDivisionChange(e.target.value)}
//               >
//                 {divisions.map((d, i) => (
//                   <option key={d.SNum} value={d.SNum}>
//                     {String(i + 1).padStart(2, "0")} {d.ofcname}
//                   </option>
//                 ))}
//                 <option value="ALL">00 All Divisions</option>
//               </select>
//             </div>

//             {/* SubDivision */}
//             <div className="field">
//               <label>Sub Division</label>
//               <select
//                 value={selectedSubDivision}
//                 onChange={(e) => handleSubDivisionChange(e.target.value)}
//               >
//                 {subDivisions.map((s, i) => (
//                   <option key={s.SNum} value={s.SNum}>
//                     {String(i + 1).padStart(2, "0")} {s.ofcname}
//                   </option>
//                 ))}
//                 <option value="ALL">00 All Sub Divisions</option>
//               </select>
//             </div>

//             {/* Village */}
//             <div className="field">
//               <label>Village</label>
//               <select
//                 value={selectedVillage}
//                 onChange={(e) => {
//                   const value = e.target.value;
//                   setSelectedVillage(value);
//                   fetchSummary(value);
//                 }}
//               >
//                 <option value="">00 All Villages</option>
//                 {villages.map((v, i) => (
//                   <option key={v.GavNum} value={v.GavNum}>
//                     {String(i + 1).padStart(2, "0")} ({v.GavNum}) {v.GName}
//                   </option>
//                 ))}
//               </select>
//             </div>
//           </div>
//         </div>

//         <div className="btn-wrapper">
//   <button className="action-btn show-btn" onClick={handleShow}>
//     📋 Show
//   </button>

//   <button
//     className="action-btn report-btn"
//     onClick={() =>
//       navigate("/report", {
//         state: { subDivisionCode: selectedSubDivision }
//       })
//     }
//   >
//     📊 Graph
//   </button>
// </div>
//       </div>

//       {/* 🔵 RIGHT SIDE PIE */}
//       <div className="chart-container">
//         <div className="chart-box">
//           <h3>
//             {isVillageSelected
//               ? "Village Collection"
//               : "Subdivision Total Collection"}
//           </h3>

//           <div className="pie-wrapper">
//             <Pie data={dynamicPieData} options={{ maintainAspectRatio: false }} />
//           </div>

//           <div className="chart-info">
//             <p><b>Total Akarnik:</b> {chartAkarni.toFixed(2)}</p>
//             <p><b>Total Vasuli:</b> {chartVasuli.toFixed(2)}</p>
//           </div>
//         </div>
//       </div>

//     </div>
//   </div>
// );
// }

// export default Home;


















import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

import { Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

function Home() {
  const navigate = useNavigate();

  // ================= DROPDOWN STATES =================
  const [states, setStates] = useState([]);
  const [selectedState, setSelectedState] = useState("");

  const [orgs, setOrgs] = useState([]);
  const [selectedOrg, setSelectedOrg] = useState("");

 const [regions, setRegions] = useState([]);
const [selectedRegion, setSelectedRegion] = useState("");

  const [boards, setBoards] = useState([]);
  const [selectedBoard, setSelectedBoard] = useState("");

  const [divisions, setDivisions] = useState([]);
  const [selectedDivision, setSelectedDivision] = useState("");

  const [subDivisions, setSubDivisions] = useState([]);
  const [selectedSubDivision, setSelectedSubDivision] = useState("");

  const [villages, setVillages] = useState([]);
  const [selectedVillage, setSelectedVillage] = useState("");

  const [errorMsg, setErrorMsg] = useState("");
  const [totalAkarni, setTotalAkarni] = useState(0);
const [totalVasuli, setTotalVasuli] = useState(0);

const [subTotalAkarni, setSubTotalAkarni] = useState(0);
const [subTotalVasuli, setSubTotalVasuli] = useState(0);

const remaining = totalAkarni - totalVasuli;

const paidPercent =
  totalAkarni > 0
    ? ((totalVasuli / totalAkarni) * 100).toFixed(2)
    : 0;

const remainingPercent =
  totalAkarni > 0
    ? ((remaining / totalAkarni) * 100).toFixed(2)
    : 0;

const isVillageSelected = selectedVillage !== "";

let chartAkarni = 0;
let chartVasuli = 0;

if (isVillageSelected) {
  // ✅ Village level
  chartAkarni = totalAkarni;
  chartVasuli = totalVasuli;
} else {
  // ✅ Subdivision level (single OR ALL)
  chartAkarni = subTotalAkarni;
  chartVasuli = subTotalVasuli;
}
const chartRemaining = chartAkarni - chartVasuli;
const dynamicPieData = {
  labels: ["Vasuli", "Remaining"],
  datasets: [
    {
      data: [chartVasuli, chartRemaining],
      backgroundColor: ["#4CAF50", "#FF5252"],
      borderWidth: 1
    }
  ]
};

const loadDropdownData = async ({
  parentValue,
  apiUrl,
  setList,
  setSelected,
  isAllLevel = false
}) => {
  try {
    if (!parentValue) {
      setList([]);
      setSelected("");
      return;
    }

    //  If parent is ALL → load full list but select ALL
    const url =
      parentValue === "ALL"
        ? `${apiUrl}/ALL`
        : `${apiUrl}/${parentValue}`;

    const res = await fetch(url);
    const data = await res.json();
    const list = data || [];

    setList(list);

    if (parentValue === "ALL" && isAllLevel) {
      setSelected("ALL");
    } else {
      setSelected(list.length ? list[0].SNum : "");
    }
  } catch (error) {
    console.error("Dropdown load error:", error);
    setList([]);
    setSelected("");
  }
};
  // ================= INITIAL LOAD =================
  useEffect(() => {
    setStates([{ code: "MH", name: "Maharashtra" }]);
    setSelectedState("MH");
  }, []);

  // ================= LOAD CORPORATIONS =================
  useEffect(() => {
    fetch("https://sinchanbill-backend.vercel.app/api/main-orgs")
      .then((res) => res.json())
      .then((data) => {
        const list = data || [];
        setOrgs(list);
        setSelectedOrg(list.length ? list[0].SNum : "");
      })
      .catch(() => {
        setOrgs([]);
        setSelectedOrg("");
      });
  }, []);

 

  // ================= LOAD REGIONS =================

useEffect(() => {
  loadDropdownData({
    parentValue: selectedOrg,
    apiUrl: "https://sinchanbill-backend.vercel.app/api/regions",
    setList: setRegions,
    setSelected: setSelectedRegion,
    isAllLevel: true
  });
}, [selectedOrg]);

  // // ================= LOAD BOARDS =================
 
useEffect(() => {
  loadDropdownData({
    parentValue: selectedRegion,
    apiUrl: "https://sinchanbill-backend.vercel.app/api/boards",
    setList: setBoards,
    setSelected: setSelectedBoard,
    isAllLevel: true
  });
}, [selectedRegion]);

 
  // ================= LOAD DIVISIONS =================
useEffect(() => {
  loadDropdownData({
    parentValue: selectedBoard,
    apiUrl: "https://sinchanbill-backend.vercel.app/api/divisions",
    setList: setDivisions,
    setSelected: setSelectedDivision,
    isAllLevel: true
  });
}, [selectedBoard]);

  // ================= LOAD SUB DIVISIONS =================
// ================= LOAD SUB DIVISIONS =================
useEffect(() => {
  if (!selectedDivision) {
    setSubDivisions([]);
    setSelectedSubDivision("");
    return;
  }

  const url =
    selectedDivision === "ALL"
      ? "https://sinchanbill-backend.vercel.app/api/subdivisions/ALL"
      : `https://sinchanbill-backend.vercel.app/api/subdivisions/${selectedDivision}`;

  fetch(url)
    .then((res) => res.json())
    .then((data) => {
      const list = data || [];
      setSubDivisions(list);

      // 🔥 MAIN LOGIC HERE
      if (selectedOrg === "ALL") {
        // ✅ If Corporation = ALL → select ALL
        setSelectedSubDivision("ALL");
      } else {
        // ✅ Otherwise select FIRST option
        if (list.length > 0) {
          setSelectedSubDivision(list[0].SNum);
        } else {
          setSelectedSubDivision("");
        }
      }
    })
    .catch(() => {
      setSubDivisions([]);
      setSelectedSubDivision("");
    });
}, [selectedDivision, selectedOrg]);


  // ================= LOAD VILLAGES =================
useEffect(() => {
  if (!selectedSubDivision) {
    setVillages([]);
    setSelectedVillage("");
    return;
  }

  const url =
    selectedSubDivision === "ALL"
      ? `https://sinchanbill-backend.vercel.app/api/villages/by-division/${selectedDivision || "ALL"}`
      : `https://sinchanbill-backend.vercel.app/api/villages/by-prefix5/${selectedSubDivision}`;

  fetch(url)
    .then((res) => res.json())
    .then((data) => {
      setVillages(data || []);
      setSelectedVillage("");
    })
    .catch(() => {
      setVillages([]);
    });
}, [selectedSubDivision, selectedDivision]);


  const handleCorporationChange = (value) => {
  setSelectedOrg(value);

  if (value === "ALL") {
    // Only change selected values
    setSelectedRegion("ALL");
    setSelectedBoard("ALL");
    setSelectedDivision("ALL");
    setSelectedSubDivision("ALL");
    setSelectedVillage("");
  }
};

  const handleRegionChange = (value) => {
    setSelectedRegion(value);
    // Child dropdowns will reset in useEffect
  };

  const handleCircleChange = (value) => {
    setSelectedBoard(value);
    // Child dropdowns will reset in useEffect
  };

  const handleDivisionChange = (value) => {
    setSelectedDivision(value);
    // Child dropdowns will reset in useEffect
  };

  const handleSubDivisionChange = (value) => {
    setSelectedSubDivision(value);
    // Child dropdowns will reset in useEffect
  };

  // ================= SUMMARY FETCH =================
const fetchSummary = async (villageCode) => {
  try {
    const res = await fetch(
      `https://sinchanbill-backend.vercel.app/api/showtable?villageCode=${villageCode || "ALL"}`
    );

    const data = await res.json();

    const totalA = data.reduce(
      (sum, row) => sum + (parseFloat(row.akaranik) || 0),
      0
    );

    const totalV = data.reduce(
      (sum, row) => sum + (parseFloat(row.vasuli) || 0),
      0
    );

    setTotalAkarni(totalA);
    setTotalVasuli(totalV);
  } catch (err) {
    console.error("Summary error:", err);
  }
};


// const fetchSubdivisionSummary = async (subDivisionCode) => {
//   try {
//     const res = await fetch(
//       `https://sinchanbill-backend.vercel.app/api/subdivision-summary/${subDivisionCode}`
//     );
//     const data = await res.json();

//     setSubTotalAkarni(data.totalAkarni || 0);
//     setSubTotalVasuli(data.totalVasuli || 0);
//   } catch (err) {
//     console.error(err);
//   }
// };


const fetchSubdivisionSummary = async (subDivisionCode) => {
  try {
    let url = "";

    if (subDivisionCode === "ALL") {
      // 🔥 Call API that returns ALL subdivision totals
      url = `https://sinchanbill-backend.vercel.app/api/subdivision-summary/ALL`;
    } else {
      url = `https://sinchanbill-backend.vercel.app/api/subdivision-summary/${subDivisionCode}`;
    }

    const res = await fetch(url);
    const data = await res.json();

    // If API returns array for ALL → calculate total
    if (Array.isArray(data)) {
      const totalA = data.reduce(
        (sum, row) => sum + (parseFloat(row.totalAkarni) || 0),
        0
      );

      const totalV = data.reduce(
        (sum, row) => sum + (parseFloat(row.totalVasuli) || 0),
        0
      );

      setSubTotalAkarni(totalA);
      setSubTotalVasuli(totalV);
    } else {
      // Single subdivision response
      setSubTotalAkarni(data.totalAkarni || 0);
      setSubTotalVasuli(data.totalVasuli || 0);
    }

  } catch (err) {
    console.error(err);
    setSubTotalAkarni(0);
    setSubTotalVasuli(0);
  }
};
useEffect(() => {
  if (!selectedSubDivision) return;

  fetchSubdivisionSummary(selectedSubDivision);
}, [selectedSubDivision]);

  const handleShow = () => {
    setErrorMsg("");

    // 🔹 FIND INDEXES (for numbering)
    const corpIndex = orgs.findIndex((o) => o.SNum === selectedOrg);
    const regIndex = regions.findIndex((r) => r.SNum === selectedRegion);
    const cirIndex = boards.findIndex((b) => b.SNum === selectedBoard);
    const divIndex = divisions.findIndex((d) => d.SNum === selectedDivision);
    const subIndex = subDivisions.findIndex(
      (s) => s.SNum === selectedSubDivision,
    );
    const vilIndex = villages.findIndex((v) => v.GavNum === selectedVillage);

    // 🔹 BUILD UI LABELS
    const stateLabel = "01 Maharashtra";

    const corporationLabel =
      corpIndex !== -1
        ? `${String(corpIndex + 1).padStart(2, "0")} ${orgs[corpIndex].ofcname}`
        : "00 All Corporations";

    const regionLabel =
      regIndex !== -1
        ? `${String(regIndex + 1).padStart(2, "0")} ${regions[regIndex].ofcname}`
        : "00 All Regions";

    const circleLabel =
      cirIndex !== -1
        ? `${String(cirIndex + 1).padStart(2, "0")} ${boards[cirIndex].ofcname}`
        : "00 All Circles";

    const divisionLabel =
      divIndex !== -1
        ? `${String(divIndex + 1).padStart(2, "0")} ${divisions[divIndex].ofcname}`
        : "00 All Divisions";

    const subDivisionLabel =
      subIndex !== -1
        ? `${String(subIndex + 1).padStart(2, "0")} ${subDivisions[subIndex].ofcname}`
        : "00 All Sub Divisions";

    const villageLabel =
      vilIndex !== -1
        ? `${String(vilIndex + 1).padStart(2, "0")} (${villages[vilIndex].GavNum}) ${villages[vilIndex].GName}`
        : "00 All Villages";


  
    // 🔹 NAVIGATE TO SHOWTABLE
    navigate("/showtable", {
      state: {
        stateLabel,
        corporationLabel,
        regionLabel,
        circleLabel,
        divisionLabel,
        subDivisionLabel,
        villageLabel,

        // 🔹 codes used by ShowTable API
        divisionCode: selectedDivision || "ALL",
        subDivisionCode: selectedSubDivision || "ALL",
        villageCode: selectedVillage || "ALL",
      },
    });
  };

  return (
  <div className="home-page-wrapper">
    <div className="home-main-layout">

      {/* 🔴 LEFT SIDE FILTER */}
      <div className="filter-wrapper">
        <div className="form-grid">

          <div className="form-col">
            {/* State */}
            <div className="field">
              <label>State</label>
              <select
                value={selectedState}
                onChange={(e) => setSelectedState(e.target.value)}
              >
                {states.map((s) => (
                  <option key={s.code} value={s.code}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Corporation */}
            <div className="field">
              <label>Corporation</label>
              <select
                value={selectedOrg}
                onChange={(e) => handleCorporationChange(e.target.value)}
              >
                {orgs.map((o, i) => (
                  <option key={o.SNum} value={o.SNum}>
                    {String(i + 1).padStart(2, "0")} {o.ofcname}
                  </option>
                ))}
                <option value="ALL">00 All Corporations</option>
              </select>
            </div>

            {/* Region */}
            <div className="field">
              <label>Region</label>
              <select
                value={selectedRegion}
                onChange={(e) => handleRegionChange(e.target.value)}
              >
                {regions.map((r, i) => (
                  <option key={r.SNum} value={r.SNum}>
                    {String(i + 1).padStart(2, "0")} {r.ofcname}
                  </option>
                ))}
                <option value="ALL">00 All Regions</option>
              </select>
            </div>

            {/* Circle */}
            <div className="field">
              <label>Circle</label>
              <select
                value={selectedBoard}
                onChange={(e) => handleCircleChange(e.target.value)}
              >
                {boards.map((b, i) => (
                  <option key={b.SNum} value={b.SNum}>
                    {String(i + 1).padStart(2, "0")} {b.ofcname}
                  </option>
                ))}
                <option value="ALL">00 All Circles</option>
              </select>
            </div>
          </div>

          <div className="form-col">
            {/* Division */}
            <div className="field">
              <label>Division</label>
              <select
                value={selectedDivision}
                onChange={(e) => handleDivisionChange(e.target.value)}
              >
                {divisions.map((d, i) => (
                  <option key={d.SNum} value={d.SNum}>
                    {String(i + 1).padStart(2, "0")} {d.ofcname}
                  </option>
                ))}
                <option value="ALL">00 All Divisions</option>
              </select>
            </div>

            {/* SubDivision */}
            <div className="field">
              <label>Sub Division</label>
              <select
                value={selectedSubDivision}
                onChange={(e) => handleSubDivisionChange(e.target.value)}
              >
                {subDivisions.map((s, i) => (
                  <option key={s.SNum} value={s.SNum}>
                    {String(i + 1).padStart(2, "0")} {s.ofcname}
                  </option>
                ))}
                <option value="ALL">00 All Sub Divisions</option>
              </select>
            </div>

            {/* Village */}
            <div className="field">
              <label>Village</label>
              <select
                value={selectedVillage}
                onChange={(e) => {
                  const value = e.target.value;
                  setSelectedVillage(value);
                  fetchSummary(value);
                }}
              >
                <option value="">00 All Villages</option>
                {villages.map((v, i) => (
                  <option key={v.GavNum} value={v.GavNum}>
                    {String(i + 1).padStart(2, "0")} ({v.GavNum}) {v.GName}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="btn-wrapper">
  <button className="action-btn show-btn" onClick={handleShow}>
    📋 Show
  </button>

  <button
    className="action-btn report-btn"
    onClick={() =>
      navigate("/report", {
        state: { subDivisionCode: selectedSubDivision }
      })
    }
  >
    📊 Graph
  </button>
</div>
      </div>

      {/* 🔵 RIGHT SIDE PIE */}
      <div className="chart-container">
        <div className="chart-box">
          <h3>
            {isVillageSelected
              ? "Village Collection"
              : "Subdivision Total Collection"}
          </h3>

          <div className="pie-wrapper">
            <Pie data={dynamicPieData} options={{ maintainAspectRatio: false }} />
          </div>

          <div className="chart-info">
            <p><b>Total Akarnik:</b> {chartAkarni.toFixed(2)}</p>
            <p><b>Total Vasuli:</b> {chartVasuli.toFixed(2)}</p>
          </div>
        </div>
      </div>

    </div>
  </div>
);
}


export default Home;