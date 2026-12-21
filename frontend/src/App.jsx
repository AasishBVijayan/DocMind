
import { useRef, useState } from "react";
import {
  LayoutDashboard,
  Files,
  MessageSquare,
  Settings,
  Search,
  Bell,
  Plus,
  Upload,
  FileText,
  File,
  MoreHorizontal,
  ArrowUpRight,
  Sparkles,
  Clock3,
  CheckCircle2,
  Menu,
  X,
} from "lucide-react";

const documents = [
  {
    name: "Machine Learning Research.pdf",
    type: "PDF",
    size: "2.4 MB",
    date: "Today",
    status: "Ready",
  },
  {
    name: "Project Documentation.docx",
    type: "DOCX",
    size: "1.2 MB",
    date: "Yesterday",
    status: "Ready",
  },
  {
    name: "Research Notes.txt",
    type: "TXT",
    size: "24 KB",
    date: "Dec 18",
    status: "Ready",
  },
];

const navigation = [
  { label: "Dashboard", icon: LayoutDashboard },
  { label: "My Documents", icon: Files },
  { label: "Chat History", icon: MessageSquare },
];

function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const fileInput = useRef(null);

  function handleFile(event) {
    const file = event.target.files?.[0];

    if (file) {
      const allowed = [
        "application/pdf",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        "text/plain",
      ];

      if (!allowed.includes(file.type)) {
        alert("Please select a PDF, DOCX, or TXT file.");
        event.target.value = "";
        return;
      }

      setSelectedFile(file);
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col
        border-r border-slate-200 bg-white transition-transform
        lg:translate-x-0
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="flex h-20 items-center justify-between px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white">
              <Sparkles size={22} />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight">
                DocMind
              </h1>
              <p className="text-xs text-slate-400">
                AI Document Assistant
              </p>
            </div>
          </div>

          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden"
          >
            <X size={20} />
          </button>
        </div>

        <div className="px-4 pt-8">
          <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
            Workspace
          </p>

          <nav className="space-y-1">
            {navigation.map((item) => {
              const Icon = item.icon;
              const active = activePage === item.label;

              return (
                <button
                  key={item.label}
                  onClick={() => {
                    setActivePage(item.label);
                    setSidebarOpen(false);
                  }}
                  className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition
                  ${
                    active
                      ? "bg-indigo-50 text-indigo-700"
                      : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                  }`}
                >
                  <Icon size={19} />
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="mt-auto border-t border-slate-100 p-4">
          <button
            onClick={() => setActivePage("Settings")}
            className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium ${
              activePage === "Settings"
                ? "bg-indigo-50 text-indigo-700"
                : "text-slate-500 hover:bg-slate-50"
            }`}
          >
            <Settings size={19} />
            Settings
          </button>

          <div className="mt-4 flex items-center gap-3 rounded-xl bg-slate-50 p-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-700">
              U
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">
                Your Workspace
              </p>
              <p className="text-xs text-slate-400">
                Free Plan
              </p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main area */}
      <main className="min-h-screen lg:ml-64">

        {/* Header */}
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-slate-200 bg-white/90 px-5 backdrop-blur sm:px-8">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg p-2 hover:bg-slate-100 lg:hidden"
            >
              <Menu size={21} />
            </button>

            <div>
              <h2 className="text-lg font-semibold">
                {activePage}
              </h2>
              <p className="hidden text-xs text-slate-400 sm:block">
                Manage and explore your knowledge
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button className="rounded-xl border border-slate-200 p-2.5 text-slate-500 hover:bg-slate-50">
              <Bell size={19} />
            </button>

            <div className="hidden h-9 w-9 items-center justify-center rounded-full bg-indigo-100 font-semibold text-indigo-700 sm:flex">
              U
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="mx-auto max-w-7xl space-y-8 px-5 py-8 sm:px-8">

          {/* Welcome */}
          <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <p className="mb-2 text-sm font-medium text-indigo-600">
                YOUR AI WORKSPACE
              </p>
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                Welcome to DocMind
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                Upload your documents and start exploring them with AI.
              </p>
            </div>

            <button
              onClick={() => fileInput.current?.click()}
              className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700"
            >
              <Plus size={18} />
              Upload Document
            </button>
          </section>

          {/* Statistics */}
          <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            <StatCard
              title="Total Documents"
              value="0"
              subtitle="Your document library"
              icon={Files}
            />
            <StatCard
              title="AI Conversations"
              value="0"
              subtitle="Questions answered"
              icon={MessageSquare}
            />
            <StatCard
              title="Storage Used"
              value="0 MB"
              subtitle="Document storage"
              icon={FileText}
            />
          </section>

          {/* Upload section */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-5">
              <h3 className="text-lg font-semibold">
                Upload Documents
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Add your documents to start asking questions.
              </p>
            </div>

            <button
              onClick={() => fileInput.current?.click()}
              className="flex w-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 px-5 py-10 text-center transition hover:border-indigo-400 hover:bg-indigo-50/50"
            >
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-600">
                <Upload size={25} />
              </div>

              <p className="font-semibold text-slate-800">
                Click to browse your files
              </p>
              <p className="mt-2 text-sm text-slate-500">
                PDF, DOCX and TXT files supported
              </p>
              <p className="mt-3 text-xs text-slate-400">
                Document processing will be handled by DocMind AI
              </p>
            </button>

            <input
              ref={fileInput}
              type="file"
              accept=".pdf,.docx,.txt"
              className="hidden"
              onChange={handleFile}
            />

            {selectedFile && (
              <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-indigo-100 bg-indigo-50 p-4">
                <div className="flex min-w-0 items-center gap-3">
                  <FileText className="shrink-0 text-indigo-600" />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold">
                      {selectedFile.name}
                    </p>
                    <p className="text-xs text-slate-500">
                      {(selectedFile.size / 1024).toFixed(1)} KB
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    setSelectedFile(null);
                    fileInput.current.value = "";
                  }}
                  className="text-sm text-red-600"
                >
                  Remove
                </button>
              </div>
            )}
          </section>

          {/* Recent documents */}
          <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-6">
              <div>
                <h3 className="font-semibold">Recent Documents</h3>
                <p className="mt-1 text-xs text-slate-400">
                  Your recently added files
                </p>
              </div>

              <button
                onClick={() => setActivePage("My Documents")}
                className="flex items-center gap-1 text-sm font-medium text-indigo-600 hover:text-indigo-700"
              >
                View all <ArrowUpRight size={16} />
              </button>
            </div>

            <div className="divide-y divide-slate-100">
              {documents.map((doc) => (
                <div
                  key={doc.name}
                  className="flex flex-wrap items-center justify-between gap-4 px-6 py-4 hover:bg-slate-50"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
                      <File size={20} />
                    </div>

                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold">
                        {doc.name}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        {doc.type} · {doc.size} · {doc.date}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
                      <CheckCircle2 size={13} />
                      {doc.status}
                    </span>
                    <button className="text-slate-400 hover:text-slate-700">
                      <MoreHorizontal size={20} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* AI assistant card */}
          <section className="overflow-hidden rounded-2xl bg-slate-900 p-6 text-white sm:p-8">
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
              <div>
                <div className="mb-3 flex items-center gap-2 text-indigo-300">
                  <Sparkles size={19} />
                  <span className="text-xs font-semibold uppercase tracking-wider">
                    AI Assistant
                  </span>
                </div>

                <h3 className="text-xl font-semibold">
                  Your documents, understood.
                </h3>

                <p className="mt-2 max-w-lg text-sm leading-6 text-slate-400">
                  Ask questions, discover insights and get answers
                  grounded in your uploaded documents.
                </p>
              </div>

              <button
                onClick={() => setActivePage("Chat History")}
                className="flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-slate-900 hover:bg-indigo-50"
              >
                <MessageSquare size={17} />
                Open AI Chat
              </button>
            </div>
          </section>

          <footer className="pb-4 text-center text-xs text-slate-400">
            DocMind · AI-powered document intelligence
          </footer>

        </div>
      </main>
    </div>
  );
}

function StatCard({ title, value, subtitle, icon: Icon }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-500">
          {title}
        </p>
        <div className="rounded-xl bg-indigo-50 p-2.5 text-indigo-600">
          <Icon size={19} />
        </div>
      </div>

      <p className="mt-4 text-2xl font-bold">{value}</p>
      <p className="mt-1 text-xs text-slate-400">{subtitle}</p>
    </div>
  );
}

export default App;
