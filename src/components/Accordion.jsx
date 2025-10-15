import AccordionItem from './AccordionItem'
import AccordionData from '../components/data/data.json'
import {useState,useEffect} from 'react'
const Accordion = () => {
const [data,setData]=useState([]);
const [activeId,setActiveId]=useState();
  useEffect(() => {
    setData(AccordionData)
  }, []);
  const handleButton = (id) => {
      setActiveId((prevId)=>(prevId===id? false:id)) 
  }
  return (     
      <>
        {AccordionData.map((curEle) => (
        <AccordionItem
          key={curEle.id}
          curEle={curEle}
          isActive={curEle.id===activeId}
          onToggle={() => handleButton(curEle.id)}
        />
      ))}
      </>  
  )
}
export default Accordion
