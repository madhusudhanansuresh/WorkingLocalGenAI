import React, { useRef, useState } from "react";
import styles from "./QuestionInput.module.css"; // adjust this to your style path
import { IconButton } from "@fluentui/react";

interface Props {
    onSend: (message: string, files?: File[]) => void;
    clearOnSend?: boolean;
    disabled?: boolean;
    placeholder?: string;
    showSpeechInput?: boolean;
}

export const QuestionInput = ({ onSend, clearOnSend = false, disabled, placeholder }: Props) => {
    const [question, setQuestion] = useState("");
    const [attachedFiles, setAttachedFiles] = useState<File[]>([]);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleSend = () => {
        if (question.trim() !== "" || attachedFiles.length > 0) {
            onSend(question, attachedFiles);
            if (clearOnSend) {
                setQuestion("");
                setAttachedFiles([]);
            }
        }
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (files) {
            setAttachedFiles(prev => [...prev, ...Array.from(files)]);
        }
    };

    const removeFile = (index: number) => {
        setAttachedFiles(prev => prev.filter((_, i) => i !== index));
    };

    return (
        <div className={styles.inputContainer}>
            <div className={styles.inputRow}>
                <input
                    className={styles.inputBox}
                    type="text"
                    placeholder={placeholder}
                    value={question}
                    disabled={disabled}
                    onChange={e => setQuestion(e.target.value)}
                    onKeyDown={e => {
                        if (e.key === "Enter" && !e.shiftKey) {
                            e.preventDefault();
                            handleSend();
                        }
                    }}
                />

                <input type="file" ref={fileInputRef} style={{ display: "none" }} multiple onChange={handleFileChange} />
                <IconButton iconProps={{ iconName: "Attach" }} title="Attach file" onClick={() => fileInputRef.current?.click()} disabled={disabled} />
                <button className={styles.sendButton} onClick={handleSend} disabled={disabled || (question.trim() === "" && attachedFiles.length === 0)}>
                    <span className={styles.sendArrow}>➤</span>
                </button>
            </div>

            {attachedFiles.length > 0 && (
                <div className={styles.filePreviewRow}>
                    {attachedFiles.map((file, index) => (
                        <div key={index} className={styles.fileItem}>
                            <span>{file.name}</span>
                            <button onClick={() => removeFile(index)} className={styles.removeFileBtn}>
                                ×
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};
