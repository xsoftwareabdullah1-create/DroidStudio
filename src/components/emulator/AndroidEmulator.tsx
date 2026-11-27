import React, { useState, useEffect } from 'react';
import { AndroidProject, DeviceSpec, LogcatEntry } from '../../types';
import { 
  RotateCw, 
  Camera, 
  Volume2, 
  VolumeX, 
  Power, 
  Home, 
  ArrowLeft, 
  Square, 
  Wifi, 
  Signal, 
  Battery, 
  ShoppingBag, 
  Plus, 
  Minus, 
  Star, 
  Check, 
  Sparkles, 
  Trash2, 
  Sun, 
  Moon, 
  RefreshCw,
  Search,
  Settings,
  Share2
} from 'lucide-react';

interface AndroidEmulatorProps {
  project: AndroidProject;
  deviceSpec: DeviceSpec;
  isRunning: boolean;
  onEmitLog: (tag: string, message: string, level?: 'V' | 'D' | 'I' | 'W' | 'E') => void;
  onRestartApp: () => void;
}

export const AndroidEmulator: React.FC<AndroidEmulatorProps> = ({
  project,
  deviceSpec,
  isRunning,
  onEmitLog,
  onRestartApp
}) => {
  const [isPoweredOn, setIsPoweredOn] = useState(true);
  const [orientation, setOrientation] = useState<'portrait' | 'landscape'>('portrait');
  const [volume, setVolume] = useState<number>(75);
  const [showVolumeHud, setShowVolumeHud] = useState(false);
  const [currentScreen, setCurrentScreen] = useState<'app' | 'home'>('app');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // App 1: Cupcake & Brew State
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [cartItems, setCartItems] = useState<{ id: number; name: string; price: number; qty: number; emoji: string }[]>([]);
  const [showCartModal, setShowCartModal] = useState(false);

  // App 2: Calculator State
  const [calcDisplay, setCalcDisplay] = useState('0');
  const [calcPrev, setCalcPrev] = useState('');
  const [calcOp, setCalcOp] = useState<string | null>(null);

  // App 3: TaskMaster State
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Build Jetpack Compose UI', category: 'Dev', done: true },
    { id: 2, title: 'Implement ViewModel StateFlow', category: 'Dev', done: false },
    { id: 3, title: 'Review pull request #42', category: 'Work', done: false },
    { id: 4, title: 'Buy dark roast coffee beans', category: 'Personal', done: true }
  ]);
  const [taskInput, setTaskInput] = useState('');
  const [taskFilter, setTaskFilter] = useState<'all' | 'pending' | 'done'>('all');

  // App 4: Camera State
  const [cameraFilter, setCameraFilter] = useState<'normal' | 'vivid' | 'bw' | 'warm'>('normal');
  const [capturedPhotos, setCapturedPhotos] = useState<string[]>([
    'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=400&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&auto=format&fit=crop&q=80'
  ]);
  const [flashAnimation, setFlashAnimation] = useState(false);
  const [torchOn, setTorchOn] = useState(false);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2500);
  };

  const changeVolume = (delta: number) => {
    setVolume(prev => Math.min(100, Math.max(0, prev + delta)));
    setShowVolumeHud(true);
    setTimeout(() => setShowVolumeHud(false), 2000);
    onEmitLog('AudioManager', `Volume changed to ${Math.min(100, Math.max(0, volume + delta))}%`, 'D');
  };

  // Switch back to app automatically if restarted or project changed
  useEffect(() => {
    setCurrentScreen('app');
  }, [project.id]);

  // Cupcake store menu items
  const menuList = [
    { id: 1, name: 'Caramel Macchiato', category: 'Espresso', price: 4.95, rating: 4.9, desc: 'Steamed milk with vanilla and espresso drizzle', emoji: '☕' },
    { id: 2, name: 'Red Velvet Cupcake', category: 'Cupcakes', price: 3.75, rating: 4.8, desc: 'Silky cream cheese frosting on chocolate cake', emoji: '🧁' },
    { id: 3, name: 'Nitro Cold Brew', category: 'Cold Brew', price: 5.25, rating: 4.9, desc: 'Cascading micro-bubbles with velvety crema', emoji: '🧊' },
    { id: 4, name: 'Matcha Lavender Latte', category: 'Espresso', price: 5.50, rating: 4.7, desc: 'Ceremonial grade matcha infused with lavender', emoji: '🍵' },
    { id: 5, name: 'Almond Butter Croissant', category: 'Bakery', price: 4.20, priceRaw: 4.2, rating: 4.6, desc: 'Flaky laminated pastry baked fresh daily', emoji: '🥐' },
    { id: 6, name: 'Salted Dark Chocolate Cupcake', category: 'Cupcakes', price: 3.85, rating: 4.9, desc: 'Gourmet Ganache with Maldon sea salt', emoji: '🍫' }
  ];

  const filteredMenuItems = selectedCategory === 'All' ? menuList : menuList.filter(m => m.category === selectedCategory);

  const handleAddToCart = (item: typeof menuList[0]) => {
    setCartItems(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, qty: i.qty + 1 } : i);
      }
      return [...prev, { id: item.id, name: item.name, price: item.price, qty: 1, emoji: item.emoji }];
    });
    showToast(`Added ${item.name} to order!`);
    onEmitLog('CupcakeStore', `Item added: ${item.name} ($${item.price.toFixed(2)})`, 'I');
  };

  const totalCartPrice = cartItems.reduce((acc, curr) => acc + curr.price * curr.qty, 0);

  // Calculator logic
  const handleCalcNum = (num: string) => {
    setCalcDisplay(prev => prev === '0' ? num : prev + num);
  };

  const handleCalcOp = (operator: string) => {
    setCalcPrev(calcDisplay);
    setCalcOp(operator);
    setCalcDisplay('0');
  };

  const handleCalcEquals = () => {
    if (!calcOp || !calcPrev) return;
    const a = parseFloat(calcPrev);
    const b = parseFloat(calcDisplay);
    let res = 0;
    if (calcOp === '+') res = a + b;
    if (calcOp === '−') res = a - b;
    if (calcOp === '×') res = a * b;
    if (calcOp === '÷') res = b !== 0 ? a / b : 0;
    setCalcDisplay(String(Number(res.toFixed(6))));
    setCalcPrev(`${a} ${calcOp} ${b} =`);
    setCalcOp(null);
    onEmitLog('Calculator', `Computed: ${a} ${calcOp} ${b} = ${res}`, 'I');
  };

  const handleCalcClear = () => {
    setCalcDisplay('0');
    setCalcPrev('');
    setCalcOp(null);
  };

  // Camera capture
  const handleShutter = () => {
    setFlashAnimation(true);
    setTimeout(() => setFlashAnimation(false), 200);
    const newPic = `https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=400&auto=format&fit=crop&q=80`;
    setCapturedPhotos(prev => [newPic, ...prev]);
    showToast('Photo captured to /sdcard/DCIM/Camera/');
    onEmitLog('CameraX', 'ImageCapture.takePicture() successful: IMG_20261028.jpg', 'I');
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-center bg-[#141517] p-2 sm:p-4 overflow-auto select-none relative">
      {/* Emulator Hardware Action Strip */}
      <div className="flex items-center gap-2 mb-3 bg-[#1E1F22] px-3 py-1.5 rounded-full border border-[#2B2D30] text-xs shadow-md">
        <span className="text-[11px] text-[#3DDC84] font-medium flex items-center gap-1.5 mr-2">
          <span className="w-2 h-2 rounded-full bg-[#3DDC84]" />
          {deviceSpec.name} (API {deviceSpec.apiLevel})
        </span>

        <button
          onClick={() => setOrientation(prev => prev === 'portrait' ? 'landscape' : 'portrait')}
          className="p-1.5 text-[#A8ABB2] hover:text-white hover:bg-[#2B2D30] rounded-full transition-colors"
          title="Rotate Device"
          aria-label="Rotate Device"
        >
          <RotateCw className="w-3.5 h-3.5" />
        </button>

        <button
          onClick={() => changeVolume(-10)}
          className="p-1.5 text-[#A8ABB2] hover:text-white hover:bg-[#2B2D30] rounded-full transition-colors"
          title="Volume Down"
          aria-label="Volume Down"
        >
          <VolumeX className="w-3.5 h-3.5" />
        </button>

        <button
          onClick={() => changeVolume(10)}
          className="p-1.5 text-[#A8ABB2] hover:text-white hover:bg-[#2B2D30] rounded-full transition-colors"
          title="Volume Up"
          aria-label="Volume Up"
        >
          <Volume2 className="w-3.5 h-3.5" />
        </button>

        <button
          onClick={() => {
            showToast('Screenshot saved to Pictures/Screenshots');
            onEmitLog('SurfaceFlinger', 'Screen shot captured (1080x2424)', 'D');
          }}
          className="p-1.5 text-[#A8ABB2] hover:text-white hover:bg-[#2B2D30] rounded-full transition-colors"
          title="Take Screenshot"
          aria-label="Take Screenshot"
        >
          <Camera className="w-3.5 h-3.5" />
        </button>

        <button
          onClick={() => {
            setIsPoweredOn(prev => !prev);
            onEmitLog('PowerManagerService', isPoweredOn ? 'Going to sleep (screen off)' : 'Waking up from sleep', 'I');
          }}
          className={`p-1.5 rounded-full transition-colors ${!isPoweredOn ? 'text-[#FF5252] bg-[#3E2323]' : 'text-[#A8ABB2] hover:text-white hover:bg-[#2B2D30]'}`}
          title="Power Button"
          aria-label="Power Button"
        >
          <Power className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Realistic Pixel 9 Pro Hardware Phone Case */}
      <div
        className={`relative transition-all duration-300 rounded-[38px] p-3 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9)] border-4 border-[#33353A] bg-[#1E1F22] flex flex-col ${
          orientation === 'portrait'
            ? 'w-[310px] sm:w-[340px] h-[620px] sm:h-[660px]'
            : 'w-[580px] sm:w-[620px] h-[340px]'
        }`}
      >
        {/* Hardware side button cutouts */}
        <div className="absolute -right-2 top-24 w-1 h-12 bg-[#44464C] rounded-r-sm" />
        <div className="absolute -right-2 top-40 w-1 h-16 bg-[#44464C] rounded-r-sm" />

        {/* Volume HUD overlay if triggered */}
        {showVolumeHud && (
          <div className="absolute right-4 top-16 z-50 bg-black/80 backdrop-blur-md px-3 py-2 rounded-2xl flex items-center gap-2 border border-white/20 text-white text-xs shadow-xl animate-in fade-in duration-150">
            <Volume2 className="w-4 h-4 text-[#3DDC84]" />
            <div className="w-16 h-1.5 bg-white/20 rounded-full overflow-hidden">
              <div className="h-full bg-[#3DDC84]" style={{ width: `${volume}%` }} />
            </div>
            <span className="font-mono text-[10px]">{volume}%</span>
          </div>
        )}

        {/* Flash overlay for camera shutter */}
        {flashAnimation && (
          <div className="absolute inset-3 z-50 bg-white pointer-events-none rounded-[28px] animate-out fade-out duration-200" />
        )}

        {/* Inner Glass Screen */}
        <div className="flex-1 bg-black rounded-[28px] overflow-hidden flex flex-col relative">
          {/* Powered Off Screen */}
          {!isPoweredOn ? (
            <div className="flex-1 flex flex-col items-center justify-center bg-black text-[#555861] cursor-pointer" onClick={() => setIsPoweredOn(true)}>
              <span className="text-3xl mb-2">⚡</span>
              <span className="text-xs">Tap screen or press Power to wake</span>
            </div>
          ) : (
            <>
              {/* Android 15 Status Bar */}
              <div className="h-7 bg-transparent px-4 flex items-center justify-between text-[11px] font-semibold text-white/90 z-40 shrink-0">
                <span className="font-mono">12:00</span>

                {/* Camera Punch Hole */}
                <div className="w-3.5 h-3.5 rounded-full bg-black border border-[#2B2D30] flex items-center justify-center">
                  <div className="w-1 h-1 rounded-full bg-[#1A3865]" />
                </div>

                <div className="flex items-center gap-1.5 text-[10px]">
                  <Wifi className="w-3 h-3" />
                  <Signal className="w-3 h-3" />
                  <span className="text-[10px] font-bold">5G</span>
                  <div className="flex items-center text-[10px] gap-0.5">
                    <span>100%</span>
                    <Battery className="w-3.5 h-3.5 text-[#3DDC84]" />
                  </div>
                </div>
              </div>

              {/* Android Toast Notification */}
              {toastMessage && (
                <div className="absolute bottom-14 left-1/2 -translate-x-1/2 z-50 bg-[#2D3139]/95 text-white text-xs px-4 py-2 rounded-full shadow-xl border border-white/10 pointer-events-none max-w-[85%] text-center backdrop-blur-md animate-in slide-in-from-bottom-2">
                  {toastMessage}
                </div>
              )}

              {/* Main Display: Running App or Home Launcher */}
              {currentScreen === 'home' ? (
                // Android 15 Home Launcher Screen
                <div className="flex-1 bg-gradient-to-b from-[#182a47] via-[#0d1624] to-[#080d14] p-4 flex flex-col text-white">
                  {/* Weather & Clock Widget */}
                  <div className="pt-6 pb-4">
                    <div className="text-4xl font-light tracking-tight font-sans">12:00</div>
                    <div className="text-xs text-[#8BB9FE] flex items-center gap-1.5 mt-1">
                      <span>Tue, Oct 28</span>
                      <span>·</span>
                      <span>72°F Sunny ☀️</span>
                    </div>
                  </div>

                  {/* Google Search Widget Bar */}
                  <div className="bg-white/15 backdrop-blur-md rounded-full px-4 py-2.5 flex items-center justify-between mb-8 text-xs border border-white/15">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-[#EA4335] text-sm">G</span>
                      <span className="text-white/60">Search your phone...</span>
                    </div>
                    <span className="text-white/80">🎙️</span>
                  </div>

                  {/* App Grid */}
                  <div className="mt-auto grid grid-cols-4 gap-4 text-center">
                    {/* User's Installed App */}
                    <div
                      onClick={() => {
                        setCurrentScreen('app');
                        onEmitLog('ActivityTaskManager', `START u0 {act=android.intent.action.MAIN cat=[android.intent.category.LAUNCHER] cmp=${project.packageName}/.MainActivity}`, 'I');
                      }}
                      className="flex flex-col items-center gap-1 cursor-pointer group"
                    >
                      <div className="w-12 h-12 rounded-2xl bg-[#4A2810] border-2 border-[#3DDC84] flex items-center justify-center text-xl shadow-lg group-active:scale-95 transition-transform">
                        {project.templateType === 'compose_store' ? '☕' : project.templateType === 'calculator' ? '🧮' : project.templateType === 'todo_notes' ? '📝' : '📷'}
                      </div>
                      <span className="text-[10px] truncate w-14 font-medium text-white">{project.name}</span>
                    </div>

                    {/* System Apps */}
                    <div className="flex flex-col items-center gap-1">
                      <div className="w-12 h-12 rounded-2xl bg-[#1E88E5] flex items-center justify-center text-xl shadow-lg">
                        📞
                      </div>
                      <span className="text-[10px] text-white/80">Phone</span>
                    </div>

                    <div className="flex flex-col items-center gap-1">
                      <div className="w-12 h-12 rounded-2xl bg-[#43A047] flex items-center justify-center text-xl shadow-lg">
                        💬
                      </div>
                      <span className="text-[10px] text-white/80">Messages</span>
                    </div>

                    <div className="flex flex-col items-center gap-1">
                      <div className="w-12 h-12 rounded-2xl bg-[#FB8C00] flex items-center justify-center text-xl shadow-lg">
                        🌐
                      </div>
                      <span className="text-[10px] text-white/80">Chrome</span>
                    </div>
                  </div>
                </div>
              ) : (
                // Active Running Project Activity
                <div className="flex-1 flex flex-col overflow-hidden bg-[#FFF8F0]">
                  {/* APP 1: Cupcake & Brew (Jetpack Compose Store) */}
                  {project.templateType === 'compose_store' && (
                    <div className="flex-1 flex flex-col bg-[#FFF8F0] overflow-hidden text-[#2D1E18]">
                      {/* Material 3 TopAppBar */}
                      <div className="px-4 py-2.5 bg-[#FFF8F0] border-b border-amber-900/10 flex items-center justify-between shrink-0">
                        <div>
                          <h1 className="font-bold text-base text-[#2D1E18]">Cupcake & Brew</h1>
                          <p className="text-[10px] text-[#8D6E63]">Artisanal Roastery</p>
                        </div>
                        <button
                          onClick={() => setShowCartModal(true)}
                          className="relative p-2 rounded-full hover:bg-amber-100 transition-colors"
                        >
                          <ShoppingBag className="w-5 h-5 text-[#2D1E18]" />
                          {cartItems.length > 0 && (
                            <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-[#E65100] text-white rounded-full text-[9px] font-bold flex items-center justify-center">
                              {cartItems.reduce((a, b) => a + b.qty, 0)}
                            </span>
                          )}
                        </button>
                      </div>

                      {/* Filter Chips Horizontal Scroller */}
                      <div className="px-3 py-2 flex items-center gap-1.5 overflow-x-auto no-scrollbar shrink-0 bg-[#FFF8F0]">
                        {['All', 'Espresso', 'Cupcakes', 'Cold Brew', 'Bakery'].map(cat => (
                          <button
                            key={cat}
                            onClick={() => setSelectedCategory(cat)}
                            className={`px-3 py-1 rounded-full text-[11px] font-medium transition-colors shrink-0 ${
                              selectedCategory === cat
                                ? 'bg-[#4A2810] text-white shadow-sm'
                                : 'bg-[#F2E8DC] text-[#4A2810] hover:bg-[#E8DCCF]'
                            }`}
                          >
                            {cat}
                          </button>
                        ))}
                      </div>

                      {/* Products List */}
                      <div className="flex-1 p-3 overflow-y-auto space-y-2.5 custom-scrollbar">
                        {filteredMenuItems.map(item => (
                          <div
                            key={item.id}
                            className="bg-white rounded-2xl p-3 border border-amber-900/10 shadow-xs flex items-center gap-3"
                          >
                            <div className="w-14 h-14 rounded-xl bg-[#FFE082]/40 flex items-center justify-center text-2xl shrink-0">
                              {item.emoji}
                            </div>
                            <div className="flex-1 min-w-0">
                              <h2 className="font-bold text-xs text-[#2D1E18] truncate">{item.name}</h2>
                              <p className="text-[10px] text-[#757575] line-clamp-1">{item.desc}</p>
                              <div className="flex items-center gap-1.5 mt-1">
                                <span className="text-[10px] text-amber-500 font-bold flex items-center">
                                  ★ {item.rating}
                                </span>
                                <span className="text-xs font-bold text-[#E65100]">${item.price.toFixed(2)}</span>
                              </div>
                            </div>
                            <button
                              onClick={() => handleAddToCart(item)}
                              className="w-8 h-8 rounded-full bg-[#4A2810] active:scale-90 text-white flex items-center justify-center shadow-xs transition-transform"
                            >
                              <Plus className="w-4 h-4" />
                            </button>
                          </div>
                        ))}
                      </div>

                      {/* Cart Modal / Sheet */}
                      {showCartModal && (
                        <div className="absolute inset-0 bg-black/50 z-40 flex flex-col justify-end">
                          <div className="bg-[#FFF8F0] rounded-t-3xl p-4 max-h-[80%] flex flex-col text-[#2D1E18]">
                            <div className="flex items-center justify-between pb-2 border-b border-amber-900/10">
                              <h2 className="font-bold text-sm">Your Order ({cartItems.length})</h2>
                              <button onClick={() => setShowCartModal(false)} className="text-xs font-medium text-[#8D6E63]">
                                Close
                              </button>
                            </div>

                            <div className="flex-1 overflow-y-auto py-2 space-y-2 custom-scrollbar">
                              {cartItems.length === 0 ? (
                                <p className="text-xs text-[#8D6E63] text-center py-6">Your bag is empty.</p>
                              ) : (
                                cartItems.map(item => (
                                  <div key={item.id} className="flex items-center justify-between bg-white p-2.5 rounded-xl border border-amber-900/10 text-xs">
                                    <div className="flex items-center gap-2">
                                      <span>{item.emoji}</span>
                                      <span className="font-medium truncate max-w-[120px]">{item.name}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                      <span className="text-xs font-bold text-[#E65100]">${(item.price * item.qty).toFixed(2)}</span>
                                      <span className="text-[10px] text-gray-500">x{item.qty}</span>
                                    </div>
                                  </div>
                                ))
                              )}
                            </div>

                            {cartItems.length > 0 && (
                              <div className="pt-2 border-t border-amber-900/10">
                                <div className="flex justify-between items-center mb-3">
                                  <span className="font-medium text-xs">Total Amount</span>
                                  <span className="font-bold text-base text-[#E65100]">${totalCartPrice.toFixed(2)}</span>
                                </div>
                                <button
                                  onClick={() => {
                                    showToast('Order submitted successfully!');
                                    setCartItems([]);
                                    setShowCartModal(false);
                                    onEmitLog('OrderManager', `Order placed: $${totalCartPrice.toFixed(2)}`, 'I');
                                  }}
                                  className="w-full py-2.5 bg-[#4A2810] text-white rounded-xl font-bold text-xs shadow-md"
                                >
                                  Checkout Now
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* APP 2: NeoCalc (Calculator) */}
                  {project.templateType === 'calculator' && (
                    <div className="flex-1 flex flex-col bg-[#121316] p-3 text-white">
                      <div className="flex-1 flex flex-col justify-end p-2 text-right">
                        <div className="text-xs text-[#8E919A] font-mono h-6">{calcPrev}</div>
                        <div className="text-3xl font-bold font-mono tracking-tight truncate">{calcDisplay}</div>
                      </div>

                      <div className="grid grid-cols-4 gap-2 pt-2">
                        {['AC', '±', '%', '÷'].map((btn, i) => (
                          <button
                            key={btn}
                            onClick={() => {
                              if (btn === 'AC') handleCalcClear();
                              else if (btn === '÷') handleCalcOp('÷');
                            }}
                            className={`h-11 rounded-full font-bold text-sm ${i === 3 ? 'bg-[#FF9800] text-white' : 'bg-[#2A2B30] text-[#DFE1E5]'}`}
                          >
                            {btn}
                          </button>
                        ))}
                        {['7', '8', '9', '×'].map((btn, i) => (
                          <button
                            key={btn}
                            onClick={() => i < 3 ? handleCalcNum(btn) : handleCalcOp('×')}
                            className={`h-11 rounded-full font-bold text-sm ${i === 3 ? 'bg-[#FF9800] text-white' : 'bg-[#1E1F24] text-white'}`}
                          >
                            {btn}
                          </button>
                        ))}
                        {['4', '5', '6', '−'].map((btn, i) => (
                          <button
                            key={btn}
                            onClick={() => i < 3 ? handleCalcNum(btn) : handleCalcOp('−')}
                            className={`h-11 rounded-full font-bold text-sm ${i === 3 ? 'bg-[#FF9800] text-white' : 'bg-[#1E1F24] text-white'}`}
                          >
                            {btn}
                          </button>
                        ))}
                        {['1', '2', '3', '+'].map((btn, i) => (
                          <button
                            key={btn}
                            onClick={() => i < 3 ? handleCalcNum(btn) : handleCalcOp('+')}
                            className={`h-11 rounded-full font-bold text-sm ${i === 3 ? 'bg-[#FF9800] text-white' : 'bg-[#1E1F24] text-white'}`}
                          >
                            {btn}
                          </button>
                        ))}
                        <button onClick={() => handleCalcNum('0')} className="col-span-2 h-11 bg-[#1E1F24] rounded-full font-bold text-sm text-left pl-6">
                          0
                        </button>
                        <button onClick={() => !calcDisplay.includes('.') && setCalcDisplay(prev => prev + '.')} className="h-11 bg-[#1E1F24] rounded-full font-bold text-sm">
                          .
                        </button>
                        <button onClick={handleCalcEquals} className="h-11 bg-[#3DDC84] text-black font-bold text-sm rounded-full">
                          =
                        </button>
                      </div>
                    </div>
                  )}

                  {/* APP 3: TaskMaster */}
                  {project.templateType === 'todo_notes' && (
                    <div className="flex-1 flex flex-col bg-[#141517] text-white p-3">
                      <div className="pb-2 border-b border-[#2B2D30] flex items-center justify-between">
                        <div>
                          <h2 className="font-bold text-sm">TaskMaster</h2>
                          <p className="text-[10px] text-zinc-400">Compose Room Database</p>
                        </div>
                        <span className="text-[10px] bg-[#3DDC84]/20 text-[#3DDC84] px-2 py-0.5 rounded-full font-medium">
                          {tasks.filter(t => t.done).length}/{tasks.length} done
                        </span>
                      </div>

                      {/* Add task bar */}
                      <div className="flex gap-2 my-2">
                        <input
                          type="text"
                          value={taskInput}
                          onChange={(e) => setTaskInput(e.target.value)}
                          placeholder="New task..."
                          className="flex-1 bg-[#1E1F22] border border-[#323438] rounded-xl px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-[#3DDC84]"
                        />
                        <button
                          onClick={() => {
                            if (!taskInput.trim()) return;
                            setTasks(prev => [...prev, { id: Date.now(), title: taskInput.trim(), category: 'General', done: false }]);
                            setTaskInput('');
                            showToast('Task added');
                            onEmitLog('TaskManager', `Inserted task: ${taskInput.trim()}`, 'I');
                          }}
                          className="px-3 bg-[#3DDC84] text-black font-bold text-xs rounded-xl"
                        >
                          Add
                        </button>
                      </div>

                      {/* Task List */}
                      <div className="flex-1 overflow-y-auto space-y-1.5 custom-scrollbar">
                        {tasks.map(t => (
                          <div
                            key={t.id}
                            onClick={() => {
                              setTasks(prev => prev.map(item => item.id === t.id ? { ...item, done: !item.done } : item));
                              onEmitLog('TaskManager', `Task #${t.id} toggled to ${!t.done}`, 'D');
                            }}
                            className={`p-2.5 rounded-xl border flex items-center justify-between cursor-pointer transition-colors ${
                              t.done ? 'bg-[#18191B] border-[#26282B] text-zinc-500' : 'bg-[#1E1F22] border-[#323438] text-white'
                            }`}
                          >
                            <div className="flex items-center gap-2 text-xs">
                              <div className={`w-4 h-4 rounded-md flex items-center justify-center border ${t.done ? 'bg-[#3DDC84] border-[#3DDC84] text-black' : 'border-zinc-500'}`}>
                                {t.done && <Check className="w-3 h-3" />}
                              </div>
                              <span className={t.done ? 'line-through text-zinc-500' : ''}>{t.title}</span>
                            </div>
                            <span className="text-[9px] bg-zinc-800 text-zinc-400 px-1.5 py-0.5 rounded">{t.category}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* APP 4: CameraX Studio */}
                  {project.templateType === 'camera_playground' && (
                    <div className="flex-1 flex flex-col bg-black text-white relative">
                      {/* Viewfinder Area */}
                      <div className="flex-1 relative overflow-hidden flex items-center justify-center">
                        <img
                          src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=600&auto=format&fit=crop&q=80"
                          alt="Camera Viewfinder"
                          className={`w-full h-full object-cover transition-all ${
                            cameraFilter === 'vivid' ? 'saturate-200 contrast-125' :
                            cameraFilter === 'bw' ? 'grayscale contrast-125' :
                            cameraFilter === 'warm' ? 'sepia-[0.4] hue-rotate-[-20deg]' : ''
                          }`}
                        />
                        {/* Camera Grid Overlay */}
                        <div className="absolute inset-0 grid grid-cols-3 grid-rows-3 pointer-events-none opacity-30">
                          <div className="border-r border-b border-white" />
                          <div className="border-r border-b border-white" />
                          <div className="border-b border-white" />
                          <div className="border-r border-b border-white" />
                          <div className="border-r border-b border-white" />
                          <div className="border-b border-white" />
                          <div className="border-r border-white" />
                          <div className="border-r border-white" />
                          <div />
                        </div>
                      </div>

                      {/* Filter Mode Selector */}
                      <div className="px-3 py-1.5 bg-black/80 flex items-center justify-center gap-2 text-[10px]">
                        {(['normal', 'vivid', 'bw', 'warm'] as const).map(f => (
                          <button
                            key={f}
                            onClick={() => setCameraFilter(f)}
                            className={`px-2 py-0.5 rounded uppercase font-bold tracking-wider ${
                              cameraFilter === f ? 'bg-[#3DDC84] text-black' : 'text-zinc-400 hover:text-white'
                            }`}
                          >
                            {f}
                          </button>
                        ))}
                      </div>

                      {/* Bottom Shutter Controls */}
                      <div className="h-16 bg-black flex items-center justify-around px-4">
                        <div className="w-9 h-9 rounded-lg overflow-hidden border border-white/40">
                          {capturedPhotos[0] && <img src={capturedPhotos[0]} className="w-full h-full object-cover" />}
                        </div>

                        <button
                          onClick={handleShutter}
                          className="w-12 h-12 rounded-full border-4 border-white flex items-center justify-center active:scale-90 transition-transform"
                        >
                          <div className="w-9 h-9 rounded-full bg-white" />
                        </button>

                        <button
                          onClick={() => {
                            setTorchOn(!torchOn);
                            showToast(torchOn ? 'Torch OFF' : 'Torch ON');
                          }}
                          className={`w-9 h-9 rounded-full flex items-center justify-center ${torchOn ? 'bg-[#FFEB3B] text-black' : 'bg-zinc-800 text-white'}`}
                        >
                          ⚡
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Android System Navigation Bar (Back, Home, Recents) */}
              <div className="h-8 bg-black/95 flex items-center justify-around px-8 z-40 shrink-0">
                <button
                  onClick={() => {
                    if (currentScreen === 'app' && showCartModal) {
                      setShowCartModal(false);
                    } else if (currentScreen === 'app') {
                      setCurrentScreen('home');
                    }
                    onEmitLog('Navigation', 'Back button pressed (KEYCODE_BACK)', 'D');
                  }}
                  className="p-2 text-white/70 active:text-white"
                  title="Back"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                </button>

                <button
                  onClick={() => {
                    setCurrentScreen('home');
                    onEmitLog('ActivityManager', 'Going Home (KEYCODE_HOME)', 'I');
                  }}
                  className="p-2 text-white/70 active:text-white"
                  title="Home"
                >
                  <Home className="w-3.5 h-3.5" />
                </button>

                <button
                  onClick={() => {
                    showToast('Recent Apps Overview');
                    onEmitLog('WindowManager', 'Toggle recents menu (KEYCODE_APP_SWITCH)', 'D');
                  }}
                  className="p-2 text-white/70 active:text-white"
                  title="Recents"
                >
                  <Square className="w-3.5 h-3.5" />
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
