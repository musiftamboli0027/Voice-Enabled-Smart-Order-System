import { useState, useCallback, useEffect } from 'react';

export const useSpeech = () => {
    const [isListening, setIsListening] = useState(false);
    const [transcript, setTranscript] = useState('');
    const [error, setError] = useState(null);

    // Initializing SpeechRecognition (Cross-browser check)
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    let recognition = null;

    if (SpeechRecognition) {
        recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = true;
        recognition.lang = 'en-US';
    }

    const startListening = useCallback(() => {
        if (!recognition) {
            setError('Speech Recognition not supported in this browser.');
            return;
        }
        setError(null);
        setTranscript('');
        setIsListening(true);
        recognition.start();
    }, [recognition]);

    const stopListening = useCallback(() => {
        if (recognition) {
            recognition.stop();
            setIsListening(false);
        }
    }, [recognition]);

    useEffect(() => {
        if (!recognition) return;

        recognition.onresult = (event) => {
            const currentTranscript = event.results[0][0].transcript;
            setTranscript(currentTranscript);
        };

        recognition.onend = () => {
            setIsListening(false);
        };

        recognition.onerror = (event) => {
            setError(`Recognition error: ${event.error}`);
            setIsListening(false);
        };
    }, [recognition]);

    // Text-to-Speech (Speaking)
    const speak = useCallback((text, lang = 'en-US') => {
        if (!window.speechSynthesis) return;

        // Cancel ongoing speech
        window.speechSynthesis.cancel();

        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = lang;
        utterance.rate = 1;
        utterance.pitch = 1;

        // Optional: Pick a specific voice if needed
        const voices = window.speechSynthesis.getVoices();
        if (lang.startsWith('hi')) {
            const hindiVoice = voices.find(v => v.lang.includes('hi-IN'));
            if (hindiVoice) utterance.voice = hindiVoice;
        } else if (lang.startsWith('mr')) {
            const marathiVoice = voices.find(v => v.lang.includes('mr-IN'));
            if (marathiVoice) utterance.voice = marathiVoice;
        }

        window.speechSynthesis.speak(utterance);
    }, []);

    return {
        isListening,
        transcript,
        setTranscript,
        error,
        startListening,
        stopListening,
        speak
    };
};
