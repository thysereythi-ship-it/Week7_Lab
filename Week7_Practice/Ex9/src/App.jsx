import { useState } from "react";
import "./App.css";

const imagesData = [
  { src: "https://picsum.photos/id/1015/800/500", alt: "Mountain Lake" },
  { src: "https://picsum.photos/id/1016/800/500", alt: "Forest River" },
  { src: "https://picsum.photos/id/1018/800/500", alt: "Mountain Landscape" },
  { src: "https://picsum.photos/id/1020/800/500", alt: "Cliff Coastline" },
  { src: "https://picsum.photos/id/1024/800/500", alt: "Cute Dog" },

];

function Carousel({ images }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="carousel">
      <div className="carousel-image-wrapper">
        <img
          src={images[currentIndex].src}
          alt={images[currentIndex].alt}
          className="carousel-image"
        />
        <button className="arrow arrow-left" onClick={handlePrev}>‹</button>
        <button className="arrow arrow-right" onClick={handleNext}>›</button>
      </div>
      <p className="counter">{currentIndex + 1} / {images.length}</p>
    </div>
  );
}

function App() {
  return (
    <div className="wrapper">
      <p className="subtitle">Gallary</p>
      <Carousel images={imagesData} />
    </div>
  );
}

export default App;