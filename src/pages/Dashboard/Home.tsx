import { useEffect, useState } from "react";
import Card from "../../components/common/ComponentCard";
import { Cpu, Sun, Moon, X, Plus } from "lucide-react";
import { Loader2 } from "lucide-react";
import mammoth from "mammoth";
import {
  uploadFile,
  updateMedicalFile,
  getMedicalFileCount,
} from "../../services/codeDashboardService";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router";
import moment from "moment";

interface PreviousClaim {
  dos: string;
  visit_id: string;
  payer_name: string;
  icds: string[];
  cpts: string[];
  charges: number;
  status: string;
}

interface AssignedChart {
  DOS: string;
  patient_name: string;
  MRN: string;
  Status: string;
}

const useTheme = () => {
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    const stored = localStorage.getItem("theme");
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches;
    const initial = stored || (prefersDark ? "dark" : "light");
    setTheme(initial);
    document.documentElement.classList.remove("dark", "light");
    document.documentElement.classList.add(initial);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    document.documentElement.classList.remove("dark", "light");
    document.documentElement.classList.add(newTheme);
  };

  return { theme, toggleTheme };
};

// For Input field
const InputField = ({
  label,
  value,
  setValue,
  type = "text",
}: {
  label: string;
  value: string;
  setValue: (val: string) => void;
  type?: string;
}) => (
  <div className="flex flex-col">
    <label className="text-xs text-gray-600 dark:text-gray-300 mb-1">
      {label}
    </label>
    <input
      type={type}
      value={value}
      onChange={(e) => setValue(e.target.value)}
      placeholder={label}
      className="px-3 py-1.5 text-sm rounded-xl bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 shadow-sm transition"
    />
  </div>
);

// For Buttons
const ActionButton = ({
  label,
  loadingLabel,
  isLoading,
  onClick,
  color,
}: {
  label: string;
  loadingLabel: string;
  isLoading: boolean;
  onClick: () => void;
  color: string;
}) => {
  const colorClass =
    color === "cyan"
      ? "bg-cyan-600 hover:bg-cyan-700"
      : color === "yellow"
      ? "bg-yellow-500 hover:bg-yellow-600"
      : "bg-purple-600 hover:bg-purple-700";
  return (
    <button
      onClick={onClick}
      disabled={isLoading}
      className={`px-4 py-2 ${colorClass} text-white rounded transition flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed`}
    >
      {isLoading ? (
        <>
          <Loader2 className="animate-spin w-4 h-4" /> {loadingLabel}
        </>
      ) : (
        label
      )}
    </button>
  );
};

