import React, { useState } from "react";
import { createProduct } from "../../services/productService";

function AddCoffee({ showAddModal, setShowAddModal, refreshProducts }) {

  const [formData, setFormData] = useState({
    name: "",
    price: "",
    qty: "",
    description: "",
    category_id: "",
    is_active: 1
  });

  const handleChange = (e) => {
  if (e.target.type === "file") {
    setFormData({
      ...formData,
      image: e.target.files[0]
    });
  } else {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value
    });
  }
};

  const handleSave = async () => {

  const data = new FormData();

  data.append("name", formData.name);
  data.append("price", formData.price);
  data.append("qty", formData.qty);
  data.append("description", formData.description);
  data.append("category_id", formData.category_id);
  data.append("is_active", formData.is_active);

  if (formData.image) {
    data.append("image_path", formData.image);
  }

  try {
    await createProduct(data);
    await refreshProducts();
    setShowAddModal(false);
    setFormData({
      name: "",
      price: "",
      qty: "",
      description: "",
      category_id: "",
      is_active: 1
    });
  } catch (error) {
    if (error.errors) {
      const errorMessages = Object.values(error.errors).flat().join('\n');
      alert(`Validation Error:\n${errorMessages}`);
    } else {
      alert("An unexpected error occurred while saving the product.");
    }
  }
};

  if (!showAddModal) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm z-50 font-serif">
      <div className="bg-white w-[420px] rounded-xl shadow-xl p-6 space-y-4">

        <h2 className="text-2xl font-semibold text-gray-700 border-b pb-2">
          Add Product
        </h2>

        <div className="space-y-3">

          <label>Category ID</label>
          <input
            id="category_id"
            type="number"
            value={formData.category_id}
            onChange={handleChange}
            className="w-full border rounded-md p-2"
          />

          <label>Product Name</label>
          <input
            id="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
            className="w-full border rounded-md p-2"
          />

          <label>Price</label>
          <input
            id="price"
            type="number"
            value={formData.price}
            onChange={handleChange}
            className="w-full border rounded-md p-2"
          />

          <label>Quantity</label>
          <input
            id="qty"
            type="number"
            value={formData.qty}
            onChange={handleChange}
            className="w-full border rounded-md p-2"
          />

          <label>Image</label>
          <input type="file" id="image" onChange={handleChange} className="w-full border p-2"/> 
          
          <label>Description</label>
          <textarea
            id="description"
            value={formData.description}
            onChange={handleChange}
            className="w-full border rounded-md p-2"
          />

          <label>Status</label>
          <select
            id="is_active"
            value={formData.is_active}
            onChange={handleChange}
            className="w-full border rounded-md p-2"
          >
            <option value={1}>Active</option>
            <option value={0}>Inactive</option>
          </select>

        </div>

        <div className="flex justify-end gap-3 pt-3 border-t">

          <button
            onClick={() => setShowAddModal(false)}
            className="px-4 py-2 bg-gray-400 text-white rounded-md hover:bg-gray-500"
          >
            Cancel
          </button>

          <button
            onClick={handleSave}
            className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
          >
            Save
          </button>

        </div>

      </div>
    </div>
  );
}

export default AddCoffee;