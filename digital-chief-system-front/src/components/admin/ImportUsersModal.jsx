import React, { useState } from 'react';
import { X, Download, Upload, CheckCircle2, AlertCircle, FileSpreadsheet, ArrowRight } from 'lucide-react';
import { api } from '../../services/api';

const ImportUsersModal = ({ onClose, onSuccess }) => {
    const [step, setStep] = useState(1);
    const [file, setFile] = useState(null);
    const [uploading, setUploading] = useState(false);
    const [result, setResult] = useState(null);

    const handleDownloadTemplate = async () => {
        try {
            await api.downloadImportTemplate();
        } catch (error) {
            alert('下载模板失败: ' + error.message);
        }
    };

    const handleFileChange = (e) => {
        const selectedFile = e.target.files[0];
        if (selectedFile) {
            setFile(selectedFile);
        }
    };

    const handleUpload = async () => {
        if (!file) return;
        setUploading(true);
        try {
            const res = await api.importUsers(file);
            setResult(res);
            setStep(3);
            if (onSuccess) onSuccess();
        } catch (error) {
            alert('导入失败: ' + error.message);
        } finally {
            setUploading(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white rounded-xl w-[600px] p-6 shadow-2xl">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-lg font-bold">批量导入用户</h3>
                    <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
                        <X size={20} />
                    </button>
                </div>

                {/* Steps Indicator */}
                <div className="flex items-center justify-between mb-8 px-8">
                    <div className={`flex flex-col items-center gap-2 ${step >= 1 ? 'text-blue-600' : 'text-slate-400'}`}>
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${step >= 1 ? 'bg-blue-100' : 'bg-slate-100'}`}>1</div>
                        <span className="text-xs">下载模板</span>
                    </div>
                    <div className={`h-[1px] flex-1 mx-4 ${step >= 2 ? 'bg-blue-600' : 'bg-slate-200'}`}></div>
                    <div className={`flex flex-col items-center gap-2 ${step >= 2 ? 'text-blue-600' : 'text-slate-400'}`}>
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${step >= 2 ? 'bg-blue-100' : 'bg-slate-100'}`}>2</div>
                        <span className="text-xs">上传文件</span>
                    </div>
                    <div className={`h-[1px] flex-1 mx-4 ${step >= 3 ? 'bg-blue-600' : 'bg-slate-200'}`}></div>
                    <div className={`flex flex-col items-center gap-2 ${step >= 3 ? 'text-blue-600' : 'text-slate-400'}`}>
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${step >= 3 ? 'bg-blue-100' : 'bg-slate-100'}`}>3</div>
                        <span className="text-xs">导入结果</span>
                    </div>
                </div>

                {/* Step 1: Download Template */}
                {step === 1 && (
                    <div className="text-center py-8">
                        <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-600">
                            <FileSpreadsheet size={32} />
                        </div>
                        <h4 className="text-base font-medium text-slate-800 mb-2">第一步：下载导入模板</h4>
                        <p className="text-sm text-slate-500 mb-6 max-w-xs mx-auto">
                            请先下载标准模板，按照格式填写用户信息。注意：标红字段为必填项。
                        </p>
                        <button
                            onClick={handleDownloadTemplate}
                            className="px-6 py-2.5 bg-white border border-blue-200 text-blue-600 rounded-lg hover:bg-blue-50 font-medium flex items-center gap-2 mx-auto"
                        >
                            <Download size={16} /> 下载 Excel 模板
                        </button>
                        <div className="mt-8 flex justify-end">
                            <button
                                onClick={() => setStep(2)}
                                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2"
                            >
                                下一步 <ArrowRight size={16} />
                            </button>
                        </div>
                    </div>
                )}

                {/* Step 2: Upload File */}
                {step === 2 && (
                    <div className="text-center py-8">
                        <div className="border-2 border-dashed border-slate-200 rounded-xl p-8 mb-6 hover:border-blue-400 transition-colors">
                            <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400">
                                <Upload size={32} />
                            </div>
                            <p className="text-sm text-slate-600 mb-2">点击或拖拽文件到此处上传</p>
                            <p className="text-xs text-slate-400">支持 .xlsx, .xls 格式文件</p>
                            <input
                                type="file"
                                accept=".xlsx, .xls"
                                onChange={handleFileChange}
                                className="absolute inset-0 opacity-0 cursor-pointer"
                            />
                        </div>
                        {file && (
                            <div className="flex items-center justify-center gap-2 text-sm text-slate-700 mb-6 bg-slate-50 py-2 rounded-lg">
                                <FileSpreadsheet size={16} className="text-green-600" />
                                {file.name}
                                <button onClick={() => setFile(null)} className="text-slate-400 hover:text-red-500 ml-2">
                                    <X size={14} />
                                </button>
                            </div>
                        )}
                        <div className="flex justify-between">
                            <button
                                onClick={() => setStep(1)}
                                className="px-4 py-2 text-slate-500 hover:bg-slate-100 rounded-lg"
                            >
                                上一步
                            </button>
                            <button
                                onClick={handleUpload}
                                disabled={!file || uploading}
                                className={`px-6 py-2 bg-blue-600 text-white rounded-lg flex items-center gap-2 ${(!file || uploading) ? 'opacity-50 cursor-not-allowed' : 'hover:bg-blue-700'}`}
                            >
                                {uploading ? '导入中...' : '开始导入'}
                            </button>
                        </div>
                    </div>
                )}

                {/* Step 3: Results */}
                {step === 3 && result && (
                    <div className="py-4">
                        <div className="text-center mb-6">
                            <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4 text-green-600">
                                <CheckCircle2 size={32} />
                            </div>
                            <h4 className="text-lg font-bold text-slate-800">导入完成</h4>
                            <p className="text-slate-500 mt-1">{result.message}</p>
                        </div>

                        {result.errors && result.errors.length > 0 && (
                            <div className="bg-red-50 rounded-lg p-4 mb-6 max-h-40 overflow-y-auto">
                                <h5 className="text-sm font-bold text-red-700 mb-2 flex items-center gap-2">
                                    <AlertCircle size={14} /> 失败详情
                                </h5>
                                <ul className="space-y-1">
                                    {result.errors.map((err, index) => (
                                        <li key={index} className="text-xs text-red-600">{err}</li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        <div className="flex justify-center">
                            <button
                                onClick={onClose}
                                className="px-8 py-2 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 font-medium"
                            >
                                完成
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ImportUsersModal;
