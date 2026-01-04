import { useState, useEffect } from 'react';
import { useSpeech } from '../hooks/useSpeech';
import api from '../api/axios';
import { Mic, MicOff, Send, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const UserOrderConsole = () => {
    const { isListening, transcript, setTranscript, startListening, stopListening, speak } = useSpeech();
    const [status, setStatus] = useState('idle'); // idle, listening, processing, success
    const [orderPreview, setOrderPreview] = useState(null);

    const handleVoiceOrder = async () => {
        if (isListening) {
            stopListening();
        } else {
            setTranscript('');
            startListening();
            setStatus('listening');
        }
    };

    useEffect(() => {
        if (!isListening && status === 'listening' && transcript) {
            processOrder(transcript);
        }
    }, [isListening, transcript, status]);

    const processOrder = async (text) => {
        setStatus('processing');

        // SIMPLE INTENT DETECTION (In production, use NLP/OpenAI here)
        const orderText = text.toLowerCase();
        let items = [];
        let price = 0;

        if (orderText.includes('pizza')) {
            items.push({ name: 'Veg Pizza', quantity: 1, price: 15 });
            price = 15;
        } else if (orderText.includes('burger')) {
            items.push({ name: 'Cheese Burger', quantity: 1, price: 10 });
            price = 10;
        }

        if (items.length > 0) {
            setOrderPreview({ items, totalPrice: price, transcript: text });
            speak(`I found a ${items[0].name} in your request. Should I place the order?`);
            setStatus('preview');
        } else {
            speak("I'm sorry, I couldn't understand the items. Please try again or type manually.");
            setStatus('idle');
        }
    };

    const confirmOrder = async () => {
        try {
            await api.post('/orders', {
                ...orderPreview,
                isVoiceOrder: true,
                voiceTranscript: orderPreview.transcript
            });
            speak("Order placed successfully! The shop is preparing your food.");
            setStatus('success');
            setTimeout(() => {
                setStatus('idle');
                setOrderPreview(null);
            }, 3000);
        } catch (err) {
            speak("There was an error placing your order. Please try again.");
            setStatus('idle');
        }
    };

    return (
        <div className="max-w-xl mx-auto mt-20 p-8 glass rounded-3xl border-indigo-500/20 text-center">
            <div className="mb-8">
                <div className="w-20 h-20 bg-indigo-500/10 rounded-full flex items-center justify-center mx-auto mb-4 border border-indigo-500/20">
                    <ShoppingBag className="text-indigo-400" size={32} />
                </div>
                <h2 className="text-3xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
                    Smart Voice Order
                </h2>
                <p className="text-slate-400 mt-2">Try saying "I want to order a pizza"</p>
            </div>

            <div className="relative mb-10">
                <AnimatePresence mode="wait">
                    {isListening && (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="absolute -top-12 left-0 right-0 text-indigo-400 text-sm font-medium flex items-center justify-center gap-2"
                        >
                            <span className="flex h-2 w-2 rounded-full bg-indigo-500 animate-ping" />
                            Listening...
                        </motion.div>
                    )}
                </AnimatePresence>

                <div className={`p-6 bg-slate-900/50 rounded-2xl border min-h-[100px] flex items-center justify-center transition-all ${isListening ? 'border-indigo-500 shadow-lg shadow-indigo-500/10' : 'border-slate-800'}`}>
                    <p className={`text-lg font-medium ${transcript ? 'text-slate-200' : 'text-slate-500 italic'}`}>
                        {transcript || "Speak now..."}
                    </p>
                </div>
            </div>

            <div className="flex flex-col gap-4">
                {status === 'preview' ? (
                    <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="flex gap-3">
                        <button onClick={confirmOrder} className="flex-1 btn-primary py-4 text-lg">
                            Confirm Order
                        </button>
                        <button onClick={() => setStatus('idle')} className="px-6 py-4 bg-slate-800 hover:bg-slate-700 rounded-xl font-bold transition-all">
                            Cancel
                        </button>
                    </motion.div>
                ) : (
                    <button
                        onClick={handleVoiceOrder}
                        className={`w-full py-6 rounded-2xl flex flex-col items-center gap-3 transition-all ${isListening ? 'bg-red-500/10 border-red-500/40 text-red-400' : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-xl shadow-indigo-500/20'}`}
                    >
                        {isListening ? <MicOff size={32} /> : <Mic size={32} />}
                        <span className="font-bold text-lg">{isListening ? 'Tap to Finish' : 'Start Voice Order'}</span>
                    </button>
                )}
            </div>

            <AnimatePresence>
                {status === 'success' && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-6 p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-400 font-medium"
                    >
                        Order Placed Successfully! 🎉
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default UserOrderConsole;
