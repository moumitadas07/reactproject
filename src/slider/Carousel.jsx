import React, { useState,useRef,useEffect } from 'react'
const Carousel = ({children}) => {
  const [currentIndex,setCurrentIndex] = useState(0);
  const carouselBoxRef = useRef();
  const intervalRef = useRef(0);
  useEffect(()=>{
    const {slides} = getSlidesInfo();
    //display first image 
    slides[0].setAttribute("data-active","true");
    startSlider();
    return () => clearInterval(intervalRef.current);
  },[]);
  const getSlidesInfo = () => {
    const carouselBox = carouselBoxRef.current;
    const slides = carouselBox.children;
    const count = slides.length;
    return {slides,count};
  }
  const startSlider = () =>{
    intervalRef.current = setInterval(()=>{
        setCurrentIndex((prev)=>{
            const {slides, count} = getSlidesInfo();
            const newIndex = prev === count-1 ? 0 : prev + 1;
            [...slides].forEach((slide,index)=>{
                slide.setAttribute("data-active",index===newIndex);
            });
            return newIndex;
        });
    },3000);
  }
  const handlePrev = () =>{
    clearInterval(intervalRef.current);
    const { slides, count } = getSlidesInfo();
    const newIndex = currentIndex === 0 ? count - 1 : currentIndex - 1;
    [...slides].forEach((slide, index) => {
      slide.setAttribute("data-active", index === newIndex);
    });
    startSlider();
    setCurrentIndex(newIndex);
  }
   const handleNext = (event) =>{
    clearInterval(intervalRef.current);
    const {slides, count} =getSlidesInfo();
    const newIndex = currentIndex === count - 1 ? 0: currentIndex + 1;
       [...slides].forEach((slide, index) => {
      slide.setAttribute("data-active", index === newIndex);
    });
    startSlider();
    setCurrentIndex(newIndex);
  }
   function handleStepperClick(newIndex) {
    return () => {
      // stop interval
      clearInterval(intervalRef.current);
      const { slides } = getSlidesInfo();
      [...slides].forEach((slide, index) => {
        slide.setAttribute("data-active", index === newIndex);
      });
      startSlider();
      setCurrentIndex(newIndex);
    };
  }
  return (
    <div className="carousel">
        <section ref={carouselBoxRef} className="box">
            {children}
        </section>
        <button className="prev" onClick={handlePrev}> &#8592;</button>
        <button className="next" onClick={handleNext}> &#8594;</button>
        <div className="stepper">
          {Array.from(children).map((_, index) => {
            return <button onClick={handleStepperClick(index)} className={currentIndex === index ? 'active' : ''}>●</button>;
          })}
      </div>
    </div>
  )
}
export default Carousel
