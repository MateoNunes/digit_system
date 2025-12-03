import React, { useState } from 'react';
import ToolPageTemplate from './ToolPageTemplate';
import { AGENT_TOOLS } from '../../constants/mockData.jsx';
import { Upload, File, Trash2, CheckCircle, AlertCircle } from 'lucide-react';

/**
 * 资料智能排版 - 工具页面
 * 路由: /tool/doc_format
 * 
 * 这是一个文件处理型工具，用户可以上传多个文档进行排版
 */
const DocFormatPage = () => {
  const tool = AGENT_TOOLS.find(t => t.id === 'doc_format');
  const [files, setFiles] = useState([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [results, setResults] = useState(null);

  const handleFileUpload = (e) => {
    const uploadedFiles = Array.from(e.target.files);
    setFiles([
      ...files,
      ...uploadedFiles.map((file, idx) => ({
        id: Date.now() + idx,
        name: file.name,
        size: (file.size / 1024 / 1024).toFixed(2),
        status: 'pending'
      }))
    ]);
  };

  const handleRemoveFile = (id) => {
    setFiles(files.filter(f => f.id !== id));
  };

  const handleProcess = () => {
    if (files.length === 0) return;
    
    setIsProcessing(true);
    // 模拟处理延迟
    setTimeout(() => {
      setResults({
        success: true,
        message: '文档排版完成',
        details: {
          processed: files.length,
          errors: 0,
          warnings: 1,
          outputFile: '排版结果_2024-01-19.docx'
        }
      });
      setIsProcessing(false);
    }, 2000);
  };

  return (
    <ToolPageTemplate tool={tool}>
      <div className="h-full flex flex-col bg-slate-50/50">
        {/* 上传区域 */}
        <div className="p-8 bg-white border-b">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-lg font-bold text-slate-800 mb-4">资料智能排版</h2>
            <p className="text-sm text-slate-600 mb-6">{tool.welcome}</p>
            
            {/* 拖拽上传区 */}
            <div className="border-2 border-dashed border-slate-300 rounded-lg p-8 text-center hover:border-blue-400 hover:bg-blue-50/30 transition-all cursor-pointer"
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                const droppedFiles = Array.from(e.dataTransfer.files);
                setFiles([
                  ...files,
                  ...droppedFiles.map((file, idx) => ({
                    id: Date.now() + idx,
                    name: file.name,
                    size: (file.size / 1024 / 1024).toFixed(2),
                    status: 'pending'
                  }))
                ]);
              }}
            >
              <Upload className="w-12 h-12 text-slate-400 mx-auto mb-3" />
              <p className="text-slate-700 font-medium mb-1">拖拽文件到此处</p>
              <p className="text-sm text-slate-500 mb-4">或点击下方按钮选择文件</p>
              <label className="inline-block px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer">
                选择文件
                <input
                  type="file"
                  multiple
                  accept=".doc,.docx,.pdf,.txt"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>
            </div>
          </div>
        </div>

        {/* 文件列表和结果区域 */}
        <div className="flex-1 overflow-y-auto p-8">
          <div className="max-w-3xl mx-auto">
            {/* 文件列表 */}
            {files.length > 0 && (
              <div className="mb-8">
                <h3 className="text-sm font-bold text-slate-700 mb-4">
                  已选择 {files.length} 个文件
                </h3>
                <div className="space-y-2">
                  {files.map((file) => (
                    <div
                      key={file.id}
                      className="bg-white p-4 rounded-lg border border-slate-200 flex items-center justify-between hover:shadow-sm transition-all"
                    >
                      <div className="flex items-center gap-3 flex-1">
                        <File className="text-blue-500 shrink-0" size={20} />
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-slate-800 truncate">{file.name}</p>
                          <p className="text-xs text-slate-500">{file.size} MB</p>
                        </div>
                      </div>
                      <button
                        onClick={() => handleRemoveFile(file.id)}
                        className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  ))}
                </div>

                {/* 处理按钮 */}
                <button
                  onClick={handleProcess}
                  disabled={isProcessing || files.length === 0}
                  className="w-full mt-6 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-slate-400 transition-colors font-medium"
                >
                  {isProcessing ? '处理中...' : '开始排版'}
                </button>
              </div>
            )}

            {/* 处理结果 */}
            {results && (
              <div className="bg-white p-6 rounded-lg border border-slate-200">
                <div className="flex items-start gap-4 mb-4">
                  {results.success ? (
                    <CheckCircle className="text-green-500 shrink-0 mt-1" size={24} />
                  ) : (
                    <AlertCircle className="text-red-500 shrink-0 mt-1" size={24} />
                  )}
                  <div className="flex-1">
                    <h4 className="font-bold text-slate-800 mb-2">{results.message}</h4>
                    <div className="space-y-1 text-sm text-slate-600">
                      <p>✓ 已处理文件: {results.details.processed}</p>
                      <p>✗ 错误: {results.details.errors}</p>
                      <p>⚠ 警告: {results.details.warnings}</p>
                    </div>
                  </div>
                </div>
                <div className="pt-4 border-t">
                  <p className="text-sm text-slate-600 mb-3">输出文件:</p>
                  <div className="bg-slate-50 p-3 rounded-lg flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <File className="text-blue-500" size={18} />
                      <span className="text-sm font-medium text-slate-700">{results.details.outputFile}</span>
                    </div>
                    <button className="px-3 py-1.5 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition-colors">
                      下载
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* 空状态 */}
            {files.length === 0 && !results && (
              <div className="text-center py-12">
                <File className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                <p className="text-slate-500">还没有选择文件</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </ToolPageTemplate>
  );
};

export default DocFormatPage;
