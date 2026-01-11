
import React, { useRef, useState, useEffect } from 'react';
import { Pencil, Eraser, Trash2, Download } from 'lucide-react';

const DrawingSection: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [tool, setTool] = useState<'pen' | 'eraser'>('pen');
  const [ctx, setCtx] = useState<CanvasRenderingContext2D | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (canvas) {
      const context = canvas.getContext('2d');
      if (context) {
        context.lineCap = 'round';
        context.lineJoin = 'round';
        context.lineWidth = 5;
        context.strokeStyle = '#FACC15';
        setCtx(context);
      }
      
      const resizeCanvas = () => {
        const parent = canvas.parentElement;
        if (parent) {
          const tempImageData = context?.getImageData(0, 0, canvas.width, canvas.height);
          canvas.width = parent.clientWidth;
          canvas.height = 500;
          if (tempImageData && context) {
            context.putImageData(tempImageData, 0, 0);
          }
          // Reset context styles after resize
          if (context) {
            context.lineCap = 'round';
            context.lineJoin = 'round';
            context.lineWidth = 5;
            context.strokeStyle = tool === 'pen' ? '#FACC15' : '#000000';
          }
        }
      };

      resizeCanvas();
      window.addEventListener('resize', resizeCanvas);
      return () => window.removeEventListener('resize', resizeCanvas);
    }
  }, [tool]);

  const startDrawing = (e: React.MouseEvent | React.TouchEvent) => {
    if (!ctx) return;
    setIsDrawing(true);
    const pos = getPos(e);
    ctx.beginPath();
    ctx.moveTo(pos.x, pos.y);
  };

  const draw = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing || !ctx) return;
    const pos = getPos(e);
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();
  };

  const stopDrawing = () => {
    if (!ctx) return;
    ctx.closePath();
    setIsDrawing(false);
  };

  const getPos = (e: React.MouseEvent | React.TouchEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
    return {
      x: clientX - rect.left,
      y: clientY - rect.top
    };
  };

  const clearCanvas = () => {
    if (!ctx || !canvasRef.current) return;
    ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
  };

  const downloadDrawing = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = 'chesticle-art.png';
    link.href = canvas.toDataURL();
    link.click();
  };

  return (
    <section id="draw" className="py-24 px-6 max-w-5xl mx-auto text-center">
      <h2 className="font-bangers text-6xl md:text-8xl mb-8 glow italic">DRAW CHESTS</h2>
      
      <div className="relative bg-black rounded-3xl p-6 border-[6px] border-[#FACC15] shadow-[0_0_30px_rgba(250,204,21,0.2)]">
        {/* Toolbar */}
        <div className="flex justify-center gap-4 mb-6">
          <button 
            onClick={() => { setTool('pen'); if(ctx) ctx.strokeStyle = '#FACC15'; }}
            className={`p-3 rounded-lg border-2 transition-all ${tool === 'pen' ? 'bg-[#FACC15] text-black border-[#FACC15]' : 'bg-black text-[#FACC15] border-[#FACC15]'}`}
          >
            <Pencil size={24} />
          </button>
          <button 
            onClick={() => { setTool('eraser'); if(ctx) ctx.strokeStyle = '#000000'; }}
            className={`p-3 rounded-lg border-2 transition-all ${tool === 'eraser' ? 'bg-[#FACC15] text-black border-[#FACC15]' : 'bg-black text-white border-white'}`}
          >
            <Eraser size={24} />
          </button>
          <button 
            onClick={clearCanvas}
            className="p-3 rounded-lg border-2 border-red-500 text-red-500 bg-black hover:bg-red-500 hover:text-black transition-all"
          >
            <Trash2 size={24} />
          </button>
          <button 
            onClick={downloadDrawing}
            className="p-3 rounded-lg border-2 border-green-500 text-green-500 bg-black hover:bg-green-500 hover:text-black transition-all"
          >
            <Download size={24} />
          </button>
        </div>

        {/* Canvas Area */}
        <div className="w-full h-[500px] border-2 border-yellow-400/30 rounded-xl overflow-hidden cursor-crosshair bg-black">
          <canvas
            ref={canvasRef}
            onMouseDown={startDrawing}
            onMouseMove={draw}
            onMouseUp={stopDrawing}
            onMouseLeave={stopDrawing}
            onTouchStart={startDrawing}
            onTouchMove={draw}
            onTouchEnd={stopDrawing}
            className="touch-none"
          />
        </div>
      </div>
      
      <p className="mt-8 font-bangers text-2xl text-yellow-400/60 uppercase tracking-widest">
        KEEP IT PERKY. KEEP IT ARTISTIC.
      </p>
    </section>
  );
};

export default DrawingSection;
