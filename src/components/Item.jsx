import { Check } from "lucide-react";

export default function Item({ id, description, selected ,onToggleItem ,onDeleteItem}) {
  return (
    <li className="list-item">
      <div>
        <label className="custom-checkbox"> 
          <input type="checkbox" onClick={()=> onToggleItem(id)}/>
          {selected ? <Check /> : <span className="checkmark"></span>}
        </label>
        <span className={`description ${selected && "selected"}`} >{description}</span>
      </div>
      <button className="btn-close" type="button" onClick={()=>{onDeleteItem(id)}}>&times;</button>
    </li>
  );
}