const Dashboard = () => {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const { theme, toggleTheme } = useTheme();

  const [fileContent, setFileContent] = useState<string>("");
  const [icdFields, setIcdFields] = useState<string[]>(["", "", "", ""]);
  const [cptFields, setCptFields] = useState<string[]>(["", "", "", ""]);
  const [previousClaims, setPreviousClaims] = useState<PreviousClaim[]>([]);
  const [showPreviousClaims, setShowPreviousClaims] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isModifying, setIsModifying] = useState(false);
  const [isSendingToManager, setIsSendingToManager] = useState(false);
  const [patientName, setPatientName] = useState("");
  const [mrn, setMrn] = useState("");
  const [dos, setDos] = useState("");
  const [encounterId, setEncounterId] = useState("");
  const [visitId, setVisitId] = useState("");
  const [showDashboardPopup, setShowDashboardPopup] = useState(false);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [assignedCount, setAssignedCount] = useState(0);
  const [completedCount, setCompletedCount] = useState(0);
  const [auditAccuracy, setAuditAccuracy] = useState(0);
  const [assignedCharts, setAssignedCharts] = useState<AssignedChart[]>([]);
  const [summaryMr, setSummaryMr] = useState("");
  const [fileId, setFileId] = useState("");

  const handleSubmitActions = async (type: string) => {
    try {
      let data:
        | {
            status: string;
            fileId: string;
            modifiedIcds: string[];
            modifiedCpts: string[];
          }
        | undefined;

      if (type === "submit") {
        setIsSubmitting(true);
        data = {
          status: "Submitted",
          fileId,
          modifiedIcds: icdFields,
          modifiedCpts: cptFields,
        };
      } else if (type === "modify") {
        setIsModifying(true);
        data = {
          status: "submitted",
          fileId,
          modifiedIcds: icdFields,
          modifiedCpts: cptFields,
        };
      } else if (type === "manager") {
        setIsSendingToManager(true);
        data = {
          status: "Manager Review",
          fileId,
          modifiedIcds: icdFields,
          modifiedCpts: cptFields,
        };
      }

      if (!data) return;

      const response = await updateMedicalFile(data);
      if (response === "unauthorized") {
        alert("Unauthorized. Please login again.");
        logout();
        navigate("/signin");
      } else if (response.message === "Successfully updated") {
        alert("File updated successfully.");
        window.location.reload();
      } else {
        alert("File update failed.");
      }
    } catch (error) {
      console.error("Error uploading file:", error);
    } finally {
      setIsSubmitting(false);
      setIsModifying(false);
      setIsSendingToManager(false);
    }
  };

  const parseFieldsFromText = (text: string) => {
    const nameMatch = text.match(/Patient\s*Name[:\-]?\s*(.+)/i);
    const mrnMatch = text.match(
      /Medical\s*Record\s*Number\s*\(MRN\)[:\-]?\s*([A-Za-z0-9]+)/i
    );
    const dosMatch = text.match(
      /Date\s*of\s*Service\s*\(DOS\)[:\-]?\s*([\w\s,\/\-]+)/i
    );
    const encounterMatch = text.match(/Encounter\s*ID[:\-]?\s*(\S+)/i);
    const visitMatch = text.match(/Visit\s*ID[:\-]?\s*(\S+)/i);

    if (nameMatch) setPatientName(nameMatch[1].trim());
    if (mrnMatch) setMrn(mrnMatch[1].trim());

    if (dosMatch) {
      const rawDate = dosMatch[1].trim();
      const formats = [
        /([A-Za-z]+)\s+(\d{1,2}),?\s+(\d{4})/,
        /(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})/,
        /(\d{4})[\/\-](\d{1,2})[\/\-](\d{1,2})/,
      ];

      const monthMap: { [key: string]: string } = {
        january: "01",
        february: "02",
        march: "03",
        april: "04",
        may: "05",
        june: "06",
        july: "07",
        august: "08",
        september: "09",
        october: "10",
        november: "11",
        december: "12",
      };

      let parsedDate = "";

      for (const format of formats) {
        const match = rawDate.match(format);
        if (match) {
          if (format === formats[0]) {
            const [, monthStr, day, year] = match;
            const month = monthMap[monthStr.toLowerCase()];
            parsedDate = `${year}-${month}-${day.padStart(2, "0")}`;
          } else if (format === formats[1]) {
            const [, month, day, year] = match;
            parsedDate = `${year}-${month.padStart(2, "0")}-${day.padStart(
              2,
              "0"
            )}`;
          } else if (format === formats[2]) {
            const [, year, month, day] = match;
            parsedDate = `${year}-${month.padStart(2, "0")}-${day.padStart(
              2,
              "0"
            )}`;
          }
          break;
        }
      }
      if (parsedDate) setDos(parsedDate);
    }

    if (encounterMatch) setEncounterId(encounterMatch[1].trim());
    if (visitMatch) setVisitId(visitMatch[1].trim());
  };

  const handleFileUpload = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setFileContent("");
    setPatientName("");
    setMrn("");
    setDos("");
    setEncounterId("");
    setVisitId("");
    setIcdFields(["", "", "", ""]);
    setCptFields(["", "", "", ""]);

    const processText = async (text: string) => {
      setFileContent(text);
      parseFieldsFromText(text);
    };
    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await uploadFile(formData);
      if (response === "unauthorized") {
        alert("Unauthorized. Please login again.");
        logout();
        navigate("/signin");
        return;
      }
      console.log(response);
      const { extractedText } = response;
      if (extractedText) {
        await processText(extractedText.extractedText);
        setPatientName(extractedText.patient_name);
        setMrn(extractedText.mrn);
        setDos(extractedText.dos);
        setEncounterId(extractedText.encounter_id);
        setVisitId(extractedText.visit_id);
        setIcdFields(JSON.parse(extractedText.predicted_icds));
        setCptFields(JSON.parse(extractedText.predicted_cpts));
        setSummaryMr(extractedText.summary_mr);
        setFileId(extractedText.medical_file_id);
      } else {
        setFileContent("No readable text found in the PDF.");
      }
    } catch (err) {
      console.error("Error uploading PDF:", err);
      setFileContent("Failed to upload or parse the PDF file.");
    }
  };

  const renderEditableFields = (
    fields: string[],
    setFields: React.Dispatch<React.SetStateAction<string[]>>
  ) => (
    <div className="space-y-2">
      <div className="flex flex-wrap gap-2">
        {fields.map((value, index) => (
          <div key={index} className="flex items-center gap-1">
            <input
              type="text"
              value={value}
              onChange={(e) => {
                const newFields = [...fields];
                newFields[index] = e.target.value;
                setFields(newFields);
              }}
              className="px-2 py-1 text-sm rounded-xl bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 shadow-sm transition"
            />
            <button
              onClick={() => setFields(fields.filter((_, i) => i !== index))}
              className="bg-red-500 hover:bg-red-600 text-white rounded-full p-1 shadow-sm transition"
              title="Remove"
            >
              <X className="w-3 h-3" />
            </button>
          </div>
        ))}
        <button
          onClick={() => setFields([...fields, ""])}
          className="flex items-center gap-1 px-3 py-1.5 bg-cyan-600 hover:bg-cyan-700 text-white text-sm rounded-xl shadow-md transition"
          title="Add"
        >
          <Plus className="w-3 h-3" /> Add
        </button>
      </div>
    </div>
  );
  const handleLoadDashboardData = async (): Promise<void> => {
    if (!startDate || !endDate) return;

    try {
      const response = await getMedicalFileCount(startDate, endDate);
      console.log(response);
      if (response === "unauthorized") {
        alert("Unauthorized. Please login again.");
        logout();
        navigate("/signin");
        return;
      }
      console.log(response);
      if (response.summary) {
        setAssignedCount(response.summary[0].Total_Charts_Assigned);
        setCompletedCount(response.summary[0].Total_Charts_Completed);
        setAuditAccuracy(response.summary[0].Audit_Accuracy_Percentage);
        setAssignedCharts(response.detailedList);
      }

      // if (chartsRes.ok) {
      //   const data: { charts: any[] } = await chartsRes.json();
      //   setAssignedCharts(data.charts);
      // } else {
      //   setAssignedCharts([]);
      // }
    } catch (error) {
      console.error("Dashboard data fetch error:", error);
      setAssignedCount(0);
      setCompletedCount(0);
      setAuditAccuracy(0);
      setAssignedCharts([]);
    }
  };

  // --- START JSX RETURN
  return (
    <div className="min-h-screen bg-white dark:bg-gradient-to-br dark:from-black dark:via-gray-900 dark:to-gray-800 text-black dark:text-white flex flex-col font-sans antialiased transition-all duration-300 ease-in-out overflow-y-auto">
      {/* Header */}
      <div className="relative text-center py-4 border-b border-gray-200 dark:border-gray-700 shadow-md backdrop-blur-md">
        <h1 className="text-2xl md:text-3xl font-bold tracking-wide text-cyan-600 dark:text-cyan-400">
          <Cpu className="inline-block w-7 h-7 mr-2 text-cyan-500 dark:text-cyan-300 animate-pulse" />
          Autonomous Medical Coding System
        </h1>
        <p className="text-xs mt-1 text-gray-600 dark:text-gray-400 uppercase tracking-widest">
          AI-Driven | Secure | Fast
        </p>

        <div className="absolute right-6 top-4 flex items-center gap-3">
          <button
            onClick={() => setShowDashboardPopup(true)}
            className="px-3 py-1.5 text-sm bg-gray-500 hover:bg-gray-600 text-white rounded-lg shadow transition"
          >
            Dashboard
          </button>
          <button
            onClick={toggleTheme}
            className="text-cyan-500 dark:text-yellow-300 hover:scale-110 transition-transform backdrop-blur-md bg-white/20 dark:bg-black/20 rounded-full p-2 shadow-md"
            aria-label="Toggle Theme"
          >
            {theme === "dark" ? (
              <Sun className="w-5 h-5" />
            ) : (
              <Moon className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Middle Panel - Info Form */}
      {!showDashboardPopup && (
        <div className="mx-6 my-4 rounded-2xl bg-gray-100 dark:bg-gray-800 border border-cyan-700/20 shadow-md p-6">
          <div className="grid grid-cols-6 gap-2 items-end">
            <InputField
              label="Patient Name"
              value={patientName}
              setValue={setPatientName}
            />
            <InputField label="MRN" value={mrn} setValue={setMrn} />
            <InputField
              label="DOS"
              value={moment(dos, "MM/DD/YYYY").format("YYYY-MM-DD")}
              setValue={(val) =>
                setDos(moment(val, "YYYY-MM-DD").format("MM/DD/YYYY"))
              }
              type="date"
            />{" "}
            <InputField
              label="Encounter ID"
              value={encounterId}
              setValue={setEncounterId}
            />
            <InputField
              label="Visit ID"
              value={visitId}
              setValue={setVisitId}
            />
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex items-stretch justify-center relative">
        <Card
          title="Medical Dashboard"
          className="w-full h-full bg-gray-100 dark:bg-gray-900/80 backdrop-blur-xl border border-cyan-700/40 shadow-xl rounded-none p-6 animate-fade-in"
        >
          <div className="h-full w-full flex flex-col md:flex-row gap-6">
            {/* Left Panel - File Upload */}
            <div className="w-full md:w-1/2 max-h-full bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-6 flex flex-col border border-cyan-700/20 overflow-hidden hover:shadow-[0_8px_30px_rgb(0,255,255,0.1)] transition-all duration-300">
              <h2 className="text-xl font-semibold mb-4 text-cyan-700 dark:text-cyan-300">
                Medical Records
              </h2>
              <div
                className="relative w-full border-2 border-dashed border-cyan-400 dark:border-cyan-600 rounded-2xl p-6 text-center cursor-pointer hover:bg-cyan-50 dark:hover:bg-gray-700 transition-all duration-300 hover:shadow-lg hover:border-cyan-500"
                onClick={() => document.getElementById("fileUpload")?.click()}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  handleFileUpload({
                    target: { files: e.dataTransfer.files },
                  } as React.ChangeEvent<HTMLInputElement>);
                }}
              >
                <input
                  id="fileUpload"
                  type="file"
                  accept=".txt,.pdf,.docx"
                  onChange={handleFileUpload}
                  className="hidden"
                />
                <div className="flex flex-col items-center justify-center text-cyan-600 dark:text-cyan-300">
                  <p className="text-sm">
                    Click or drag & drop a .txt, .pdf, or .docx file here to
                    upload
                  </p>
                </div>
              </div>

              {/* Display uploaded file text */}
              <div className="mt-4" style={{ height: "800px" }}>
                <div className="w-full h-full overflow-y-auto bg-gray-100 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-xl p-4 text-sm text-gray-800 dark:text-gray-100 whitespace-pre-wrap custom-scrollbar">
                  {fileContent || (
                    <span className="text-gray-400">
                      Uploaded file content will appear here...
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Right Panel - ICD & CPTs */}
            <div className="w-full md:w-1/2 bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-6 flex flex-col border border-cyan-700/20 overflow-y-auto custom-scrollbar">
              <h2 className="text-xl font-semibold mb-4 text-cyan-700 dark:text-cyan-300">
                ICD's & CPT's
              </h2>

              <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Predicted ICD's
              </label>
              {renderEditableFields(icdFields, setIcdFields)}

              <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mt-6 mb-1">
                Predicted CPT's
              </label>
              {renderEditableFields(cptFields, setCptFields)}

              {/* Summary of Medical Record */}
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mt-6 mb-1">
                Summary of MR
              </label>
              <div className="h-[20%] min-h-[160px] overflow-y-auto bg-gray-100 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg p-4 text-sm text-gray-800 dark:text-gray-100 whitespace-pre-wrap">
                {summaryMr ? (
                  summaryMr
                ) : (
                  <span className="text-gray-400">
                    Summary will appear here after upload...
                  </span>
                )}
              </div>
              <div className="mt-6">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                  Previous Claim Submission
                </label>
                <div className="rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-100 dark:bg-gray-900 shadow-inner">
                  <button
                    onClick={() => setShowPreviousClaims(!showPreviousClaims)}
                    className="w-full px-4 py-2 text-left text-sm font-medium bg-cyan-600 hover:bg-cyan-700 text-white rounded-t-lg transition flex justify-between items-center"
                  >
                    {showPreviousClaims
                      ? "Hide Details"
                      : "Show Previous Claims"}
                    <span className="ml-2">
                      {showPreviousClaims ? "▲" : "▼"}
                    </span>
                  </button>

                  {showPreviousClaims && (
                    <div className="p-4 overflow-x-auto overflow-y-auto max-h-64 min-h-[180px]">
                      <table className="table-fixed w-full text-sm text-left text-gray-800 dark:text-gray-100 border-collapse">
                        <thead>
                          <tr className="bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200">
                            <th className="w-24 border border-cyan-500 px-2 py-1">
                              DOS
                            </th>
                            <th className="w-28 border border-cyan-500 px-2 py-1">
                              Visit ID
                            </th>
                            <th className="w-32 border border-cyan-500 px-2 py-1">
                              Payer Name
                            </th>
                            <th className="w-40 border border-cyan-500 px-2 py-1">
                              ICD's
                            </th>
                            <th className="w-40 border border-cyan-500 px-2 py-1">
                              CPT's
                            </th>
                            <th className="w-28 border border-cyan-500 px-2 py-1">
                              Charges Billed
                            </th>
                            <th className="w-28 border border-cyan-500 px-2 py-1">
                              Status
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {previousClaims.length === 0 ? (
                            <tr>
                              <td
                                colSpan={7}
                                className="text-center text-gray-400 py-4 border border-cyan-500"
                              >
                                No previous claims found for this patient.
                              </td>
                            </tr>
                          ) : (
                            previousClaims.map((claim, idx) => (
                              <tr key={idx}>
                                <td className="border border-cyan-500 px-2 py-1">
                                  {claim.dos}
                                </td>
                                <td className="border border-cyan-500 px-2 py-1">
                                  {claim.visit_id}
                                </td>
                                <td className="border border-cyan-500 px-2 py-1">
                                  {claim.payer_name}
                                </td>
                                <td className="border border-cyan-500 px-2 py-1">
                                  {claim.icds?.join(", ")}
                                </td>
                                <td className="border border-cyan-500 px-2 py-1">
                                  {claim.cpts?.join(", ")}
                                </td>
                                <td className="border border-cyan-500 px-2 py-1">
                                  ${claim.charges}
                                </td>
                                <td className="border border-cyan-500 px-2 py-1">
                                  {claim.status}
                                </td>
                              </tr>
                            ))
                          )}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </div>
              {showDashboardPopup && (
                <div className="fixed inset-0 z-50 bg-white dark:bg-gradient-to-br dark:from-black dark:via-gray-900 dark:to-gray-800 text-black dark:text-white flex overflow-hidden">
                  {/* Top-right Close Button */}
                  <button
                    onClick={() => setShowDashboardPopup(false)}
                    className="absolute top-4 right-4 text-white dark:text-yellow-300 bg-red-600 hover:bg-red-700 rounded-full p-2 shadow-md z-50"
                    aria-label="Close Dashboard"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </button>
                  {/* Sidebar */}
                  <div className="w-64 bg-gray-200 dark:bg-gray-800 p-6 flex flex-col gap-4 border-r border-gray-400 dark:border-gray-700">
                    <h3 className="text-lg font-semibold text-cyan-600 dark:text-cyan-400">
                      Filters
                    </h3>
                    <label className="text-sm text-gray-700 dark:text-gray-300">
                      Start Date
                    </label>
                    <input
                      type="date"
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                      className="p-2 rounded bg-white dark:bg-gray-700 border border-gray-400 dark:border-gray-600 text-black dark:text-white"
                    />
                    <label className="text-sm text-gray-700 dark:text-gray-300">
                      End Date
                    </label>
                    <input
                      type="date"
                      value={endDate}
                      onChange={(e) => setEndDate(e.target.value)}
                      className="p-2 rounded bg-white dark:bg-gray-700 border border-gray-400 dark:border-gray-600 text-black dark:text-white"
                    />
                    <button
                      onClick={handleLoadDashboardData}
                      className="mt-4 px-4 py-2 bg-cyan-600 text-white rounded hover:bg-cyan-700 transition"
                    >
                      Load
                    </button>
                    <button
                      onClick={() => setShowDashboardPopup(false)}
                      className="mt-auto px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition"
                    >
                      Close
                    </button>
                  </div>

                  {/* Main Content */}
                  <div className="flex-1 p-8 overflow-y-auto">
                    <h2 className="text-2xl font-bold text-cyan-600 dark:text-cyan-400 mb-6">
                      Dashboard Overview
                    </h2>

                    {/* Cards Row */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                      <div className="bg-white dark:bg-gray-700 p-4 rounded-xl shadow border border-cyan-600">
                        <h4 className="text-sm text-gray-600 dark:text-gray-300">
                          Total Charts Assigned
                        </h4>
                        <p className="text-xl font-bold text-cyan-700 dark:text-cyan-300">
                          {assignedCount}
                        </p>
                      </div>
                      <div className="bg-white dark:bg-gray-700 p-4 rounded-xl shadow border border-cyan-600">
                        <h4 className="text-sm text-gray-600 dark:text-gray-300">
                          Total Charts Completed
                        </h4>
                        <p className="text-xl font-bold text-cyan-700 dark:text-cyan-300">
                          {completedCount}
                        </p>
                      </div>
                      <div className="bg-white dark:bg-gray-700 p-4 rounded-xl shadow border border-cyan-600">
                        <h4 className="text-sm text-gray-600 dark:text-gray-300">
                          Audit Accuracy
                        </h4>
                        <p className="text-xl font-bold text-cyan-700 dark:text-cyan-300">
                          {auditAccuracy}%
                        </p>
                      </div>
                      <div className="bg-white dark:bg-gray-700 p-4 rounded-xl shadow border border-cyan-600">
                        <h4 className="text-sm text-gray-600 dark:text-gray-300">
                          Pending Charts
                        </h4>
                        <p className="text-xl font-bold text-cyan-700 dark:text-cyan-300">
                          {assignedCount - completedCount}
                        </p>
                      </div>
                    </div>

                    {/* Assigned Charts Table */}
                    <div className="bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-xl shadow p-4">
                      <h3 className="text-lg font-semibold text-cyan-700 dark:text-cyan-300 mb-4">
                        Assigned Charts for Selected DOS
                      </h3>
                      <div className="overflow-x-auto">
                        <table className="w-full table-auto text-sm text-left">
                          <thead>
                            <tr className="bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200">
                              <th className="px-3 py-2 border">DOS</th>
                              <th className="px-3 py-2 border">Patient Name</th>
                              <th className="px-3 py-2 border">MRN</th>
                              <th className="px-3 py-2 border">Status</th>
                            </tr>
                          </thead>
                          <tbody>
                            {assignedCharts.length === 0 ? (
                              <tr>
                                <td
                                  colSpan={4}
                                  className="text-center text-gray-400 py-4 border"
                                >
                                  No charts found for selected date range.
                                </td>
                              </tr>
                            ) : (
                              assignedCharts.map((chart, idx) => (
                                <tr
                                  key={idx}
                                  className="hover:bg-gray-100 dark:hover:bg-gray-700"
                                >
                                  <td className="px-3 py-2 border">
                                    {chart.DOS}
                                  </td>
                                  <td className="px-3 py-2 border">
                                    {chart["Patient Name"]}
                                  </td>
                                  <td className="px-3 py-2 border">
                                    {chart.MRN}
                                  </td>
                                  <td className="px-3 py-2 border">
                                    {chart.Status}
                                  </td>
                                </tr>
                              ))
                            )}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              {/* Submit Buttons */}
              <div className="mt-4 flex flex-wrap gap-4">
                <ActionButton
                  label="Proceed for Submission"
                  loadingLabel="Submitting..."
                  isLoading={isSubmitting}
                  onClick={() => handleSubmitActions("submit")}
                  color="cyan"
                />
                <ActionButton
                  label="Modify and Submit"
                  loadingLabel="Modifying..."
                  isLoading={isModifying}
                  onClick={() => handleSubmitActions("modify")}
                  color="yellow"
                />
                <ActionButton
                  label="Send to Manager Review"
                  loadingLabel="Sending..."
                  isLoading={isSendingToManager}
                  onClick={() => handleSubmitActions("manager")}
                  color="purple"
                />
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};
export default Dashboard;
