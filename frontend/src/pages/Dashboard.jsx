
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
        <div className="min-h-screen bg-[#0B1220] text-[#F8FAFC] p-5 md:p-8">

            {/* Header */}

            {/* Header */}
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-10 gap-6">

                <div className="flex items-start gap-4">
                    <div className="w-1.5 self-stretch min-h-[75px] rounded-full bg-cyan-400"></div>

                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <BrainCircuit size={25} className="text-cyan-400" />

                            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">
                                AI Powered Platform
                            </span>
                        </div>

                        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">
                            Smart CV Analyzer <span className="text-cyan-400">AI</span>
                        </h1>

                        <p className="text-slate-400 mt-2 text-sm md:text-base">
                            Analyze your CV and discover your professional potential.
                        </p>
                    </div>
                </div>

                <div className="flex items-center gap-3 bg-[#111C32] border border-slate-700/70 px-5 py-3 rounded-lg w-fit">
                    <div className="w-2 h-2 rounded-full bg-emerald-400"></div>

                    <span className="text-sm font-medium text-slate-300">
                        System Operational
                    </span>

                    <span className="text-xs text-slate-500 border-l border-slate-700 pl-3">
                        v1.0
                    </span>
                </div>

            </div>


            {/* Dashboard Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                <div className="bg-[#111C32] border border-slate-800 p-6 rounded-2xl hover:border-blue-500/50 transition-all duration-300 hover:-translate-y-1 shadow-lg shadow-black/10">
                    <div className="bg-blue-500/15 w-12 h-12 rounded-xl flex items-center justify-center mb-5">
                        <FileText size={25} className="text-blue-400" />
                    </div>

                    <p className="text-slate-400 text-sm">CV Analysis</p>
                    <h2 className="text-2xl font-bold text-white mt-2">
                        Analyze CV
                    </h2>
                    <p className="text-slate-500 text-sm mt-2">
                        Extract information from your CV.
                    </p>
                </div>

                <div className="bg-[#111C32] border border-slate-800 p-6 rounded-2xl hover:border-cyan-500/50 transition-all duration-300 hover:-translate-y-1 shadow-lg shadow-black/10">
                    <div className="bg-cyan-500/15 w-12 h-12 rounded-xl flex items-center justify-center mb-5">
                        <BrainCircuit size={25} className="text-cyan-400" />
                    </div>

                    <p className="text-slate-400 text-sm">AI Skills Extraction</p>
                    <h2 className="text-2xl font-bold text-white mt-2">
                        Extract Skills
                    </h2>
                    <p className="text-slate-500 text-sm mt-2">
                        Discover your technical skills.
                    </p>
                </div>

                <div className="bg-[#111C32] border border-slate-800 p-6 rounded-2xl hover:border-blue-500/50 transition-all duration-300 hover:-translate-y-1 shadow-lg shadow-black/10">
                    <div className="bg-blue-500/15 w-12 h-12 rounded-xl flex items-center justify-center mb-5">
                        <Target size={25} className="text-blue-400" />
                    </div>

                    <p className="text-slate-400 text-sm">Job Matching</p>
                    <h2 className="text-2xl font-bold text-white mt-2">
                        Match Your CV
                    </h2>
                    <p className="text-slate-500 text-sm mt-2">
                        Compare your CV with job offers.
                    </p>
                </div>

            </div>

            {/* Upload Section */}
            <div className="mt-10 bg-[#111C32] rounded-2xl border border-slate-800 shadow-xl shadow-black/10 p-6 md:p-8">
                <div className="flex items-center gap-3 mb-6">
                    <div className="bg-cyan-500/10 p-2.5 rounded-xl">
                        <Upload size={25} className="text-cyan-400" />
                    </div>
                    <h2 className="text-xl font-semibold text-white">
                        Upload Your CV
                    </h2>
                </div>

                <div className="border-2 border-dashed border-slate-700 bg-[#0B1220] rounded-2xl p-8 md:p-10 text-center hover:border-cyan-500/50 transition-all duration-300">
                    <div className="w-16 h-16 bg-blue-500/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                        <FileText size={38} className="text-cyan-400" />
                    </div>

                    <p className="text-slate-400 mb-5">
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
                            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-xl cursor-pointer font-medium transition-all shadow-lg shadow-blue-900/30"
                        >
                            <Upload size={20} />
                            Upload
                        </label>

                        {file && (
                            <p className="mt-4 text-sm text-cyan-300">
                                Selected file: {file.name}
                            </p>
                        )}
                    </div>

                    <button
                        onClick={handleUpload}
                        disabled={loading || !file}
                        className="bg-cyan-400 hover:bg-cyan-300 disabled:bg-slate-700 disabled:text-slate-400 text-[#071525] px-7 py-3 rounded-xl font-bold transition-all shadow-lg shadow-cyan-900/20"
                    >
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
                    <div className="mt-6 p-4 bg-red-500/10 border border-red-500/20 text-red-300 rounded-xl flex gap-2 items-center">
                        <AlertCircle size={20} />
                        {error}
                    </div>
                )}

                {/* CV Analysis Result */}
                {result && (
                    <div className="mt-8">

                        <div className="flex items-center gap-2 text-emerald-400 mb-5">
                            <CheckCircle size={22} />
                            <h2 className="text-xl font-bold">
                                CV Analysis Completed!
                            </h2>
                        </div>


                        <div className="bg-[#111C32] border border-slate-700/70 rounded-2xl px-5 py-4 mb-6 shadow-lg">

                            <div className="flex flex-wrap items-center gap-y-4">

                                <div className="flex-1 min-w-[180px] pr-5">
                                    <p className="text-xs text-slate-500 font-medium mb-1">
                                        FILE NAME
                                    </p>
                                    <p className="text-sm text-white font-semibold break-all">
                                        {result.filename}
                                    </p>
                                </div>

                                <div className="hidden sm:block w-px h-10 bg-slate-700"></div>

                                <div className="flex-1 min-w-[120px] sm:px-6">
                                    <p className="text-xs text-slate-500 font-medium mb-1">
                                        ANALYSIS ID
                                    </p>
                                    <p className="text-sm text-cyan-300 font-semibold">
                                        #{result.analysis_id}
                                    </p>
                                </div>

                                <div className="hidden sm:block w-px h-10 bg-slate-700"></div>

                                <div className="flex-1 min-w-[120px] sm:pl-6">
                                    <p className="text-xs text-slate-500 font-medium mb-1">
                                        LANGUAGE
                                    </p>
                                    <p className="text-sm text-white font-semibold uppercase">
                                        {result.language}
                                    </p>
                                </div>

                            </div>
                        </div>


                        <h3 className="text-lg font-bold mb-4 text-white">
                            Extracted Skills
                        </h3>


                        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                            {Object.entries(result.skills || {}).map(
                                ([category, skills]) => (
                                    <div
                                        key={category}
                                        className="group relative bg-[#111C32] border border-slate-700/60 rounded-2xl p-5 transition-all duration-300 hover:border-cyan-400/40 hover:-translate-y-1 hover:shadow-lg hover:shadow-cyan-950/30"
                                    >
                                        <div className="flex items-center justify-between mb-5">
                                            <div className="flex items-center gap-3">
                                                <div className="w-1 h-6 rounded-full bg-cyan-400"></div>
                                                <h4 className="font-semibold text-white text-base">
                                                    {category}
                                                </h4>
                                            </div>


                                        </div>

                                        <div className="flex flex-wrap gap-2">
                                            {skills.map((skill) => (
                                                <span
                                                    key={skill}
                                                    className="bg-[#172943] text-slate-200 border border-slate-700/70 px-3 py-2 rounded-lg text-sm hover:bg-cyan-400/10 hover:border-cyan-400/30 hover:text-cyan-200 transition-all duration-200"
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
                    <div className="mt-10 bg-[#111C32] border border-slate-800 rounded-2xl p-6 shadow-xl">


                        <div className="mb-5">
                            <div className="flex items-center gap-4 mb-3">
                                <div className="w-12 h-12 flex items-center justify-center bg-cyan-400/10 border border-cyan-400/20 rounded-2xl">
                                    <Target size={25} className="text-cyan-400" />
                                </div>

                                <div>
                                    <h2 className="text-xl font-bold text-white">
                                        Job Description Matching
                                    </h2>
                                    <p className="text-sm text-slate-500 mt-1">
                                        Compare your profile with job requirements
                                    </p>
                                </div>
                            </div>

                            <p className="text-slate-400 text-sm mt-5 mb-3">
                                Paste the job description below to evaluate your compatibility.
                            </p>

                            <div className="relative">
                                <textarea
                                    value={jobDescription}
                                    onChange={(event) => {
                                        setJobDescription(event.target.value);
                                        setJobResult(null);
                                        setJobError("");
                                    }}
                                    placeholder="Paste the job description here..."
                                    rows={7}
                                    className="w-full bg-[#0B1528] border border-slate-700/80 text-slate-200 placeholder-slate-500 rounded-2xl p-5 outline-none focus:border-cyan-400/50 focus:ring-2 focus:ring-cyan-400/10 transition-all duration-300 resize-y leading-relaxed"
                                />

                                <div className="absolute bottom-4 right-4 text-xs text-slate-600 pointer-events-none">
                                    Job requirements
                                </div>
                            </div>
                        </div>


                        <button
                            onClick={handleJobMatch}
                            disabled={jobLoading}
                            className="mt-4 bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-xl font-semibold transition-all disabled:opacity-50 shadow-lg shadow-blue-900/20"
                        >
                            {jobLoading ? "Analyzing..." : "Analyze Job Match"}
                        </button>

                        {jobError && (
                            <p className="text-red-400 mt-4">{jobError}</p>
                        )}

                        {/* Job Matching Results */}
                        {jobResult && (
                            <div className="mt-8 border-t border-slate-700 pt-6">

                                <h3 className="text-xl font-bold mb-5 text-white">
                                    Job Matching Results
                                </h3>

                                <div className="bg-gradient-to-br from-blue-950/70 to-[#0B1220] border border-blue-500/30 rounded-2xl p-6 mb-6">
                                    <p className="text-slate-300 mb-4">
                                        Matching Score
                                    </p>

                                    <div className="bg-[#0B1220] border border-slate-700 rounded-2xl p-5 mb-2 shadow-lg">

                                        <div className="flex justify-center py-3">
                                            <div className="relative w-40 h-40">

                                                <svg viewBox="0 0 160 160" className="w-full h-full">

                                                    <defs>
                                                        <linearGradient id="scoreGradient">
                                                            <stop offset="0%" stopColor="#2563EB" />
                                                            <stop offset="100%" stopColor="#22D3EE" />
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
                                                        stroke="#1E293B"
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
                                                    <span className="text-xs text-cyan-400 tracking-widest">
                                                        MATCH
                                                    </span>
                                                </div>

                                            </div>
                                        </div>

                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                                    {/* Matched Skills */}
                                    <div className="bg-[#0D2422] border border-emerald-500/20 rounded-2xl p-5">
                                        <h4 className="font-bold text-emerald-400 mb-3">
                                            Matched Skills
                                        </h4>

                                        {jobResult.matching_result?.matched_skills?.length > 0 ? (
                                            <div className="flex flex-wrap gap-2">
                                                {jobResult.matching_result.matched_skills.map((skill) => (
                                                    <span
                                                        key={skill}
                                                        className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 rounded-full px-3 py-2 text-sm"
                                                    >
                                                        {skill}
                                                    </span>
                                                ))}
                                            </div>
                                        ) : (
                                            <p className="text-slate-400">
                                                No matched skills found.
                                            </p>
                                        )}
                                    </div>

                                    {/* Missing Skills */}
                                    <div className="bg-[#261C19] border border-orange-500/20 rounded-2xl p-5">
                                        <h4 className="font-bold text-orange-400 mb-3">
                                            Missing Skills
                                        </h4>

                                        {jobResult.matching_result?.missing_skills?.length > 0 ? (
                                            <div className="flex flex-wrap gap-2">
                                                {jobResult.matching_result.missing_skills.map((skill) => (
                                                    <span
                                                        key={skill}
                                                        className="bg-orange-500/10 border border-orange-500/20 text-orange-300 rounded-full px-3 py-2 text-sm"
                                                    >
                                                        {skill}
                                                    </span>
                                                ))}
                                            </div>
                                        ) : (
                                            <p className="text-slate-400">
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
                <div className="w-full max-w-8xl mx-auto mt-8">
                    <CareerAssistant analysisId={result.analysis_id} />
                </div>
            )}

        </div>
    );
}

export default Dashboard;
