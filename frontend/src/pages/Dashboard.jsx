import { useEffect, useState } from "react";
import api from "../services/api";

function Dashboard() {

    const [items, setItems] = useState([]);

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [location, setLocation] = useState("");
    const [imageUrl, setImageUrl] = useState("");
    const [contact, setContact] = useState("");

    const getItems = async () => {

        const response = await api.get("/items");

        setItems(response.data);
    }

    useEffect(() => {

        getItems();

    }, []);

    const addItem = async () => {

        await api.post("/items", {

            title,
            description,
            location,
            imageUrl,
            contact,
            status: "LOST"
        });

        setTitle("");
        setDescription("");
        setLocation("");
        setImageUrl("");
        setContact("");

        getItems();
    }

    const deleteItem = async (id) => {

        await api.delete(`/items/${id}`);

        getItems();
    }

    return (

        <div className="container mt-5">

            <h1 className="mb-4">
                Campus Lost & Found Portal 🎒
            </h1>

            <div className="card p-4 mb-4">

                <h3>Add Lost Item</h3>

                <input
                    className="form-control mb-3"
                    placeholder="Item Title"
                    value={title}
                    onChange={(e) =>
                        setTitle(e.target.value)
                    }
                />

                <input
                    className="form-control mb-3"
                    placeholder="Description"
                    value={description}
                    onChange={(e) =>
                        setDescription(e.target.value)
                    }
                />

                <input
                    className="form-control mb-3"
                    placeholder="Location"
                    value={location}
                    onChange={(e) =>
                        setLocation(e.target.value)
                    }
                />

                <input
                    className="form-control mb-3"
                    placeholder="Image URL"
                    value={imageUrl}
                    onChange={(e) =>
                        setImageUrl(e.target.value)
                    }
                />

                <input
                    className="form-control mb-3"
                    placeholder="Contact Number"
                    value={contact}
                    onChange={(e) =>
                        setContact(e.target.value)
                    }
                />

                <button
                    className="btn btn-success"
                    onClick={addItem}
                >
                    Add Item
                </button>

            </div>

            <h2 className="mb-4">
                Lost Items
            </h2>

            <div className="row">

                {
                    items.map(item => (

                        <div
                            className="col-md-4"
                            key={item.id}
                        >

                            <div className="card mb-4 p-3">

                                <img
                                    src={item.imageUrl}
                                    alt=""
                                    height="200"
                                    style={{
                                        objectFit: "cover"
                                    }}
                                />

                                <h3 className="mt-3">
                                    {item.title}
                                </h3>

                                <p>
                                    {item.description}
                                </p>

                                <p>
                                    📍 {item.location}
                                </p>

                                <p>
                                    📞 {item.contact}
                                </p>

                                <p>
                                    Status:
                                    {" "}
                                    {item.status}
                                </p>

                                <button
                                    className="btn btn-danger"
                                    onClick={() =>
                                        deleteItem(item.id)
                                    }
                                >
                                    Delete
                                </button>

                            </div>

                        </div>
                    ))
                }

            </div>

        </div>
    );
}

export default Dashboard;