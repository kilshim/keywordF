
import React, { useState, useEffect, useRef } from 'react';

interface SettingsModalProps {
    onClose: () => void;
}

const SettingsModal: React.FC<SettingsModalProps> = ({ onClose }) => {
    const [apiKey, setApiKey] = useState('');
    const [message, setMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);
    const modalRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const storedKey = localStorage.getItem('gemini_api_key');
        if (storedKey) {
            setApiKey(storedKey);
        }

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                onClose();
            }
        };
        const handleClickOutside = (event: MouseEvent) => {
            if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
                onClose();
            }
        };

        document.addEventListener('keydown', handleKeyDown);
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('keydown', handleKeyDown);
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [onClose]);

    const handleSave = () => {
        if (!apiKey.trim()) {
            setMessage({ text: 'API Key를 입력해주세요.', type: 'error' });
            return;
        }
        localStorage.setItem('gemini_api_key', apiKey.trim());
        setMessage({ text: 'API Key가 안전하게 저장되었습니다.', type: 'success' });
        setTimeout(() => {
            onClose();
        }, 1000);
    };

    const handleDelete = () => {
        localStorage.removeItem('gemini_api_key');
        setApiKey('');
        setMessage({ text: 'API Key가 삭제되었습니다.', type: 'success' });
    };

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
            <div ref={modalRef} className="bg-slate-900 border border-slate-700 rounded-lg shadow-2xl w-full max-w-md flex flex-col">
                <header className="p-4 flex justify-between items-center border-b border-slate-700">
                    <h2 className="text-xl font-bold text-cyan-400">설정</h2>
                    <button onClick={onClose} className="p-1 rounded-full text-slate-400 hover:bg-slate-700" aria-label="Close modal">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                    </button>
                </header>
                <main className="p-6 space-y-6">
                    <div>
                        <label htmlFor="api-key" className="block text-sm font-medium text-slate-300 mb-2">
                            Gemini API Key
                        </label>
                        <input
                            type="password"
                            id="api-key"
                            value={apiKey}
                            onChange={(e) => setApiKey(e.target.value)}
                            placeholder="AIza..."
                            className="w-full bg-slate-800 text-white placeholder-slate-500 border-2 border-slate-600 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition duration-300"
                        />
                        <p className="text-xs text-slate-500 mt-2">
                            * 입력한 키는 브라우저(Local Storage)에만 저장되며 서버로 전송되지 않습니다.
                            <br />
                            * <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline">Google AI Studio</a>에서 키를 발급받을 수 있습니다.
                        </p>
                    </div>

                    {message && (
                        <div className={`p-3 rounded-md text-sm font-bold ${message.type === 'success' ? 'bg-green-900/50 text-green-300' : 'bg-red-900/50 text-red-300'}`}>
                            {message.text}
                        </div>
                    )}

                    <div className="flex gap-3 pt-2">
                        <button
                            onClick={handleSave}
                            className="flex-1 bg-cyan-600 text-white font-bold py-2 px-4 rounded-md hover:bg-cyan-500 transition duration-300"
                        >
                            저장하기
                        </button>
                        <button
                            onClick={handleDelete}
                            className="bg-red-900/50 border border-red-700 text-red-300 font-bold py-2 px-4 rounded-md hover:bg-red-800/50 transition duration-300"
                        >
                            삭제
                        </button>
                    </div>
                </main>
            </div>
        </div>
    );
};

export default SettingsModal;
