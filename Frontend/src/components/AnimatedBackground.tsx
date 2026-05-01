const AnimatedBackground = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Base gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[hsl(250,40%,12%)] via-[hsl(220,30%,10%)] to-[hsl(280,30%,8%)]" />
      
      {/* Animated orbs */}
      <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-[hsl(250,80%,50%)] opacity-[0.07] blur-[120px] animate-float" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] rounded-full bg-[hsl(170,70%,45%)] opacity-[0.07] blur-[120px] animate-float" style={{ animationDelay: "-3s" }} />
      <div className="absolute top-[40%] right-[20%] w-[400px] h-[400px] rounded-full bg-[hsl(320,70%,50%)] opacity-[0.05] blur-[100px] animate-float" style={{ animationDelay: "-1.5s" }} />
      
      {/* Grid overlay */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `linear-gradient(hsl(0,0%,100%) 1px, transparent 1px), linear-gradient(90deg, hsl(0,0%,100%) 1px, transparent 1px)`,
        backgroundSize: '60px 60px',
      }} />
    </div>
  );
};

export default AnimatedBackground;
