
const AccordionItem = ({ curEle,isActive,onToggle}) => {
  const {question,answer} =curEle;

return (
 <div className="accordion">
  <div className="accordion-item" style={{fontSize:"20px"}}>
    <div className="accordion-grid" onClick={onToggle} style={{display:"flex"}}>
      <div>{question}</div>
      <div className={isActive?'active-btn':''}>{isActive?"-":"+"}</div>
    </div>
    <p>{isActive && answer}</p>
    </div>
  </div>

  )
}

export default AccordionItem
