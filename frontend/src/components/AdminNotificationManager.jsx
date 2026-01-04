import { useState, useEffect, useCallback } from 'react';
import socket from '../api/socket';
import { useSpeech } from '../hooks/useSpeech';
import { Volume2, VolumeX, Bell, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const AdminNotificationManager = () => {
    const [enabled, setEnabled] = useState(false);
    const [language, setLanguage] = useState('en');
    const [notifications, setNotifications] = useState([]);
    const { speak } = useSpeech();

    const handleNewOrder = useCallback((data) => {
        // 1. Add to local notifications list
        const newNotification = {
            id: Date.now(),
            ...data,
            timestamp: new Date().toLocaleTimeString()
        };

        setNotifications(prev => [newNotification, ...prev].slice(0, 5));

        // 2. Play Voice Alert if enabled
        if (enabled) {
            const alertText = data.voiceAlerts[language] || data.voiceAlerts['en'];
            const speechLang = language === 'en' ? 'en-US' : language === 'hi' ? 'hi-IN' : 'mr-IN';
            speak(alertText, speechLang);
        }
    }, [enabled, language, speak]);

    useEffect(() => {
        // Connect and join admin room
        socket.connect();
        socket.emit('joinAdminRoom');

        socket.on('newOrder', handleNewOrder);

        return () => {
            socket.off('newOrder', handleNewOrder);
            socket.disconnect();
        };
    }, [handleNewOrder]);

    const removeNotification = (id) => {
        setNotifications(prev => prev.filter(n => n.id !== id));
    };

    return (
        <div className="fixed top-6 right-6 z-50 flex flex-col items-end gap-4 w-96">
            {/* Control Panel */}
            <div className="glass p-4 rounded-2xl flex items-center justify-between w-full border-indigo-500/20">
                <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${enabled ? 'bg-indigo-500/20 text-indigo-400' : 'bg-slate-800 text-slate-500'}`}>
                        {enabled ? <Volume2 size={20} /> : <VolumeX size={20} />}
                    </div>
                    <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Voice Alerts</p>
                        <p className="text-sm font-medium text-slate-200">{enabled ? 'Active' : 'Disabled'}</p>
                    </div>
                </div>

                <div className="flex items-center gap-2">
                    <select
                        value={language}
                        onChange={(e) => setLanguage(e.target.value)}
                        className="bg-slate-800 text-xs border-none rounded-lg px-2 py-1 text-slate-300 focus:ring-1 focus:ring-indigo-500"
                    >
                        <option value="en">English</option>
                        <option value="hi">हिन्दी</option>
                        <option value="mr">मराठी</option>
                    </select>

                    <button
                        onClick={() => setEnabled(!enabled)}
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${enabled ? 'bg-indigo-500' : 'bg-slate-700'}`}
                    >
                        <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${enabled ? 'translate-x-6' : 'translate-x-1'}`} />
                    </button>
                </div>
            </div>

            {/* Notifications Stack */}
            <div className="space-y-3 w-full">
                <AnimatePresence>
                    {notifications.map((notif) => (
                        <motion.div
                            key={notif.id}
                            initial={{ opacity: 0, x: 50, scale: 0.9 }}
                            animate={{ opacity: 1, x: 0, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.5, transition: { duration: 0.2 } }}
                            className="glass p-4 rounded-xl border-l-4 border-l-indigo-500 flex items-start gap-4 relative group"
                        >
                            <div className="bg-indigo-500/10 p-2 rounded-full text-indigo-400">
                                <Bell size={18} />
                            </div>
                            <div className="flex-1">
                                <div className="flex items-center justify-between mb-1">
                                    <h4 className="text-sm font-bold text-slate-100">New Order</h4>
                                    <span className="text-[10px] text-slate-500">{notif.timestamp}</span>
                                </div>
                                <p className="text-xs text-slate-400 leading-relaxed">{notif.message}</p>
                                <div className="mt-2 flex items-center gap-2">
                                    <span className="text-[10px] px-2 py-0.5 bg-slate-800 rounded-full text-slate-300">
                                        ID: #{notif.order._id.slice(-6).toUpperCase()}
                                    </span>
                                    {notif.order.isVoiceOrder && (
                                        <span className="text-[10px] px-2 py-0.5 bg-indigo-500/10 text-indigo-400 rounded-full flex items-center gap-1">
                                            <Volume2 size={10} /> Voice Order
                                        </span>
                                    )}
                                </div>
                            </div>
                            <button
                                onClick={() => removeNotification(notif.id)}
                                className="absolute right-2 top-2 opacity-0 group-hover:opacity-100 p-1 text-slate-500 hover:text-slate-300 transition-opacity"
                            >
                                <CheckCircle2 size={14} />
                            </button>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default AdminNotificationManager;
