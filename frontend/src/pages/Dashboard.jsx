import { useState } from "react";
import {
    FileText,
    Upload,
    BrainCircuit,
    Target,
    LoaderCircle,
    CheckCircle,
    AlertCircle
} from "lucide-react";

import { uploadCV, matchJob } from "../services/api";
import CareerAssistant from "../components/CareerAssistant";
function Dashboard() {
    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [result, setResult] = useState(null);

    const [jobDescription, setJobDescription] = useState("");
    const [jobResult, setJobResult] = useState(null);
    const [jobLoading, setJobLoading] = useState(false);
    const [jobError, setJobError] = useState("");

    const matchingScore = Number(
        jobResult?.matching_result?.matching_score ?? 0
    );

    async function handleUpload() {
        if (!file) {
            setError("Please select a PDF file first.");
            return;
        }

        setLoading(true);
        setError("");
        setResult(null);
        setJobResult(null);
        setJobError("");

        try {
            const data = await uploadCV(file);
            setResult(data);
        } catch (err) {
            setError(err.message || "CV upload failed.");
        } finally {
            setLoading(false);
        }
    }

    // Check the uploaded CV and job description, then compare them.
    async function handleJobMatch() {
        if (!result?.analysis_id) {
            setJobError("Please upload your CV first.");
            return;
        }

        if (!jobDescription.trim()) {
            setJobError("Please enter a job description.");
            return;
        }

        setJobLoading(true);
        setJobError("");
        setJobResult(null);

        try {
            const data = await matchJob(
                result.analysis_id,
                jobDescription
            );

            setJobResult(data);
        } catch (err) {
            setJobError(err.message || "Job matching failed.");
        } finally {
            setJobLoading(false);
        }
    }

    return (
        <div className="min-h-screen bg-[#0B0914] text-white p-8">

            {/* Header */}

            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-10 gap-4">
                <div>
                    <div className="flex items-center gap-3 mb-2">
                        <div className="bg-purple-600/20 p-3 rounded-xl">
                            <BrainCircuit size={28} className="text-purple-400" />
                        </div>

                        <h1 className="text-3xl font-bold text-white">
                            Smart CV Analyzer <span className="text-purple-400">AI</span>
                        </h1>
                    </div>

                    <p className="text-gray-400">
                        Analyze your CV and discover your professional potential.
                    </p>
                </div>

                <div className="flex items-center gap-2 bg-[#191528] border border-purple-500/20 px-4 py-3 rounded-xl">
                    <span className="w-2 h-2 rounded-full bg-green-400"></span>
                    <span className="text-sm text-gray-300">AI System Active</span>
                </div>
            </div>


            {/* Cards */}

            {/* Dashboard Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                <div className="bg-[#171326] border border-purple-500/20 p-6 rounded-2xl hover:border-purple-400/50 transition-all duration-300 hover:-translate-y-1">
                    <div className="bg-purple-500/15 w-12 h-12 rounded-xl flex items-center justify-center mb-5">
                        <FileText size={25} className="text-purple-400" />
                    </div>

                    <p className="text-gray-400 text-sm">CV Analysis</p>
                    <h2 className="text-2xl font-bold text-white mt-2">
                        Analyze CV
                    </h2>
                    <p className="text-gray-500 text-sm mt-2">
                        Extract information from your CV.
                    </p>
                </div>

                <div className="bg-[#171326] border border-purple-500/20 p-6 rounded-2xl hover:border-purple-400/50 transition-all duration-300 hover:-translate-y-1">
                    <div className="bg-purple-500/15 w-12 h-12 rounded-xl flex items-center justify-center mb-5">
                        <BrainCircuit size={25} className="text-purple-400" />
                    </div>

                    <p className="text-gray-400 text-sm">AI Skills Extraction</p>
                    <h2 className="text-2xl font-bold text-white mt-2">
                        Extract Skills
                    </h2>
                    <p className="text-gray-500 text-sm mt-2">
                        Discover your technical skills.
                    </p>
                </div>

                <div className="bg-[#171326] border border-purple-500/20 p-6 rounded-2xl hover:border-purple-400/50 transition-all duration-300 hover:-translate-y-1">
                    <div className="bg-purple-500/15 w-12 h-12 rounded-xl flex items-center justify-center mb-5">
                        <Target size={25} className="text-purple-400" />
                    </div>

                    <p className="text-gray-400 text-sm">Job Matching</p>
                    <h2 className="text-2xl font-bold text-white mt-2">
                        Match Your CV
                    </h2>
                    <p className="text-gray-500 text-sm mt-2">
                        Compare your CV with job offers.
                    </p>
                </div>

            </div>


            {/* Upload Section */}
            <div className="mt-10 bg-[#171326] rounded-2xl border border-purple-500/20 shadow-xl p-8">
                <div className="flex items-center gap-3 mb-5">
                    <Upload size={25} className="text-purple-400" />
                    <h2 className="text-xl font-semibold text-white">
                        Upload Your CV
                    </h2>
                </div>

                <div className="border-2 border-dashed border-purple-500/30 bg-[#100D1C] rounded-2xl p-10 text-center hover:border-purple-400/60 transition-all">
                    <FileText size={45} className="mx-auto text-gray-400 mb-4" />

                    <p className="text-gray-600 mb-4">
                        Select your CV in PDF format
                    </p>

                    <div className="mb-5">
                        <input
                            id="cv-file"
                            type="file"
                            accept=".pdf,application/pdf"
                            className="hidden"
                            onChange={(event) => {
                                setFile(event.target.files?.[0] || null);
                                setError("");
                                setResult(null);
                                setJobResult(null);
                                setJobError("");
                            }}
                        />

                        <label
                            htmlFor="cv-file"
                            className="inline-flex items-center gap-2 bg-purple-600 hover:bg-purple-500 text-white px-6 py-3 rounded-xl cursor-pointer font-medium transition-all shadow-lg shadow-purple-900/30"                        >
                            <Upload size={20} />
                            Upload 
                        </label>

                        {file && (
                            <p className="mt-4 text-sm text-purple-300">
                                Selected file: {file.name}
                            </p>
                        )}
                    </div>

                    <button
                        onClick={handleUpload}
                        disabled={loading || !file}
                        className="bg-purple-600 hover:bg-purple-500 disabled:bg-gray-700 disabled:text-gray-400 text-white px-6 py-3 rounded-xl font-semibold transition-all shadow-lg shadow-purple-900/30"                    >
                        {loading ? (
                            <span className="flex items-center gap-2">
                                <LoaderCircle className="animate-spin" size={18} />
                                Analyzing...
                            </span>
                        ) : (
                            "Analyze"
                        )}
                    </button>

                </div>

                {/* Upload Error */}
                {error && (
                    <div className="mt-6 p-4 bg-red-50 text-red-700 rounded-lg flex gap-2">
                        <AlertCircle size={20} />
                        {error}
                    </div>
                )}

                {/* CV Analysis Result */}
                {result && (
                    <div className="mt-8">

                        <div className="flex items-center gap-2 text-green-700 mb-5">
                            <CheckCircle size={22} />
                            <h2 className="text-xl font-bold">
                                CV Analysis Completed!
                            </h2>
                        </div>

                        <div className="bg-[#100D1C] border border-purple-500/20 rounded-xl p-5 mb-6 text-gray-300 space-y-2">
                            <p><strong>Filename:</strong> {result.filename}</p>
                            <p><strong>Analysis ID:</strong> {result.analysis_id}</p>
                            <p><strong>Language:</strong> {result.language}</p>
                        </div>

                        <h3 className="text-lg font-bold mb-4">
                            Extracted Skills
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {Object.entries(result.skills || {}).map(
                                ([category, skills]) => (
                                    <div
                                        key={category}
                                        className="bg-[#171326] border border-purple-500/20 rounded-xl p-5 hover:border-purple-400/40 transition-all"
                                    >
                                        <h4 className="font-semibold mb-3 text-purple-300">
                                            {category}
                                        </h4>

                                        <div className="flex flex-wrap gap-2">
                                            {skills.map((skill) => (
                                                <span
                                                    key={skill}
                                                    className="bg-purple-500/15 text-purple-300 border border-purple-500/20 px-3 py-1 rounded-full text-sm"
                                                >
                                                    {skill}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                )
                            )}
                        </div>

                    </div>
                )}

                {/* Job Description Matching */}
                {result && (
                    <div className="mt-10 bg-[#171326] border border-purple-500/20 rounded-2xl p-6 shadow-xl">

                        <div className="flex items-center gap-3 mb-5">
                            <Target size={24} className="text-purple-400" />
                            <h2 className="text-xl font-bold text-white">
                                Paste the job description to compare it with your CV.
                            </h2>
                        </div>

                        <p className="text-gray-500 mb-4">
                            Paste the job description to compare it with your CV.
                        </p>

                        <textarea
                            value={jobDescription}
                            onChange={(event) => {
                                setJobDescription(event.target.value);
                                setJobResult(null);
                                setJobError("");
                            }}
                            placeholder="Paste the job description here..."
                            rows={7}
                            className="w-full bg-[#100D1C] border border-purple-500/20 text-white placeholder-gray-500 rounded-xl p-4 outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all" />

                        <button
                            onClick={handleJobMatch}
                            disabled={jobLoading}
                            className="mt-4 bg-purple-600 hover:bg-purple-500 text-white px-6 py-3 rounded-xl font-semibold transition-all disabled:opacity-50 shadow-lg shadow-purple-900/30"                        >
                            {jobLoading ? "Analyzing..." : "Analyze Job Match"}
                        </button>

                        {jobError && (
                            <p className="text-red-600 mt-4">{jobError}</p>
                        )}

                        {/* Job Matching Results */}
                        {jobResult && (
                            <div className="mt-8 border-t border-purple-500/20 pt-6">

                                <h3 className="text-xl font-bold mb-5 text-white">
                                    Job Matching Results
                                </h3>

                                <div className="bg-gradient-to-br from-purple-900/50 to-[#100D1C] border border-purple-500/30 rounded-2xl p-6 mb-6">
                                    <p className="text-gray-300 mb-2">
                                        Matching Score
                                    </p>

                                   <div className="bg-[#0D0B18] border border-purple-500/20 rounded-2xl p-5 mb-6 shadow-lg">

    <div className="flex items-center justify-between mb-3">
        
    </div>

    <div className="flex justify-center py-3">
        <div className="relative w-40 h-40">

            <svg viewBox="0 0 160 160" className="w-full h-full">

                <defs>
                    <linearGradient id="scoreGradient">
                        <stop offset="0%" stopColor="#6366F1" />
                        <stop offset="100%" stopColor="#C084FC" />
                    </linearGradient>

                    <filter id="scoreGlow">
                        <feGaussianBlur stdDeviation="3" result="blur" />
                        <feMerge>
                            <feMergeNode in="blur" />
                            <feMergeNode in="SourceGraphic" />
                        </feMerge>
                    </filter>
                </defs>

                {/* Background Circle */}
                <circle
                    cx="80"
                    cy="80"
                    r="62"
                    fill="none"
                    stroke="#29263D"
                    strokeWidth="9"
                />

                {/* Matching Progress */}
                <circle
                    cx="80"
                    cy="80"
                    r="62"
                    fill="none"
                    stroke="url(#scoreGradient)"
                    strokeWidth="9"
                    strokeLinecap="round"
                    strokeDasharray={2 * Math.PI * 62}
                    strokeDashoffset={
                        2 * Math.PI * 62 * (1 - matchingScore / 100)
                    }
                    transform="rotate(-90 80 80)"
                    filter="url(#scoreGlow)"
                />

            </svg>

            <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-bold text-white">
                    {matchingScore.toFixed(0)}%
                </span>
                <span className="text-xs text-gray-500 tracking-widest">
                    MATCH
                </span>
            </div>

        </div>
    </div>

</div>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                                    {/* Matched Skills */}
                                    <div className="bg-[#121B19] border border-green-500/20 rounded-2xl p-5">
                                        <h4 className="font-bold text-green-400 mb-3">
                                            Matched Skills
                                        </h4>

                                        {jobResult.matching_result?.matched_skills?.length > 0 ? (
                                            <div className="flex flex-wrap gap-2">
                                                {jobResult.matching_result.matched_skills.map((skill) => (
                                                    <span
                                                        key={skill}
                                                        className="bg-green-500/10 border border-green-500/20 text-green-300 rounded-full px-3 py-2 text-sm"
                                                    >
                                                        {skill}
                                                    </span>
                                                ))}
                                            </div>
                                        ) : (
                                            <p className="text-gray-600">
                                                No matched skills found.
                                            </p>
                                        )}
                                    </div>

                                    {/* Missing Skills */}
                                    <div className="bg-[#201316] border border-red-500/20 rounded-2xl p-5">
                                        <h4 className="font-bold text-red-400 mb-3">
                                            Missing Skills
                                        </h4>

                                        {jobResult.matching_result?.missing_skills?.length > 0 ? (
                                            <div className="flex flex-wrap gap-2">
                                                {jobResult.matching_result.missing_skills.map((skill) => (
                                                    <span
                                                        key={skill}
                                                        className="bg-red-500/10 border border-red-500/20 text-red-300 rounded-full px-3 py-2 text-sm"
                                                    >
                                                        {skill}
                                                    </span>
                                                ))}
                                            </div>
                                        ) : (
                                            <p className="text-gray-600">
                                                No missing skills!
                                            </p>
                                        )}
                                    </div>

                                </div>
                            </div>
                        )}

                    </div>
                )}

            </div>
{/* AI Career Assistant */}
{result && (
    //<CareerAssistant analysisId={result.analysis_id} />
    <div className="w-full max-w-8xl mx-auto">
    <CareerAssistant analysisId={result.analysis_id} />
</div>
)}

        </div>
    );
}

export default Dashboard;
