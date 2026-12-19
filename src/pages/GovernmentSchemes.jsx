import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    IndianRupee, FileText, CheckCircle2, AlertCircle,
    ChevronRight, Download, Phone, MapPin, Calendar,
    Users, Shield, Sprout, Tractor, Warehouse, CloudRain,
    BookOpen, Video, ExternalLink, Search, Filter,
    TrendingUp, Award, Building2, Landmark, Info, ShieldCheck
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { toast } from 'react-toastify';

const GovernmentSchemes = () => {
    const { lang } = useLanguage(); // en, hi, mr
    const [selectedScheme, setSelectedScheme] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [filterCategory, setFilterCategory] = useState('all');

    const getVal = (obj) => obj[lang] || obj['en'];

    const generatePDF = async (scheme) => {
        try {
            const { jsPDF } = await import('jspdf');
            const doc = new jsPDF();
            const title = getVal(scheme.name);

            doc.setFontSize(20);
            const splitTitle = doc.splitTextToSize(title, 170);
            doc.text(splitTitle, 20, 20);

            doc.setFontSize(12);
            doc.text(`Category: ${scheme.category.toUpperCase()}`, 20, 40);

            const desc = doc.splitTextToSize(getVal(scheme.description), 170);
            doc.text(desc, 20, 50);

            let y = 70;
            doc.setFontSize(14);
            doc.text("Benefits:", 20, y);
            y += 10;
            doc.setFontSize(12);
            const benefits = doc.splitTextToSize(getVal(scheme.benefit), 170);
            doc.text(benefits, 20, y);

            y += 20 + (benefits.length * 5);

            doc.setFontSize(14);
            doc.text("Eligibility:", 20, y);
            y += 10;
            doc.setFontSize(12);
            const eligibility = doc.splitTextToSize(getVal(scheme.eligibility), 170);
            doc.text(eligibility, 20, y);

            doc.save(`${title.substring(0, 10)}_guide.pdf`);
            toast.success("Scheme Guide Downloaded!");
        } catch (error) {
            console.error(error);
            toast.error("Could not generate PDF");
        }
    };

    // UI Translations
    const ui = {
        title: {
            en: 'Government Schemes & Solutions',
            hi: 'सरकारी योजनाएं और समाधान',
            mr: 'सरकारी योजना आणि उपाय'
        },
        subtitle: {
            en: 'Complete guide to utilize government schemes - Step by step process, documents, and solutions',
            hi: 'सरकारी योजनाओं का लाभ उठाने के लिए पूरी गाइड - चरण दर चरण प्रक्रिया, दस्तावेज और समाधान',
            mr: 'सरकारी योजनांचा लाभ घेण्यासाठी संपूर्ण मार्गदर्शक - टप्प्याटप्प्याने प्रक्रिया, कागदपत्रे आणि उपाय'
        },
        searchPlaceholder: {
            en: 'Search schemes by name or description...',
            hi: 'नाम या विवरण द्वारा योजनाएं खोजें...',
            mr: 'नावाने किंवा वर्णनानुसार योजना शोधा...'
        },
        activeSchemes: {
            en: 'Active Schemes',
            hi: 'सक्रिय योजनाएं',
            mr: 'सक्रिय योजना'
        },
        benefit: { en: 'Benefit', hi: 'लाभ', mr: 'लाभ' },
        eligibility: { en: 'Eligibility', hi: 'पात्रता', mr: 'पात्रता' },
        helpline: { en: 'Helpline', hi: 'हेल्पलाइन', mr: 'हेल्पलाईन' },
        documents: { en: 'Required Documents', hi: 'आवश्यक दस्तावेज', mr: 'आवश्यक कागदपत्रे' },
        steps: { en: 'Application Process', hi: 'आवेदन प्रक्रिया', mr: 'अर्ज प्रक्रिया' },
        issues: { en: 'Common Issues', hi: 'सामान्य समस्याएं', mr: 'सामान्य समस्या' },
        tips: { en: 'Pro Tips', hi: 'प्रो टिप्स', mr: 'प्रो टिप्स' },
        viewGuide: { en: 'View Complete Guide', hi: 'पूरी गाइड देखें', mr: 'संपूर्ण मार्गदर्शक पहा' },
        officialSite: { en: 'Visit Official Website', hi: 'आधिकारिक वेबसाइट पर जाएं', mr: 'अधिकृत वेबसाइटला भेट द्या' },
        watchVideo: { en: 'Watch Tutorial', hi: 'ट्यूटोरियल देखें', mr: 'ट्यूटोरियल पहा' },
        downloadPdf: { en: 'Download PDF', hi: 'PDF डाउनलोड करें', mr: 'PDF डाउनलोड करा' }
    };

    const schemes = [
        {
            id: 1,
            name: {
                en: 'PM-KISAN (Pradhan Mantri Kisan Samman Nidhi)',
                hi: 'पीएम-किसान (प्रधानमंत्री किसान सम्मान निधि)',
                mr: 'पीएम-किसान (प्रधानमंत्री किसान सन्मान निधी)'
            },
            category: 'financial',
            icon: IndianRupee,
            color: 'bg-green-600',
            benefit: {
                en: '₹6,000/year (₹2,000 every 4 months)',
                hi: '₹6,000/वर्ष (हर 4 महीने में ₹2,000)',
                mr: '₹६,०००/वर्ष (दर ४ महिन्यांनी ₹२,०००)'
            },
            eligibility: {
                en: 'All landholding farmers',
                hi: 'सभी भूमिधारी किसान',
                mr: 'सर्व जमीनधारक शेतकरी'
            },
            description: {
                en: 'Direct income support to all landholding farmers to supplement their financial needs.',
                hi: 'किसानों की वित्तीय जरूरतों को पूरा करने के लिए प्रत्यक्ष आय सहायता।',
                mr: 'सर्व जमीनधारक शेतकऱ्यांच्या आर्थिक गरजा पूर्ण करण्यासाठी थेट उत्पन्न सहाय्य.'
            },
            documents: [
                { en: 'Aadhaar Card', hi: 'आधार कार्ड', mr: 'आधार कार्ड' },
                { en: 'Bank Account Details (with IFSC)', hi: 'बैंक खाता विवरण', mr: 'बँक खाते तपशील' },
                { en: 'Land Ownership Documents', hi: 'भूमि स्वामित्व दस्तावेज', mr: 'जमीन मालकीची कागदपत्रे' }
            ],
            steps: [
                { en: 'Visit PM-KISAN portal', hi: 'पीएम-किसान पोर्टल पर जाएं', mr: 'पीएम-किसान पोर्टलला भेट द्या' },
                { en: 'New Farmer Registration', hi: 'नया किसान पंजीकरण', mr: 'नवीन शेतकरी नोंदणी' },
                { en: 'Enter Aadhaar details', hi: 'आधार विवरण दर्ज करें', mr: 'आधार तपशील प्रविष्ट करा' }
            ],
            helpline: '155261 / 011-24300606',
            website: 'https://pmkisan.gov.in',
            videoUrl: '#',
            commonIssues: [
                { en: 'Aadhaar not linked', hi: 'आधार लिंक नहीं है', mr: 'आधार लिंक नाही' }
            ],
            tips: [
                { en: 'Keep mobile active', hi: 'मोबाइल नंबर चालू रखें', mr: 'मोबाईल नंबर सक्रिय ठेवा' }
            ]
        },
        {
            id: 2,
            name: {
                en: 'Namo Shetkari Mahasanman Nidhi',
                hi: 'नमो शेतकरी महासन्मान निधि',
                mr: 'नमो शेतकरी महासन्मान निधी'
            },
            category: 'financial',
            icon: IndianRupee,
            color: 'bg-blue-600',
            benefit: {
                en: '₹6,000/year in addition to PM-KISAN',
                hi: 'पीएम-किसान के अतिरिक्त ₹6,000/वर्ष',
                mr: 'पीएम-किसान व्यतिरिक्त ₹६,०००/वर्ष'
            },
            eligibility: {
                en: 'Farmers in Maharashtra registered under PM-KISAN',
                hi: 'महाराष्ट्र के किसान जो पीएम-किसान के तहत पंजीकृत हैं',
                mr: 'महाराष्ट्रातील शेतकरी जे पीएम-किसान अंतर्गत नोंदणीकृत आहेत'
            },
            description: {
                en: 'Additional financial support by Maharashtra Govt for farmers.',
                hi: 'महाराष्ट्र सरकार द्वारा किसानों के लिए अतिरिक्त वित्तीय सहायता।',
                mr: 'महाराष्ट्र सरकारकडून शेतकऱ्यांसाठी अतिरिक्त आर्थिक सहाय्य.'
            },
            documents: [
                { en: 'Aadhaar Card', hi: 'आधार कार्ड', mr: 'आधार कार्ड' },
                { en: 'PM-KISAN ID', hi: 'पीएम-किसान आईडी', mr: 'पीएम-किसान आयडी' }
            ],
            steps: [
                { en: 'Register on MahaDBT', hi: 'महाडीबीटी पर पंजीकरण करें', mr: 'महाडीबीटी वर नोंदणी करा' },
                { en: 'Select Scheme', hi: 'योजना चुनें', mr: 'योजना निवडा' }
            ],
            helpline: '1800-102-5311',
            website: 'https://mahashetkari.maharashtra.gov.in',
            videoUrl: '#',
            commonIssues: [],
            tips: []
        },
        {
            id: 3,
            name: {
                en: 'Magel Tyala Shettale (Farm Ponds)',
                hi: 'मागेल त्याला शेततळे',
                mr: 'मागेल त्याला शेततळे'
            },
            category: 'agricultural',
            icon: Sprout,
            color: 'bg-purple-600',
            benefit: {
                en: 'Subsidy for pond construction',
                hi: 'तालाब निर्माण के लिए सब्सिडी',
                mr: 'शेततळे बांधण्यासाठी अनुदान'
            },
            eligibility: {
                en: 'Farmers in Maharashtra',
                hi: 'महाराष्ट्र के किसान',
                mr: 'महाराष्ट्रातील शेतकरी'
            },
            description: {
                en: 'Providing water storage solutions for irrigation through farm ponds.',
                hi: 'खेत तालाबों के माध्यम से सिंचाई के लिए जल भंडारण समाधान प्रदान करना।',
                mr: 'शेततळ्यांद्वारे सिंचनासाठी पाणी साठवणुकीचे पर्याय उपलब्ध करून देणे.'
            },
            documents: [
                { en: '7/12 Extract', hi: '7/12 उतारा', mr: '७/१२ उतारा' },
                { en: 'Aadhaar Card', hi: 'आधार कार्ड', mr: 'आधार कार्ड' }
            ],
            steps: [
                { en: 'Apply on MahaDBT', hi: 'महाडीबीटी पर आवेदन करें', mr: 'महाडीबीटी वर अर्ज करा' }
            ],
            helpline: '1800-120-8040',
            website: 'https://mahadbt.maharashtra.gov.in',
            videoUrl: '#',
            commonIssues: [],
            tips: []
        }
    ];

    const categories = [
        { id: 'all', name: { en: 'All Schemes', hi: 'सभी योजनाएं', mr: 'सर्व योजना' }, icon: Landmark },
        { id: 'financial', name: { en: 'Financial', hi: 'वित्तीय', mr: 'आर्थिक' }, icon: IndianRupee },
        { id: 'insurance', name: { en: 'Insurance', hi: 'बीमा', mr: 'विमा' }, icon: Shield },
        { id: 'agricultural', name: { en: 'Agriculture', hi: 'कृषि', mr: 'कृषी' }, icon: Sprout },
        { id: 'training', name: { en: 'Training', hi: 'प्रशिक्षण', mr: 'प्रशिक्षण' }, icon: BookOpen },
        { id: 'marketing', name: { en: 'Marketing', hi: 'विपणन', mr: 'विपणन' }, icon: TrendingUp },
        { id: 'storage', name: { en: 'Storage', hi: 'भंडारण', mr: 'साठवणूक' }, icon: Warehouse }
    ];

    const filteredSchemes = schemes.filter(scheme => {
        const sName = getVal(scheme.name);
        const sDesc = getVal(scheme.description);
        const matchesSearch = sName.toLowerCase().includes(searchQuery.toLowerCase()) ||
            sDesc.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = filterCategory === 'all' || scheme.category === filterCategory;
        return matchesSearch && matchesCategory;
    });

    return (
        <div className="space-y-8 pb-12">
            {/* Header */}
            <div className="space-y-4">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h2 className="text-3xl font-black flex items-center gap-3">
                            <div className="p-3 bg-gradient-to-r from-orange-600 to-red-600 rounded-2xl">
                                <Landmark className="w-8 h-8 text-white" />
                            </div>
                            {getVal(ui.title)}
                        </h2>
                        <p className="text-slate-500 dark:text-slate-400 mt-2 font-medium">
                            {getVal(ui.subtitle)}
                        </p>
                    </div>
                    <div className="flex items-center gap-3 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-950/30 dark:to-emerald-950/30 px-6 py-3 rounded-2xl border border-green-200 dark:border-green-800">
                        <CheckCircle2 className="w-5 h-5 text-green-600" />
                        <div>
                            <p className="text-xs font-bold text-green-600 uppercase">Available Now</p>
                            <p className="text-sm font-black text-green-700 dark:text-green-400">{schemes.length} {getVal(ui.activeSchemes)}</p>
                        </div>
                    </div>
                </div>

                {/* Integration Banner */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="relative overflow-hidden bg-gradient-to-r from-indigo-600 to-purple-600 rounded-3xl p-6 md:p-8 text-white shadow-xl shadow-indigo-900/20"
                >
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                    <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                        <div>
                            <div className="flex items-center gap-2 mb-2">
                                <span className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider">New Integration</span>
                                <span className="flex items-center gap-1 text-xs font-bold text-indigo-100"><ShieldCheck className="w-3 h-3" /> Official Partner</span>
                            </div>
                            <h3 className="text-2xl md:text-3xl font-black mb-2">Maharashtra Service Point</h3>
                            <p className="text-indigo-100 font-medium max-w-xl">
                                Direct application gateway for exclusive farmer services. Collaborate and apply for multiple state schemes in one place.
                            </p>
                        </div>
                        <a
                            href="https://mahadbt.maharashtra.gov.in"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 bg-white text-indigo-600 px-6 py-3.5 rounded-xl font-black shadow-lg hover:shadow-xl hover:scale-105 transition-all whitespace-nowrap"
                        >
                            Visit Service Point <ExternalLink className="w-5 h-5" />
                        </a>
                    </div>
                </motion.div>

                {/* Search & Filter */}
                <div className="flex flex-col md:flex-row gap-4">
                    <div className="flex-1 relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                        <input
                            type="text"
                            placeholder={getVal(ui.searchPlaceholder)}
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-12 pr-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary-500"
                        />
                    </div>
                    <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0">
                        {categories.map(cat => (
                            <button
                                key={cat.id}
                                onClick={() => setFilterCategory(cat.id)}
                                className={`flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-bold whitespace-nowrap transition-all ${filterCategory === cat.id
                                    ? 'bg-primary-600 text-white shadow-lg'
                                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                                    }`}
                            >
                                <cat.icon className="w-4 h-4" />
                                {getVal(cat.name)}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredSchemes.map(scheme => (
                    <motion.div
                        key={scheme.id}
                        whileHover={{ y: -5 }}
                        onClick={() => setSelectedScheme(scheme)}
                        className="glass-card p-6 rounded-3xl cursor-pointer group"
                    >
                        <div className="flex items-start justify-between mb-4">
                            <div className={`${scheme.color} p-4 rounded-2xl group-hover:scale-110 transition-transform`}>
                                <scheme.icon className="w-6 h-6 text-white" />
                            </div>
                            <ChevronRight className="w-5 h-5 text-slate-400" />
                        </div>
                        <h3 className="text-lg font-black mb-2 line-clamp-2">{getVal(scheme.name)}</h3>
                        <p className="text-sm text-slate-500 dark:text-slate-400 mb-4 line-clamp-2">{getVal(scheme.description)}</p>
                        <div className="space-y-3">
                            <div className="flex items-center gap-2 bg-green-50 dark:bg-green-950/30 px-3 py-2 rounded-xl">
                                <IndianRupee className="w-4 h-4 text-green-600" />
                                <span className="text-sm font-bold text-green-700 dark:text-green-400">{getVal(scheme.benefit)}</span>
                            </div>
                            <div className="flex items-center gap-2 bg-blue-50 dark:bg-blue-950/30 px-3 py-2 rounded-xl">
                                <Users className="w-4 h-4 text-blue-600" />
                                <span className="text-sm font-bold text-blue-700 dark:text-blue-400">{getVal(scheme.eligibility)}</span>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Modal */}
            <AnimatePresence>
                {selectedScheme && (
                    <motion.div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setSelectedScheme(null)}>
                        <motion.div className="bg-white dark:bg-slate-900 rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
                            <div className={`${selectedScheme.color} p-8 text-white relative`}>
                                <button onClick={() => setSelectedScheme(null)} className="absolute top-6 right-6 p-2 bg-white/20 rounded-xl">×</button>
                                <h2 className="text-2xl font-black">{getVal(selectedScheme.name)}</h2>
                            </div>
                            <div className="p-8 space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    <div className="bg-green-50 dark:bg-green-950/20 p-4 rounded-2xl">
                                        <p className="text-xs font-bold text-green-600 uppercase">Benefit</p>
                                        <p className="font-black">{getVal(selectedScheme.benefit)}</p>
                                    </div>
                                    <div className="bg-blue-50 dark:bg-blue-950/20 p-4 rounded-2xl">
                                        <p className="text-xs font-bold text-blue-600 uppercase">Eligibility</p>
                                        <p className="font-black">{getVal(selectedScheme.eligibility)}</p>
                                    </div>
                                    <div className="bg-purple-50 dark:bg-purple-950/20 p-4 rounded-2xl">
                                        <p className="text-xs font-bold text-purple-600 uppercase">Helpline</p>
                                        <p className="font-black">{selectedScheme.helpline}</p>
                                    </div>
                                </div>

                                {selectedScheme.documents && (
                                    <div>
                                        <h3 className="font-black flex items-center gap-2 mb-3"><FileText className="w-5 h-5" /> Required Documents</h3>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                                            {selectedScheme.documents.map((doc, i) => (
                                                <div key={i} className="flex items-center gap-2 bg-slate-50 dark:bg-slate-800 p-3 rounded-xl">
                                                    <CheckCircle2 className="w-4 h-4 text-green-600" />
                                                    <span className="text-sm font-bold">{getVal(doc)}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {selectedScheme.steps && (
                                    <div>
                                        <h3 className="font-black flex items-center gap-2 mb-3"><BookOpen className="w-5 h-5" /> Process</h3>
                                        <div className="space-y-2">
                                            {selectedScheme.steps.map((step, i) => (
                                                <div key={i} className="flex gap-3 bg-slate-50 dark:bg-slate-800 p-4 rounded-xl">
                                                    <div className="w-6 h-6 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold text-xs">{i+1}</div>
                                                    <p className="text-sm font-bold">{getVal(step)}</p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <a href={selectedScheme.website} target="_blank" className="btn-primary py-4 flex items-center justify-center gap-2">Official Website <ExternalLink className="w-4 h-4" /></a>
                                    <button onClick={() => generatePDF(selectedScheme)} className="bg-slate-100 dark:bg-slate-800 py-4 rounded-2xl font-bold flex items-center justify-center gap-2">Download Guide <Download className="w-4 h-4" /></button>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default GovernmentSchemes;
