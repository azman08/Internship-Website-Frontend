const Wave = () => {
  return (
    <div className="relative w-full h-4 overflow-hidden">
      <div
        className="absolute top-0 left-0 w-full h-full"
        style={{
          background: `repeating-linear-gradient(90deg, #fff, #fff 10px, transparent 10px, transparent 20px)`,
          animation: "wave 3s linear infinite",
        }}
      />
    </div>
  );
};

export default Wave;
