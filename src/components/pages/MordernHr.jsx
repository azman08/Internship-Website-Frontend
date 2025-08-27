const ModernHr = () => {
  return (
    <>
      <div className="relative flex items-center justify-center my-10">
        <hr className="w-full border-t-2 border-white opacity-70 bg-gradient-to-r from-transparent via-white to-transparent glow transform transition-all duration-500 hover:scale-105" />
      </div>

      {/* Custom CSS for the glowing effect */}
      <style>
        {`
          .glow {
            box-shadow: 0px 0px 15px 5px rgba(255, 255, 255, 0.6);
          }
        `}
      </style>
    </>
  );
};

export default ModernHr;
