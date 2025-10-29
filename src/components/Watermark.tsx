import sakshamLogo from '@/assets/saksham-logo.png';

export function Watermark() {
  return (
    <div className="fixed inset-0 z-[2] pointer-events-none flex items-center justify-center">
      <img 
        src={sakshamLogo} 
        alt="Saksham Watermark" 
        className="w-[400px] h-[400px] object-contain opacity-[0.12]"
      />
    </div>
  );
}
