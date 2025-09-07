import { useState, useEffect, useRef } from 'react';
import { 
  FolderOpen, Search, Upload, MoreVertical, Image, Star, 
  Trash2, Download, Grid, List, Loader2, Filter, Menu, X
} from 'lucide-react';

export default function ImageAnalyzer() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);
  const [dragOver, setDragOver] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [files, setFiles] = useState([
    { 
      id: 1, 
      name: 'Sunset.png', 
      type: 'image', 
      analyzed: '6m ago', 
      starred: false, 
      category: 'Landscape',
      preview: 'https://plus.unsplash.com/premium_photo-1673002094195-f18084be89ce?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8c3Vuc2V0fGVufDB8fDB8fHww',
      analysis: {
        dimensions: '1920x1080',
        aspectRatio: '1.78',
        category: 'Landscape',
        colorAnalysis: ['Dominant: Orange, Yellow', 'Vivid sunset colors detected'],
        fileSize: '2.3 MB'
      }
    },
    { 
      id: 2, 
      name: 'Portrait.jpg', 
      type: 'image', 
      analyzed: '8m ago', 
      starred: false, 
      category: 'Portrait',
      preview: 'https://plus.unsplash.com/premium_photo-1669748157807-30514e416843?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Z2lybCUyMGluJTIwbGFuZHNjYXBlfGVufDB8fDB8fHww',
      analysis: {
        dimensions: '1080x1920',
        aspectRatio: '0.56',
        category: 'Portrait',
        colorAnalysis: ['Dominant: Skin tones, Blue', 'Natural lighting detected'],
        fileSize: '1.8 MB'
      }
    },
    { 
      id: 3, 
      name: 'Product.jpg', 
      type: 'image', 
      analyzed: '8m ago', 
      starred: false, 
      category: 'Product',
      preview: 'https://plus.unsplash.com/premium_photo-1678099940967-73fe30680949?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8aGVhZHBob25lc3xlbnwwfHwwfHx8MA%3D%3D',
      analysis: {
        dimensions: '2000x2000',
        aspectRatio: '1.00',
        category: 'Product',
        colorAnalysis: ['Dominant: White, Red', 'High contrast composition'],
        fileSize: '3.1 MB'
      }
    },
    { 
      id: 4, 
      name: 'Nature.jpg', 
      type: 'image', 
      analyzed: '2d ago', 
      starred: true,
      category: 'High Resolution',
      preview: 'https://plus.unsplash.com/premium_photo-1675433344518-21eb72dfc7a5?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8bmF0dXJlfGVufDB8fDB8fHww',
      analysis: {
        dimensions: '3840x2160',
        aspectRatio: '1.78',
        category: 'High Resolution',
        colorAnalysis: ['Dominant: Green, Blue', 'Rich nature palette detected'],
        fileSize: '4.5 MB'
      }
    },
    { 
      id: 5, 
      name: 'GraphicDesign.png', 
      type: 'image', 
      analyzed: '3d ago', 
      starred: false,
      category: 'Graphic',
      preview: 'https://images.unsplash.com/photo-1681101378971-5f5dc4e5000e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Z3JhcGhpYyUyMGRlc2lnbnxlbnwwfHwwfHx8MA%3D%3D',
      analysis: {
        dimensions: '1500x1500',
        aspectRatio: '1.00',
        category: 'Graphic',
        colorAnalysis: ['Dominant: Purple, Teal', 'Modern graphic design palette'],
        fileSize: '2.7 MB'
      }
    },
  ]);
  
  const [view, setView] = useState('grid');
  const [activeCategory, setActiveCategory] = useState('all');
  const [filterOpen, setFilterOpen] = useState(false);
  const fileInputRef = useRef(null);
  
  // Processing states
  const [processingImage, setProcessingImage] = useState(false);
  const [processingStage, setProcessingStage] = useState('');
  const [imageAnalysisResult, setImageAnalysisResult] = useState(null);
  
  // Set up paste event listener
  useEffect(() => {
    const handlePaste = (e) => {
      e.preventDefault();
      simulateProcessing();
    };
    
    document.addEventListener('paste', handlePaste);
    return () => document.removeEventListener('paste', handlePaste);
  }, []);

  // Close sidebar on large screens
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setSidebarOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  
  const simulateProcessing = () => {
    setProcessingImage(true);
    setProcessingStage('dimensions');
    
    setTimeout(() => {
      setProcessingStage('colors');
      
      setTimeout(() => {
        setProcessingStage('category');
        
        setTimeout(() => {
          setProcessingStage('finalizing');
          
          setTimeout(() => {
            setProcessingImage(false);
            
            const sampleAnalysis = {
              dimensions: '1920x1080',
              aspectRatio: '1.78',
              category: 'Landscape',
              colorAnalysis: ['Dominant: Blue, Green', 'Natural landscape palette detected'],
              fileSize: '3.2 MB'
            };
            
            setImageAnalysisResult(sampleAnalysis);
          }, 800);
        }, 1000);
      }, 1000);
    }, 1000);
  };
  
  const toggleStar = (id) => {
    setFiles(files.map(file => 
      file.id === id ? {...file, starred: !file.starred} : file
    ));
  };
  
  const handleDelete = (id) => {
    setFiles(files.filter(file => file.id !== id));
    if (selectedFile?.id === id) {
      setSelectedFile(null);
    }
  };
  
  const filteredFiles = files.filter(file => {
    const matchesSearch = file.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === 'all' || 
                          (activeCategory === 'starred' && file.starred) ||
                          (file.category && activeCategory === file.category.toLowerCase());
    return matchesSearch && matchesCategory;
  });
  
  const handleDragOver = (e) => {
    e.preventDefault();
    setDragOver(true);
  };
  
  const handleDragLeave = () => {
    setDragOver(false);
  };
  
  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    simulateProcessing();
  };
  
  const handleFileInputChange = (e) => {
    simulateProcessing();
    e.target.value = '';
  };
  
  const fileCategories = [
    { id: 'all', name: 'All Images', icon: <FolderOpen className="h-4 w-4 sm:h-5 sm:w-5" /> },
    { id: 'starred', name: 'Starred', icon: <Star className="h-4 w-4 sm:h-5 sm:w-5" /> },
    { id: 'landscape', name: 'Landscape', icon: <Image className="h-4 w-4 sm:h-5 sm:w-5" /> },
    { id: 'portrait', name: 'Portrait', icon: <Image className="h-4 w-4 sm:h-5 sm:w-5" /> },
    { id: 'high resolution', name: 'High Resolution', icon: <Image className="h-4 w-4 sm:h-5 sm:w-5" /> },
    { id: 'square', name: 'Square', icon: <Image className="h-4 w-4 sm:h-5 sm:w-5" /> },
  ];
  
  return (
    <div className="bg-gradient-to-br from-slate-50 via-gray-50 to-indigo-50 min-h-screen font-sans" onDragOver={handleDragOver} onDragLeave={handleDragLeave} onDrop={handleDrop}>
      <div className="flex min-h-screen">
        {/* Mobile Sidebar Overlay */}
        {sidebarOpen && (
          <div 
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}
        
        {/* Sidebar */}
        <div className={`fixed lg:static inset-y-0 left-0 z-50 w-80 bg-white/90 backdrop-blur-xl border-r border-gray-200/50 shadow-2xl transform transition-transform duration-300 ease-out ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
          <div className="flex flex-col h-full">
            {/* Sidebar Header */}
            <div className="p-6 border-b border-gray-200/50 bg-gradient-to-r from-purple-600 via-violet-600 to-indigo-600">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                    <Image className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h2 className="text-white font-bold text-lg">Image Analyzer</h2>
                    <p className="text-white/70 text-sm">Premium Suite</p>
                  </div>
                </div>
                <button 
                  className="lg:hidden p-2 rounded-xl bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-colors"
                  onClick={() => setSidebarOpen(false)}
                >
                  <X className="h-5 w-5 text-white" />
                </button>
              </div>
            </div>
            
            {/* Categories */}
            <div className="flex-1 p-6 overflow-y-auto">
              <h3 className="font-semibold text-gray-700 mb-4 text-sm uppercase tracking-wider">Categories</h3>
              <div className="space-y-2">
                {fileCategories.map(category => (
                  <button
                    key={category.id}
                    className={`flex items-center space-x-3 w-full px-4 py-3 rounded-xl transition-all duration-200 text-left ${
                      activeCategory === category.id 
                        ? 'bg-gradient-to-r from-purple-500 to-violet-600 text-white shadow-lg shadow-purple-500/25 scale-105'
                        : 'hover:bg-gray-100/80 hover:shadow-md text-gray-700 hover:scale-102'
                    }`}
                    onClick={() => {
                      setActiveCategory(category.id);
                      setSidebarOpen(false);
                    }}
                  >
                    <div className={`p-2 rounded-lg ${
                      activeCategory === category.id 
                        ? 'bg-white/20' 
                        : 'bg-gray-100'
                    }`}>
                      {category.icon}
                    </div>
                    <span className="font-medium text-sm">{category.name}</span>
                  </button>
                ))}
              </div>
              
              {/* Stats */}
              <div className="mt-8 p-4 bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl border border-gray-200/50">
                <h4 className="font-semibold text-gray-800 mb-3 text-sm">Statistics</h4>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Total Images</span>
                    <span className="font-semibold text-gray-900">{files.length}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Starred</span>
                    <span className="font-semibold text-yellow-600">{files.filter(f => f.starred).length}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Recently Analyzed</span>
                    <span className="font-semibold text-green-600">{files.filter(f => f.analyzed.includes('m ago')).length}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Main Content */}
        <div className="flex-1 flex flex-col min-h-screen lg:ml-0">
    
          
          <div className="flex-1 p-4 sm:p-6 lg:p-8 overflow-auto">
            {/* Welcome Section */}
            <div className="mb-6 sm:mb-8">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                <div>
                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-gray-900 via-purple-800 to-indigo-800 bg-clip-text text-transparent">
                    My Collection
                  </h2>
                  <p className="text-gray-600 text-sm sm:text-base mt-1">
                    Manage and analyze your images with precision
                  </p>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="px-4 py-2 bg-gradient-to-r from-purple-100 to-indigo-100 text-purple-800 rounded-xl text-sm font-medium shadow-sm">
                    ✨ Paste images anywhere
                  </div>
                </div>
              </div>
            </div>
            
            {/* Search */}
            <div className="relative mb-6 sm:mb-8">
              <input
                type="text"
                placeholder="Search your images or paste from clipboard..."
                className="w-full pl-12 pr-4 py-4 rounded-2xl border-0 bg-white/80 backdrop-blur-sm shadow-xl focus:outline-none focus:ring-4 focus:ring-purple-500/20 focus:shadow-2xl transition-all duration-300 placeholder-gray-500 text-gray-800"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            </div>
            
            {/* Categories Filter Bar */}
            {filterOpen && (
              <div className="mb-6 sm:mb-8 p-4 sm:p-6 bg-white/80 backdrop-blur-xl rounded-2xl shadow-xl border border-gray-200/50">
                <h3 className="font-semibold text-gray-700 mb-4 text-sm uppercase tracking-wider">Filter by Category</h3>
                <div className="flex flex-wrap gap-2 sm:gap-3">
                  {fileCategories.map(category => (
                    <button
                      key={category.id}
                      className={`flex items-center space-x-2 px-3 sm:px-4 py-2 sm:py-3 rounded-xl transition-all duration-200 text-sm font-medium ${
                        activeCategory === category.id 
                          ? 'bg-gradient-to-r from-purple-500 to-violet-600 text-white shadow-lg shadow-purple-500/25 scale-105'
                          : 'bg-white hover:bg-gray-50 text-gray-700 border border-gray-200 hover:shadow-md hover:scale-102'
                      }`}
                      onClick={() => setActiveCategory(category.id)}
                    >
                      {category.icon}
                      <span className="hidden sm:inline">{category.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
            
            {/* Recently Analyzed */}
            <div className="mb-8 sm:mb-12">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl sm:text-2xl font-bold text-gray-800 flex items-center">
                  <div className="p-2 sm:p-3 rounded-xl bg-gradient-to-r from-purple-500 to-violet-600 mr-3 shadow-lg">
                    <Image className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                  </div>
                  <span>Recently Analyzed</span>
                </h3>
                <div className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs sm:text-sm font-medium">
                  {filteredFiles.slice(0, 3).length} recent
                </div>
              </div>
              
              <div className={`grid gap-4 sm:gap-6 ${view === 'grid' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'}`}>
                {filteredFiles.slice(0, 3).map(file => (
                  <div 
                    key={file.id}
                    className={`group relative bg-white/80 backdrop-blur-xl rounded-2xl p-4 sm:p-6 hover:shadow-2xl transition-all duration-300 cursor-pointer border border-gray-200/50 hover:scale-105 hover:bg-white ${selectedFile?.id === file.id ? 'ring-4 ring-purple-500/30 shadow-2xl' : ''}`}
                    onClick={() => setSelectedFile(file)}
                  >
                    <div className="absolute top-4 right-4 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      <button 
                        className={`p-2 rounded-xl backdrop-blur-sm transition-all duration-200 hover:scale-110 ${file.starred ? 'text-yellow-500 bg-yellow-50' : 'text-gray-400 bg-white/80 hover:bg-yellow-50 hover:text-yellow-500'}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleStar(file.id);
                        }}
                      >
                        <Star className="h-4 w-4" />
                      </button>
                      <button 
                        className="p-2 rounded-xl bg-white/80 backdrop-blur-sm hover:bg-gray-100 transition-all duration-200 hover:scale-110"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedFile(file);
                        }}
                      >
                        <MoreVertical className="h-4 w-4" />
                      </button>
                    </div>
                    
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-semibold text-gray-800 text-sm sm:text-base truncate pr-16">{file.name}</h4>
                        <div className="flex items-center space-x-2 mt-1">
                          <p className="text-xs sm:text-sm text-gray-500">Analyzed {file.analyzed}</p>
                          {file.category && (
                            <span className="text-xs px-2 py-1 bg-gradient-to-r from-purple-100 to-violet-100 text-purple-700 rounded-full font-medium">
                              {file.category}
                            </span>
                          )}
                        </div>
                      </div>
                      
                      {/* Preview */}
                      <div className="h-32 sm:h-40 rounded-xl overflow-hidden shadow-lg group-hover:shadow-xl transition-shadow duration-300">
                        {file.preview ? (
                          <img 
                            src={file.preview} 
                            alt={file.name} 
                            className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-700" 
                          />
                        ) : (
                          <div className="w-full h-full bg-gradient-to-br from-purple-500 via-violet-500 to-indigo-600 flex items-center justify-center text-white font-medium">
                            Preview
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* All Images */}
            <div className="mb-8 sm:mb-12">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl sm:text-2xl font-bold text-gray-800 flex items-center">
                  <div className="p-2 sm:p-3 rounded-xl bg-gradient-to-r from-indigo-500 to-blue-600 mr-3 shadow-lg">
                    <FolderOpen className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                  </div>
                  <span>All Images</span>
                </h3>
                <div className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs sm:text-sm font-medium">
                  {filteredFiles.length} {filteredFiles.length === 1 ? 'image' : 'images'}
                </div>
              </div>
              
              {view === 'list' ? (
                <div className="bg-white/80 backdrop-blur-xl border border-gray-200/50 rounded-2xl overflow-hidden shadow-xl">
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200/50">
                      <thead className="bg-gradient-to-r from-gray-50 to-gray-100">
                        <tr>
                          <th className="px-4 sm:px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Name</th>
                          <th className="px-4 sm:px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Analyzed</th>
                          <th className="px-4 sm:px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider hidden sm:table-cell">Category</th>
                          <th className="px-4 sm:px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider hidden lg:table-cell">Dimensions</th>
                          <th className="px-4 sm:px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200/30">
                        {filteredFiles.map(file => (
                          <tr 
                            key={file.id} 
                            className="hover:bg-white/60 cursor-pointer transition-colors duration-200"
                            onClick={() => setSelectedFile(file)}
                          >
                            <td className="px-4 sm:px-6 py-4 whitespace-nowrap">
                              <div className="flex items-center">
                                <div className="flex-shrink-0 h-10 w-10 sm:h-12 sm:w-12">
                                  <div className="h-10 w-10 sm:h-12 sm:w-12 bg-gradient-to-r from-purple-500 to-violet-600 rounded-xl flex items-center justify-center shadow-lg">
                                    <Image className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                                  </div>
                                </div>
                                <div className="ml-4">
                                  <div className="text-sm font-semibold text-gray-900">{file.name}</div>
                                </div>
                              </div>
                            </td>
                            <td className="px-4 sm:px-6 py-4 whitespace-nowrap">
                              <span className="text-sm text-gray-500">{file.analyzed}</span>
                            </td>
                            <td className="px-4 sm:px-6 py-4 whitespace-nowrap hidden sm:table-cell">
                              {file.category && (
                                <span className="px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-purple-100 text-purple-800">
                                  {file.category}
                                </span>
                              )}
                            </td>
                            <td className="px-4 sm:px-6 py-4 whitespace-nowrap hidden lg:table-cell">
                              <span className="text-sm text-gray-500">{file.analysis?.dimensions || 'N/A'}</span>
                            </td>
                            <td className="px-4 sm:px-6 py-4 text-right text-sm font-medium">
                              <div className="flex items-center justify-end space-x-2">
                                <button 
                                  className={`p-1 rounded-lg transition-colors ${file.starred ? 'text-yellow-500' : 'text-gray-400 hover:text-yellow-500'}`}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    toggleStar(file.id);
                                  }}
                                >
                                  <Star className="h-4 w-4" />
                                </button>
                                <button 
                                  className="p-1 text-gray-400 hover:text-red-500 rounded-lg transition-colors"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleDelete(file.id);
                                  }}
                                >
                                  <Trash2 className="h-4 w-4" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : (
                <div className="grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                  {filteredFiles.map(file => (
                    <div 
                      key={file.id}
                      className={`group relative bg-white/80 backdrop-blur-xl rounded-2xl p-4 sm:p-6 hover:shadow-2xl transition-all duration-300 cursor-pointer border border-gray-200/50 hover:scale-105 hover:bg-white ${selectedFile?.id === file.id ? 'ring-4 ring-purple-500/30 shadow-2xl' : ''}`}
                      onClick={() => setSelectedFile(file)}
                    >
                      <div className="absolute top-4 right-4 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                        <button 
                          className={`p-2 rounded-xl backdrop-blur-sm transition-all duration-200 hover:scale-110 ${file.starred ? 'text-yellow-500 bg-yellow-50' : 'text-gray-400 bg-white/80 hover:bg-yellow-50 hover:text-yellow-500'}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleStar(file.id);
                          }}
                        >
                          <Star className="h-4 w-4" />
                        </button>
                        <button 
                          className="p-2 rounded-xl bg-white/80 backdrop-blur-sm hover:bg-red-50 hover:text-red-500 transition-all duration-200 hover:scale-110"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDelete(file.id);
                          }}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      
                      <div className="space-y-4">
                        <div>
                          <h4 className="font-semibold text-gray-800 text-sm sm:text-base truncate pr-16">{file.name}</h4>
                          <div className="flex items-center space-x-2 mt-1">
                            <p className="text-xs sm:text-sm text-gray-500">Analyzed {file.analyzed}</p>
                            {file.category && (
                              <span className="text-xs px-2 py-1 bg-gradient-to-r from-purple-100 to-violet-100 text-purple-700 rounded-full font-medium">
                                {file.category}
                              </span>
                            )}
                          </div>
                        </div>
                        
                        {/* Preview */}
                        <div className="h-32 sm:h-40 rounded-xl overflow-hidden shadow-lg group-hover:shadow-xl transition-shadow duration-300">
                          {file.preview ? (
                            <img 
                              src={file.preview} 
                              alt={file.name} 
                              className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-700" 
                            />
                          ) : (
                            <div className="w-full h-full bg-gradient-to-br from-purple-500 via-violet-500 to-indigo-600 flex items-center justify-center text-white font-medium">
                              Preview
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            
            {/* Upload Area */}
            <div className={`border-2 border-dashed rounded-3xl p-8 sm:p-12 text-center transition-all duration-300 ${
              dragOver 
                ? 'border-purple-400 bg-purple-50/50 shadow-2xl scale-105' 
                : 'border-gray-300 hover:border-purple-400 hover:bg-purple-50/30'
            }`}>
              <div className="space-y-4">
                <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto bg-gradient-to-r from-purple-500 to-violet-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <Upload className="h-8 w-8 sm:h-10 sm:w-10 text-white" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-2">Drop images here or paste from clipboard</h3>
                  <p className="text-sm sm:text-base text-gray-600 mb-4">
                    Support for JPG, PNG, and other common formats • Press <kbd className="px-2 py-1 bg-gray-200 rounded text-xs">Ctrl+V</kbd> to paste
                  </p>
                  <button 
                    className="px-6 py-3 bg-gradient-to-r from-purple-600 to-violet-600 text-white rounded-xl hover:shadow-lg hover:scale-105 transition-all duration-200 font-medium"
                    onClick={() => fileInputRef.current?.click()}
                  >
                    Choose Files
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Analysis Panel */}
        {selectedFile && (
          <div className="w-80 xl:w-96 bg-white/90 backdrop-blur-xl border-l border-gray-200/50 shadow-2xl flex flex-col">
            <div className="p-6 border-b border-gray-200/50 bg-gradient-to-r from-indigo-600 via-purple-600 to-violet-600">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-white text-lg">Analysis Details</h3>
                <button 
                  className="p-2 rounded-xl bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-colors"
                  onClick={() => setSelectedFile(null)}
                >
                  <X className="h-5 w-5 text-white" />
                </button>
              </div>
            </div>
            
            <div className="flex-1 p-6 overflow-y-auto">
              <div className="space-y-6">
                {/* Preview */}
                <div>
                  <h4 className="font-semibold text-gray-800 mb-3 flex items-center">
                    <Image className="h-4 w-4 mr-2" />
                    Preview
                  </h4>
                  <div className="h-48 rounded-xl overflow-hidden shadow-lg">
                    {selectedFile.preview ? (
                      <img 
                        src={selectedFile.preview} 
                        alt={selectedFile.name} 
                        className="object-cover w-full h-full" 
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-purple-500 via-violet-500 to-indigo-600 flex items-center justify-center text-white font-medium">
                        No Preview
                      </div>
                    )}
                  </div>
                </div>
                
                {/* File Info */}
                <div>
                  <h4 className="font-semibold text-gray-800 mb-3">File Information</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between py-2 border-b border-gray-100">
                      <span className="text-gray-600 text-sm">Name</span>
                      <span className="font-medium text-sm text-gray-800 truncate ml-2">{selectedFile.name}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-gray-100">
                      <span className="text-gray-600 text-sm">Size</span>
                      <span className="font-medium text-sm text-gray-800">{selectedFile.analysis?.fileSize || 'Unknown'}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-gray-100">
                      <span className="text-gray-600 text-sm">Dimensions</span>
                      <span className="font-medium text-sm text-gray-800">{selectedFile.analysis?.dimensions || 'Unknown'}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-gray-100">
                      <span className="text-gray-600 text-sm">Aspect Ratio</span>
                      <span className="font-medium text-sm text-gray-800">{selectedFile.analysis?.aspectRatio || 'Unknown'}</span>
                    </div>
                  </div>
                </div>
                
                {/* Analysis Results */}
                <div>
                  <h4 className="font-semibold text-gray-800 mb-3">Analysis Results</h4>
                  <div className="space-y-3">
                    <div>
                      <span className="text-sm text-gray-600">Category</span>
                      <div className="mt-1">
                        <span className="px-3 py-1 bg-gradient-to-r from-purple-100 to-violet-100 text-purple-700 rounded-full text-sm font-medium">
                          {selectedFile.analysis?.category || 'Uncategorized'}
                        </span>
                      </div>
                    </div>
                    
                    {selectedFile.analysis?.colorAnalysis && (
                      <div>
                        <span className="text-sm text-gray-600">Color Analysis</span>
                        <div className="mt-2 space-y-2">
                          {selectedFile.analysis.colorAnalysis.map((analysis, index) => (
                            <div key={index} className="p-3 bg-gray-50 rounded-lg text-sm text-gray-700">
                              {analysis}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
                
                {/* Actions */}
                <div>
                  <h4 className="font-semibold text-gray-800 mb-3">Actions</h4>
                  <div className="space-y-2">
                    <button className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-gradient-to-r from-purple-600 to-violet-600 text-white rounded-xl hover:shadow-lg transition-all duration-200 hover:scale-105">
                      <Download className="h-4 w-4" />
                      <span>Download</span>
                    </button>
                    <button 
                      className={`w-full flex items-center justify-center space-x-2 px-4 py-3 rounded-xl transition-all duration-200 hover:scale-105 ${
                        selectedFile.starred 
                          ? 'bg-yellow-500 text-white hover:shadow-lg' 
                          : 'bg-gray-100 text-gray-700 hover:bg-yellow-50 hover:text-yellow-700'
                      }`}
                      onClick={() => toggleStar(selectedFile.id)}
                    >
                      <Star className="h-4 w-4" />
                      <span>{selectedFile.starred ? 'Unstar' : 'Star'}</span>
                    </button>
                    <button 
                      className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-red-500 text-white rounded-xl hover:shadow-lg transition-all duration-200 hover:scale-105"
                      onClick={() => handleDelete(selectedFile.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
      
      {/* Processing Overlay */}
      {processingImage && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white/90 backdrop-blur-xl rounded-3xl p-8 shadow-2xl max-w-md mx-4 text-center">
            <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-r from-purple-500 to-violet-600 rounded-2xl flex items-center justify-center">
              <Loader2 className="h-8 w-8 text-white animate-spin" />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Analyzing Image</h3>
            <p className="text-gray-600 mb-4">
              {processingStage === 'dimensions' && 'Analyzing dimensions and format...'}
              {processingStage === 'colors' && 'Detecting color palette...'}
              {processingStage === 'category' && 'Categorizing image content...'}
              {processingStage === 'finalizing' && 'Finalizing analysis...'}
            </p>
            <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
              <div 
                className="bg-gradient-to-r from-purple-600 to-violet-600 h-2 rounded-full transition-all duration-1000"
                style={{
                  width: processingStage === 'dimensions' ? '25%' : 
                         processingStage === 'colors' ? '50%' : 
                         processingStage === 'category' ? '75%' : '100%'
                }}
              />
            </div>
          </div>
        </div>
      )}
      
      {/* Image Analysis Result Modal */}
      {imageAnalysisResult && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white/90 backdrop-blur-xl rounded-3xl p-8 shadow-2xl max-w-md mx-4">
            <div className="text-center mb-6">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center">
                <Image className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Analysis Complete!</h3>
              <p className="text-gray-600">Your image has been analyzed successfully.</p>
            </div>
            
            <div className="space-y-3 mb-6">
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-gray-600 text-sm">Dimensions</span>
                <span className="font-medium text-sm">{imageAnalysisResult.dimensions}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-gray-600 text-sm">Category</span>
                <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-medium">
                  {imageAnalysisResult.category}
                </span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-gray-600 text-sm">File Size</span>
                <span className="font-medium text-sm">{imageAnalysisResult.fileSize}</span>
              </div>
            </div>
            
            <button 
              className="w-full px-4 py-3 bg-gradient-to-r from-purple-600 to-violet-600 text-white rounded-xl hover:shadow-lg transition-all duration-200"
              onClick={() => setImageAnalysisResult(null)}
            >
              Got it!
            </button>
          </div>
        </div>
      )}
      
      {/* Hidden file input */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileInputChange}
        accept="image/*"
        multiple
        className="hidden"
      />
    </div>
  );
}