
export default function Form({ description, setDescription, onAddItem }) {

  function handleSubmit(e) {
    e.preventDefault();
    if (!description) {
      alert("Please enter a task description.");
      return;
    }
    const newItem = {
      id: Date.now(),
      description,
      selected: false,
    };
    onAddItem(newItem);
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
     <div className="form-control">
        <input type="text" 
        placeholder="Add a new task..." 
        value={description} 
        onChange={(e) => setDescription(e.target.value)}/>
        <button className="btn-add" type="submit">Add</button>
     </div>

    </form>
  )
}
