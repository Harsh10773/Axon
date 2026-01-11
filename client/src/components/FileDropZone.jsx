import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { UploadCloud } from 'lucide-react';

const FileDropZone = ({ isDragging, setIsDragging }) => {
    return (
        <AnimatePresence>
            {isDragging && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onDragLeave={() => setIsDragging(false)}
                    onDrop={(e) => {
                        e.preventDefault();
                        setIsDragging(false);
                        const files = Array.from(e.dataTransfer.files);
                        console.log("Dropped files:", files);
                        alert(`Dropped ${files.length} files. (Upload logic would go here)`);
                    }}
                    onDragOver={(e) => e.preventDefault()}
                    className="absolute inset-2 z-50 bg-white/90 backdrop-blur-sm border-2 border-dashed border-brand-bubble-user rounded-xl flex flex-col items-center justify-center p-8 text-brand-bubble-user"
                >
                    <motion.div
                        animate={{ y: [0, -10, 0] }}
                        transition={{ repeat: Infinity, duration: 2 }}
                    >
                        <UploadCloud size={64} />
                    </motion.div>
                    <h2 className="text-2xl font-bold mt-4">Drop files to upload</h2>
                    <p className="text-slate-500 mt-2 text-center">Your files will be shared in this channel instantly.</p>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default FileDropZone;
