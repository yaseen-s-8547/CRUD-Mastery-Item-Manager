import { useState, useEffect } from "react"
import axios from "axios"


function App() {
  const [item, setItem] = useState([])
  const [newName, setNewName] = useState("")
  const [editingId, setEditingId] = useState(null)
  const [editingText, setEditingText] = useState("")
  const [search, setSearch] = useState("")


  useEffect(() => {
    axios.get("https://item-manager-backend-1.onrender.com/items")
      .then((response) => {
        setItem(response.data)
      })
  }, [])
  const handleSave = () => {
    axios.put(`https://item-manager-backend-1.onrender.com/items/${editingId}`, { name: editingText })
      .then((response) => {
        setItem(item.map((i) => i._id === editingId ? response.data : i))
        setEditingId(null)
      })
  }

  const filteredItem = item.filter(i => i.name.toLowerCase().includes(search.toLowerCase()))


  return (
    <>
      <div className="container-fluid">
        <div className="row">
          <div className="col-12 navbar bg-success d-flex flex-column justify-content-center">

            <h1 className="text-light">Item Manager</h1>
            <p className="text-light fw-bold ">Total Items:{item.length}</p>
          </div>
        </div>
      </div>

      <div className="container-fluid mt-3">
        <div className="row">
          <div className="col-3"></div>
          <div className="col-6 d-flex">
            {item.length > 0 && (<input className="form-control " value={search} onChange={(e) => { setSearch(e.target.value) }} placeholder=" 🔎search something" />)}
          </div>
          <div className="col-3"></div>
        </div>
      </div>
      <div className="container-fluid mt-3">
        <div className="row">
          <div className="col-3"></div>
          <div className="col-6 d-flex">
            <input className="form-control border-danger" placeholder=" ➕ add something" value={newName} onChange={(e) => setNewName(e.target.value)} />
            <button className="btn btn-danger" onClick={
              () => {
                axios.post("https://item-manager-backend-1.onrender.com/items", { name: newName })
                  .then((response) => {
                    setItem([...item, response.data])
                  })
                setNewName("")

              }}>Add</button>
          </div>
          <div className="col-3"></div>
        </div>
      </div>


      <div className="container mt-3">
        <div className="row">
          <div className="col-2"></div>
          <div className="col-8 d-flex flex-column ">
            <ul className="list-group list-group-numbered">

              {filteredItem.map((sItem) => (
                <div key={sItem._id}>
                  {editingId === sItem._id ?
                    (
                      <>
                        <li className="list-group-item rounded-3 border-info">
                          <div className="d-flex">
                            <input className="form control rounded" value={editingText} onChange={(e) => { setEditingText(e.target.value) }} />
                            <button className="btn btn-danger" onClick={handleSave}>save</button>
                          </div>
                        </li>

                      </>
                    )
                    :
                    (
                      <>
                        <li className="list-group-item rounded-3 border-info">
                          <div className="d-flex  align-items-center">
                            <h5>{sItem.name}</h5>
                            <div className="ms-auto d-flex gap-2">
                              <button className="btn btn-danger" onClick={() => {
                                axios.delete(`https://item-manager-backend-1.onrender.com/items/${sItem._id}`)
                                  .then(() => {
                                    setItem(item.filter((i) => i._id !== sItem._id))
                                  })
                              }}>Delete
                              </button>
                              <button className="btn btn-danger" onClick={() => { setEditingId(sItem._id), setEditingText(sItem.name) }}>Edit</button>
                            </div>
                          </div>
                        </li>

                      </>
                    )
                  }


                </div>
              ))}
            </ul>
          </div>
          <div className="col-2"></div>
        </div>
      </div>




    </>
  )
}

export default App
