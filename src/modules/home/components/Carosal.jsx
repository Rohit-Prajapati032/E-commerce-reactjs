import { useState, useEffect, useRef } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const FullWidthCarousel = ({ slides, autoPlay = true, autoPlayTime = 3000 }) => {
  const [current, setCurrent] = useState(0);
  const length = slides.length;
  const timeoutRef = useRef(null);

  const prevSlide = () => setCurrent(current === 0 ? length - 1 : current - 1);
  const nextSlide = () => setCurrent(current === length - 1 ? 0 : current + 1);

  useEffect(() => {
    if (!autoPlay) return;
    const next = () => nextSlide();
    timeoutRef.current = setTimeout(next, autoPlayTime);
    return () => clearTimeout(timeoutRef.current);
  }, [current, autoPlay, autoPlayTime]);

  if (!Array.isArray(slides) || slides.length === 0) return null;

  return (
    <div className="relative w-full overflow-hidden mt-2">
      {/* Slides */}
      <div
        className="flex transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${current * 100}%)` }} // <-- use % instead of vw
      >
        {slides.map((slide, index) => (
          <div key={index} className="flex-shrink-0 w-full">
            <img
              src={slide.image}
              alt={slide.alt || `Slide ${index + 1}`}
              className="w-full h-64 sm:h-96 md:h-[500px] object-cover"
            />
          </div>
        ))}
      </div>

      {/* Navigation Buttons */}
      <button
        onClick={prevSlide}
        className="absolute top-1/2 left-3 transform -translate-y-1/2 bg-white p-2 rounded-full shadow hover:bg-gray-100 transition z-10"
      >
        <FaChevronLeft className="text-gray-700" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute top-1/2 right-3 transform -translate-y-1/2 bg-white p-2 rounded-full shadow hover:bg-gray-100 transition z-10"
      >
        <FaChevronRight className="text-gray-700" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-3 w-full flex justify-center gap-2 z-10">
        {slides.map((_, index) => (
          <span
            key={index}
            onClick={() => setCurrent(index)}
            className={`h-2 w-2 rounded-full cursor-pointer transition ${
              index === current ? "bg-gray-800" : "bg-gray-400"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default FullWidthCarousel;
