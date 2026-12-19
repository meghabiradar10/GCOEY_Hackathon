import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    IndianRupee, TrendingUp, TrendingDown, PiggyBank,
    Calculator, Sprout, Tractor, Wallet, ArrowRight,
    CheckCircle2, AlertTriangle, Plus, X, BarChart3,
    Leaf, Coins, Milestone, Users, Calendar, Filter,
    ChevronDown, Trash2, PieChart, Download, CloudRain, 
    Zap, FileText, Navigation, Settings, Wrench, Warehouse, 
    History, Clock, Target, ShieldCheck, Info
} from 'lucide-react';
import { jsPDF } from 'jspdf';
import { toast } from 'react-toastify';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { Bar, Doughnut } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
    ArcElement,
    PointElement,
    LineElement
} from 'chart.js';

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
    ArcElement,
    PointElement,
    LineElement
);

const FinancialPlanning = () => {
    const { lang, t } = useLanguage();
    const { user } = useAuth();
    const storageKey = `gramai_farm_transactions_${user?.id ?? 'guest'}`;
    const [activeTab, setActiveTab] = useState('overview'); 
    const [showAddModal, setShowAddModal] = useState(false);
    const [farmerType, setFarmerType] = useState('small');
    const [filterType, setFilterType] = useState('all'); // all, income, expense

    // 1. Multi-Language UI Text
    const t_f = {
        title: { en: 'Farm Ledger', hi: 'फार्म लेजर', mr: 'शेतीचे खाते' },
        balance: { en: 'Farm Balance', hi: 'फार्म बैलेंस', mr: 'शेतीची शिल्लक' },
        income: { en: 'Income', hi: 'आय', mr: 'उत्पन्न' },
        expense: { en: 'Expense', hi: 'खर्च', mr: 'खर्च' },
        overview: { en: 'Snapshot', hi: 'झलक', mr: 'आढावा' },
        ledger: { en: 'Ledger', hi: 'खाता बही', mr: 'खातेवही' },
        analysis: { en: 'Analytics', hi: 'विश्लेषण', mr: 'विश्लेषण' },
        advisory: { en: 'Smart Plan', hi: 'स्मार्ट प्लान', mr: 'स्मार्ट योजना' },
        goals: { en: 'Goals', hi: 'लक्ष्य', mr: 'ध्येय' },
        addBtn: { en: 'Add Entry', hi: 'प्रविष्टि जोड़ें', mr: 'नोंद जोडा' },
        save: { en: 'Save Record', hi: 'रिकॉर्ड सेव करें', mr: 'नोंद जतन करा' },
        category: { en: 'Category', hi: 'श्रेणी', mr: 'वर्ग' },
        amount: { en: 'Amount', hi: 'राशि', mr: 'रक्कम' },
        date: { en: 'Date', hi: 'तारीख', mr: 'तारीख' },
        delete: { en: 'Delete', hi: 'हटाएं', mr: 'हटवा' },
        download: { en: 'Download PDF', hi: 'PDF डाउनलोड करें', mr: 'PDF डाउनलोड करा' }
    };

    const getT = (key) => t_f[key][lang] || t_f[key]['en'];

    // 2. State & Data
    const [transactions, setTransactions] = useState(() => {
        const saved = localStorage.getItem(storageKey);
        return saved ? JSON.parse(saved) : [
            { id: 1, type: 'income', category: 'sell', amount: 45000, date: '2025-06-15', note: 'Paddy Sale Mandi' },
            { id: 2, type: 'expense', category: 'fertilizer', amount: 12500, date: '2025-06-20', note: 'Urea for 5 acres' },
            { id: 3, type: 'expense', category: 'labor', amount: 8000, date: '2025-06-25', note: 'Transplanting' },
            { id: 4, type: 'expense', category: 'machine', amount: 4500, date: '2025-06-28', note: 'Tractor Rent' },
            { id: 5, type: 'income', category: 'govt', amount: 2000, date: '2025-07-01', note: 'PM-KISAN' },
        ];
    });

    const [goals, setGoals] = useState([
        { id: 1, title: 'Buy New Power Tiller', target: 55000, current: 24000, deadline: '2025-12-30', color: 'bg-blue-500' },
        { id: 2, title: 'Seed Fund Kharif 2026', target: 15000, current: 8000, deadline: '2026-05-15', color: 'bg-green-500' }
    ]);

    const [newEntry, setNewEntry] = useState({ type: 'expense', amount: '', category: 'seeds', note: '' });

    useEffect(() => {
        localStorage.setItem(storageKey, JSON.stringify(transactions));
    }, [transactions, storageKey]);

    // 3. Derived Calculations
    const totalIncome = transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
    const totalExpense = transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);
    const balance = totalIncome - totalExpense;

    const filteredTransactions = transactions.filter(t => {
        if (filterType === 'all') return true;
        return t.type === filterType;
    });

    const categories = {
        expense: [
            { id: 'seeds', label: 'Seeds', icon: Sprout, color: 'text-green-600 bg-green-100' },
            { id: 'fertilizer', label: 'Fertilizer', icon: Leaf, color: 'text-emerald-600 bg-emerald-100' },
            { id: 'labor', label: 'Labor', icon: Users, color: 'text-orange-600 bg-orange-100' },
            { id: 'machine', label: 'Machine', icon: Tractor, color: 'text-blue-600 bg-blue-100' },
            { id: 'other', label: 'Other', icon: AlertTriangle, color: 'text-slate-600 bg-slate-100' }
        ],
        income: [
            { id: 'sell', label: 'Crop Sale', icon: Coins, color: 'text-yellow-600 bg-yellow-100' },
            { id: 'govt', label: 'Govt Scheme', icon: IndianRupee, color: 'text-green-600 bg-green-100' },
            { id: 'loan', label: 'Loan', icon: Wallet, color: 'text-purple-600 bg-purple-100' }
        ]
    };

    // 4. Handlers
    const addTransaction = () => {
        if (!newEntry.amount || isNaN(newEntry.amount)) return toast.error("Enter valid amount");
        const entry = {
            id: Date.now(),
            ...newEntry,
            amount: parseFloat(newEntry.amount),
            date: new Date().toISOString().split('T')[0]
        };
        setTransactions([entry, ...transactions]);
        setShowAddModal(false);
        setNewEntry({ type: 'expense', amount: '', category: 'seeds', note: '' });
        toast.success("Transaction recorded");
    };

    const deleteTransaction = (id) => {
        setTransactions(prev => prev.filter(t => t.id !== id));
        toast.info("Deleted transaction");
    };

    const downloadPDF = () => {
        try {
            const doc = new jsPDF();
            doc.setFillColor(34, 197, 94);
            doc.rect(0, 0, 210, 40, 'F');
            doc.setTextColor(255, 255, 255);
            doc.setFontSize(24);
            doc.text("GramAI Farm Ledger Report", 105, 25, { align: 'center' });
            
            doc.setTextColor(50, 50, 50);
            doc.setFontSize(12);
            doc.text(`Farmer ID: GA-${Math.floor(Math.random()*9000)+1000}`, 20, 50);
            doc.text(`Date of Report: ${new Date().toLocaleDateString()}`, 20, 57);
            
            doc.line(20, 65, 190, 65);
            doc.setFontSize(14);
            doc.text(`Total Income: Rs. ${totalIncome.toLocaleString()}`, 20, 75);
            doc.text(`Total Expense: Rs. ${totalExpense.toLocaleString()}`, 20, 82);
            doc.setTextColor(34, 197, 94);
            doc.text(`Net Balance: Rs. ${balance.toLocaleString()}`, 20, 89);
            
            doc.setTextColor(100, 100, 100);
            doc.setFontSize(10);
            let y = 110;
            doc.text("DATE | TYPE | CATEGORY | AMOUNT | NOTE", 20, y);
            doc.line(20, y+2, 190, y+2);
            y += 10;
            
            transactions.forEach((t, i) => {
                const line = `${t.date} | ${t.type.toUpperCase()} | ${t.category} | ${t.amount} | ${t.note || '-'}`;
                doc.text(line, 20, y);
                y += 8;
                if (y > 280) { doc.addPage(); y = 20; }
            });
            
            doc.save("GramAI_Farm_Ledger.pdf");
            toast.success("PDF Downloaded!");
        } catch (e) { toast.error("PDF Export failed"); }
    };

    // 5. Chart Config
    const chartData = {
        labels: ['Income', 'Expense', 'Balance'],
        datasets: [{
            data: [totalIncome, totalExpense, balance],
            backgroundColor: ['#22c55e', '#ef4444', '#3b82f6'],
            borderRadius: 12,
            maxBarThickness: 50
        }]
    };

    const doughnutData = {
        labels: ['Seeds', 'Fertilizer', 'Labor', 'Machine', 'Other'],
        datasets: [{
            data: [4000, 12500, 8000, 4500, 1000], // Mock breakdown
            backgroundColor: ['#4ade80', '#10b981', '#f97316', '#3b82f6', '#94a3b8'],
            borderWidth: 0
        }]
    };

    return (
        <div className="max-w-4xl mx-auto space-y-6 pb-24 px-4 sm:px-0">
            {/* Header / Wallet Section */}
            <div className="relative overflow-hidden rounded-[2.5rem] bg-slate-900 p-8 text-white shadow-2xl">
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary-600/20 rounded-full blur-[100px] -mr-32 -mt-32"></div>
                <div className="relative z-10">
                    <div className="flex justify-between items-start mb-10">
                        <div>
                            <p className="text-slate-400 font-bold uppercase tracking-[0.2em] text-[10px] mb-2">{getT('balance')}</p>
                            <h2 className="text-5xl font-black italic">₹{balance.toLocaleString()}</h2>
                        </div>
                        <div className="p-4 bg-white/10 backdrop-blur-xl rounded-2xl border border-white/5 shadow-xl">
                            <Wallet className="w-8 h-8 text-primary-400" />
                        </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                        <div className="bg-white/5 backdrop-blur-md p-5 rounded-[1.5rem] border border-white/5 flex items-center gap-4">
                            <div className="p-3 bg-green-500/20 rounded-xl"><IndianRupee className="w-5 h-5 text-green-400" /></div>
                            <div>
                                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{getT('income')}</p>
                                <p className="text-xl font-black text-green-400">₹{totalIncome.toLocaleString()}</p>
                            </div>
                        </div>
                        <div className="bg-white/5 backdrop-blur-md p-5 rounded-[1.5rem] border border-white/5 flex items-center gap-4">
                            <div className="p-3 bg-red-500/20 rounded-xl"><IndianRupee className="w-5 h-5 text-red-400" /></div>
                            <div>
                                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{getT('expense')}</p>
                                <p className="text-xl font-black text-red-400">₹{totalExpense.toLocaleString()}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Navigation Tabs */}
            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-2 rounded-2xl flex gap-1 overflow-x-auto scrollbar-hide shadow-sm">
                {['overview', 'ledger', 'analysis', 'advisory'].map(tab => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`flex-1 py-3 px-6 rounded-xl font-black text-[11px] uppercase tracking-wider transition-all whitespace-nowrap ${activeTab === tab
                            ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-xl'
                            : 'text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800'
                            }`}
                    >
                        {getT(tab)}
                    </button>
                ))}
            </div>

            {/* Tab Content */}
            <AnimatePresence mode="wait">
                {activeTab === 'overview' && (
                    <motion.div key="overview" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-6">
                        {/* Scheme Poster */}
                        <div className="bg-gradient-to-br from-amber-400 to-orange-600 rounded-[3rem] p-8 text-white relative overflow-hidden shadow-2xl group">
                            <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
                            <div className="relative z-10 flex flex-col md:flex-row items-center gap-8 text-center md:text-left">
                                <div className="p-6 bg-white/20 backdrop-blur-2xl rounded-full border border-white/20 shadow-2xl animate-pulse">
                                    <IndianRupee size={48} className="text-white" />
                                </div>
                                <div>
                                    <h3 className="text-4xl font-black italic tracking-tighter leading-none mb-3">PM-KISAN <span className="text-slate-900">PRO PLAN</span></h3>
                                    <p className="text-lg font-bold text-white/90 max-w-md">Next ₹2000 is coming in 15 days. Don't spend it on groceries! Buy high-quality seeds.</p>
                                    <div className="flex gap-4 mt-6 justify-center md:justify-start">
                                        <button className="px-6 py-3 bg-slate-900 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl">Apply Now</button>
                                        <button className="px-6 py-3 bg-white text-slate-900 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl">View Details</button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Goals Section */}
                        <div className="space-y-4">
                            <div className="flex justify-between items-center px-4">
                                <h4 className="text-lg font-black italic flex items-center gap-2"><Target className="text-primary-600" /> {getT('goals')}</h4>
                                <button className="text-[10px] font-black uppercase text-primary-600 border-b-2 border-primary-600">Add Goal</button>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {goals.map(goal => (
                                    <div key={goal.id} className="bg-white dark:bg-slate-900 p-6 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-md transition-all group">
                                        <div className="flex justify-between items-start mb-4">
                                            <h5 className="font-black text-slate-800 dark:text-white leading-tight">{goal.title}</h5>
                                            <div className="bg-slate-100 dark:bg-slate-800 p-2 rounded-xl text-slate-400 group-hover:text-primary-600 transition-colors"><Calendar size={14} /></div>
                                        </div>
                                        <div className="flex items-end justify-between mb-2">
                                            <p className="text-2xl font-black italic">₹{goal.current.toLocaleString()}</p>
                                            <p className="text-[10px] font-bold text-slate-400 uppercase">Target: ₹{goal.target.toLocaleString()}</p>
                                        </div>
                                        <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                                            <motion.div 
                                                initial={{ width: 0 }} 
                                                animate={{ width: `${(goal.current / goal.target) * 100}%` }}
                                                className={`h-full ${goal.color}`}
                                            />
                                        </div>
                                        <div className="flex justify-between mt-2 text-[9px] font-black uppercase tracking-widest text-slate-400 italic">
                                            <span>{Math.round((goal.current / goal.target) * 100)}% Reached</span>
                                            <span>Due: {goal.deadline}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                )}

                {activeTab === 'ledger' && (
                    <motion.div key="ledger" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
                        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                            {['all', 'income', 'expense'].map(f => (
                                <button 
                                    key={f}
                                    onClick={() => setFilterType(f)}
                                    className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${filterType === f ? 'bg-primary-600 text-white shadow-lg' : 'bg-white dark:bg-slate-800 text-slate-400 border border-slate-100 dark:border-slate-700'}`}
                                >
                                    {f}
                                </button>
                            ))}
                            <button onClick={downloadPDF} className="ml-auto px-4 py-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
                                <Download size={14} /> PDF
                            </button>
                        </div>
                        
                        <div className="space-y-3">
                            {filteredTransactions.map(t => (
                                <div key={t.id} className="flex items-center justify-between p-5 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-[2rem] hover:shadow-xl transition-all group relative">
                                    <div className="flex items-center gap-5">
                                        <div className={`p-4 rounded-[1.2rem] ${t.type === 'income' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                                            {categories[t.type].find(c => c.id === t.category)?.icon ? React.createElement(categories[t.type].find(c => c.id === t.category).icon, { size: 24 }) : <Info size={24} />}
                                        </div>
                                        <div>
                                            <p className="font-black text-slate-800 dark:text-white mb-0.5">{t.note || t.category}</p>
                                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{t.date} • {t.category}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-6">
                                        <div className="text-right">
                                            <p className={`text-xl font-black italic ${t.type === 'income' ? 'text-green-600' : 'text-red-600'}`}>
                                                {t.type === 'income' ? '+' : '-'}₹{t.amount.toLocaleString()}
                                            </p>
                                            <span className="text-[9px] font-black text-slate-300 uppercase leading-none">Verified</span>
                                        </div>
                                        <button onClick={() => deleteTransaction(t.id)} className="p-3 text-slate-200 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all opacity-0 group-hover:opacity-100">
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                </div>
                            ))}
                            {filteredTransactions.length === 0 && (
                                <div className="text-center py-20 bg-slate-50 dark:bg-slate-800/20 rounded-[3rem] border-2 border-dashed border-slate-200 dark:border-slate-800">
                                    <History size={48} className="mx-auto text-slate-200 mb-4" />
                                    <p className="font-bold text-slate-400">No transactions found for this filter.</p>
                                </div>
                            )}
                        </div>
                    </motion.div>
                )}

                {activeTab === 'analysis' && (
                    <motion.div key="analysis" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <div className="bg-white dark:bg-slate-900 p-8 rounded-[3rem] border border-slate-100 dark:border-slate-800 shadow-xl">
                            <h4 className="text-xl font-black italic mb-8">Asset & Debt Flow</h4>
                            <div className="h-64 flex items-center justify-center">
                                <Bar data={chartData} options={{ responsive: true, plugins: { legend: { display: false } }, scales: { y: { grid: { display: false } }, x: { grid: { display: false } } } }} />
                            </div>
                        </div>
                        <div className="bg-slate-900 p-8 rounded-[3rem] text-white shadow-2xl relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-primary-600/30 blur-[50px] -mr-16 -mt-16"></div>
                            <h4 className="text-xl font-black italic mb-8 flex items-center gap-2">Smart Insights <Sparkles size={18} className="text-amber-400" /></h4>
                            <div className="space-y-6">
                                <div className="flex gap-4">
                                    <div className="p-3 bg-white/10 rounded-xl shrink-0"><TrendingDown className="text-red-400" /></div>
                                    <p className="text-sm font-bold text-slate-300 leading-relaxed">Your fertilizer spending is 22% higher than similar farms in your area. Consider soil testing.</p>
                                </div>
                                <div className="flex gap-4">
                                    <div className="p-3 bg-white/10 rounded-xl shrink-0"><ShieldCheck className="text-green-400" /></div>
                                    <p className="text-sm font-bold text-slate-300 leading-relaxed">You have enough savings to buy seeds for Kharif without a loan! Debt risk: <span className="text-green-400">Low</span></p>
                                </div>
                                <div className="p-4 bg-primary-600/20 border border-primary-600/30 rounded-2xl">
                                    <p className="text-[10px] uppercase font-black tracking-widest text-primary-400 mb-2">Recommendation</p>
                                    <p className="text-xs font-bold text-white leading-relaxed">Sell your remaining paddy stock by Friday. Prices expected to dip by 4% next week.</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}

                {activeTab === 'advisory' && (
                    <motion.div key="advisory" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                         <div className="bg-white dark:bg-slate-900 p-2 rounded-2xl flex gap-1 overflow-x-auto border border-slate-100 dark:border-slate-800">
                            {[
                                { id: 'small', label: 'Small (< 2 Ac)' },
                                { id: 'medium', label: 'Medium (2-10 Ac)' },
                                { id: 'commercial', label: 'Comm (> 10 Ac)' }
                            ].map(p => (
                                <button 
                                    key={p.id}
                                    onClick={() => setFarmerType(p.id)}
                                    className={`flex-1 py-3 px-4 rounded-xl font-black text-[10px] uppercase tracking-wider transition-colors ${farmerType === p.id ? 'bg-primary-600 text-white' : 'text-slate-500 hover:bg-slate-50'}`}
                                >
                                    {p.label}
                                </button>
                            ))}
                        </div>
                        <AdvisorySection type={farmerType} />
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Floating Action Button */}
            <button
                onClick={() => setShowAddModal(true)}
                className="fixed bottom-24 right-6 w-16 h-16 bg-primary-600 text-white rounded-full shadow-[0_10px_40px_rgba(34,197,94,0.4)] flex items-center justify-center hover:scale-110 active:scale-95 transition-all z-40 border-4 border-white dark:border-slate-900"
            >
                <Plus size={32} />
            </button>

            {/* Add Record Modal */}
            <AnimatePresence>
                {showAddModal && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowAddModal(false)} className="absolute inset-0 bg-black/80 backdrop-blur-md" />
                        <motion.div initial={{ scale: 0.9, y: 40, opacity: 0 }} animate={{ scale: 1, y: 0, opacity: 1 }} exit={{ scale: 0.9, y: 40, opacity: 0 }} className="relative w-full max-w-md bg-white dark:bg-slate-900 rounded-[3rem] p-10 shadow-2xl overflow-hidden" onClick={e => e.stopPropagation()}>
                            <div className="flex justify-between items-center mb-8">
                                <h3 className="text-3xl font-black italic tracking-tighter">{getT('addBtn')}</h3>
                                <button onClick={() => setShowAddModal(false)} className="p-3 bg-red-100 text-red-600 rounded-full"><X size={20} /></button>
                            </div>
                            
                            <div className="space-y-8">
                                <div className="flex bg-slate-100 dark:bg-slate-800 p-1.5 rounded-[1.5rem]">
                                    <button onClick={() => setNewEntry({...newEntry, type: 'expense'})} className={`flex-1 py-4 rounded-xl font-black text-xs uppercase tracking-widest transition-all ${newEntry.type === 'expense' ? 'bg-white dark:bg-slate-700 shadow-xl text-red-600' : 'text-slate-400'}`}>Expense</button>
                                    <button onClick={() => setNewEntry({...newEntry, type: 'income'})} className={`flex-1 py-4 rounded-xl font-black text-xs uppercase tracking-widest transition-all ${newEntry.type === 'income' ? 'bg-white dark:bg-slate-700 shadow-xl text-green-600' : 'text-slate-400'}`}>Income</button>
                                </div>

                                <div>
                                    <label className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] ml-2 mb-3 block">{getT('amount')}</label>
                                    <div className="relative">
                                        <span className="absolute left-6 top-1/2 -translate-y-1/2 text-3xl font-black text-slate-300">₹</span>
                                        <input 
                                            type="number" 
                                            value={newEntry.amount}
                                            onChange={e => setNewEntry({...newEntry, amount: e.target.value})}
                                            className="w-full pl-14 pr-8 py-8 bg-slate-50 dark:bg-slate-800 rounded-[2.5rem] text-4xl font-black outline-none focus:ring-4 focus:ring-primary-500/20 transition-all"
                                            placeholder="0"
                                            autoFocus
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] ml-2 mb-3 block">{getT('category')}</label>
                                    <div className="grid grid-cols-4 gap-3">
                                        {categories[newEntry.type].map(cat => (
                                            <button 
                                                key={cat.id} 
                                                onClick={() => setNewEntry({...newEntry, category: cat.id})}
                                                className={`flex flex-col items-center justify-center gap-2 p-4 rounded-2xl border-2 transition-all ${newEntry.category === cat.id ? 'border-primary-600 bg-primary-50 dark:bg-primary-950/30' : 'border-transparent bg-slate-50 dark:bg-slate-800'}`}
                                            >
                                                <cat.icon size={24} className={newEntry.category === cat.id ? 'text-primary-600' : 'text-slate-400'} />
                                                <span className={`text-[8px] font-black uppercase truncate w-full text-center ${newEntry.category === cat.id ? 'text-primary-600' : 'text-slate-500'}`}>{cat.label}</span>
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <input 
                                    type="text" 
                                    value={newEntry.note}
                                    onChange={e => setNewEntry({...newEntry, note: e.target.value})}
                                    placeholder="Add a note (e.g. Sold to Raju)"
                                    className="w-full px-8 py-5 bg-slate-50 dark:bg-slate-800 rounded-2xl font-bold text-sm outline-none focus:ring-2 focus:ring-primary-600"
                                />

                                <button onClick={addTransaction} className="w-full py-6 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-[2rem] font-black text-lg tracking-widest shadow-2xl active:scale-95 transition-all uppercase">
                                    {getT('save')}
                                </button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

// Help components
const AdvisorySection = ({ type }) => {
    const plans = {
        small: [
            { title: 'Seeds over Snacks', desc: 'Invest ₹1200 from PM-KISAN into Hybrid Paddy seeds to increase yield by 30%.', icon: Sprout, color: 'text-green-600 bg-green-50' },
            { title: 'Emergency Buffer', desc: 'Keep ₹800 in your Bank Savings for unexpected pest attacks.', icon: ShieldCheck, color: 'text-blue-600 bg-blue-50' }
        ],
        medium: [
            { title: 'Mechanization', desc: 'Rent a Harvester early. Avoid dependency on scarce seasonal labor.', icon: Tractor, color: 'text-orange-600 bg-orange-50' },
            { title: 'Soil Nutrition', desc: 'Get soil tested at GramAI Hub to reduce Urea costs by 15%.', icon: Wrench, color: 'text-primary-600 bg-primary-50' }
        ],
        commercial: [
            { title: 'Direct Export', desc: 'Switch to Basmati export quality. Potential margin increase: 40%.', icon: Warehouse, color: 'text-purple-600 bg-purple-50' },
            { title: 'Solar Power', desc: 'Install Solar Pump with 60% Govt Subsidy. Zero fuel cost forever.', icon: Zap, color: 'text-amber-600 bg-amber-50' }
        ]
    };

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {plans[type].map((plan, i) => (
                <div key={i} className="bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all cursor-pointer group">
                    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform ${plan.color}`}>
                        <plan.icon size={32} />
                    </div>
                    <h5 className="font-black text-xl mb-3 tracking-tighter italic">{plan.title}</h5>
                    <p className="text-sm font-bold text-slate-500 leading-relaxed">{plan.desc}</p>
                    <div className="mt-8 flex items-center gap-2 text-primary-600 font-black text-[10px] uppercase tracking-widest">
                        Activate Plan <ArrowRight size={14} />
                    </div>
                </div>
            ))}
        </div>
    );
};

const Sparkles = ({ size, className }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/>
        <path d="M5 3v4"/><path d="M19 17v4"/><path d="M3 5h4"/><path d="M17 19h4"/>
    </svg>
);

export default FinancialPlanning;
