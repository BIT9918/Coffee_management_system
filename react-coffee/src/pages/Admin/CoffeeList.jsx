import React, { useEffect, useState } from 'react'
import { deleteProduct, getProducts, updateProduct } from "../../services/productService";
import { useNavigate } from "react-router-dom"
import AddCoffee from './AddCoffee';

function CoffeeList() {
  const [products, setProducts] = useState([])
  const navigate = useNavigate()

  //for modal
  const [showModalUpdate, setShowModalUpdate] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  // prop from Add product page
  const [showAddModal, setShowAddModal] = useState(false);

  useEffect(() => {
    const fetchProducts = async () => {
      const data = await getProducts()
      setProducts(data)
    }
    fetchProducts()
  }, [])

  const handleDelete = async (id) => {
    await deleteProduct(id)
    const data = await getProducts()
    setProducts(data)
  }

  return (

    <div className="min-h-screen w-full px-4 md:px-8 lg:px-16 py-8 bg-gray-50">
      <div className='flex flex-col md:flex-row justify-between items-center gap-6 mb-8'>
        <h1 className='text-3xl md:text-5xl font-extrabold text-gray-800 tracking-tight'>PRODUCT LIST</h1>
        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
          <button className='w-full sm:w-auto text-white font-semibold bg-green-600 hover:bg-green-700 shadow-md py-3 px-6 rounded-lg transition-all duration-300 transform hover:-translate-y-1' onClick={() => navigate('/admin/history')}>
               Admin History
          </button>
          <button className='w-full sm:w-auto text-white font-semibold bg-yellow-600 hover:bg-yellow-700 shadow-md py-3 px-6 rounded-lg transition-all duration-300 transform hover:-translate-y-1' onClick={() => navigate('/')}>
               View Users
          </button>
          <button className='w-full sm:w-auto text-white font-semibold bg-blue-600 hover:bg-blue-700 shadow-md py-3 px-6 rounded-lg transition-all duration-300 transform hover:-translate-y-1' onClick={()=>setShowAddModal(true)}>
               Add Product
          </button>
        </div>
      </div>

      <div className="overflow-x-auto bg-white rounded-xl shadow-xl border border-gray-200">
        <table className="w-full min-w-[1000px] text-left border-collapse">
          <thead className="bg-linear-to-r from-gray-100 to-gray-200 text-gray-700">
            <tr>
              <th className="px-6 py-4 font-semibold border-b border-gray-200">Category ID</th>
              <th className="px-6 py-4 font-semibold border-b border-gray-200">Name</th>
              <th className="px-6 py-4 font-semibold border-b border-gray-200">Price</th>
              <th className="px-6 py-4 font-semibold border-b border-gray-200">QTY</th>
              <th className="px-6 py-4 font-semibold border-b border-gray-200 text-center">Image</th>
              <th className="px-6 py-4 font-semibold border-b border-gray-200">Description</th>
              <th className="px-6 py-4 font-semibold border-b border-gray-200">Status</th>
              <th className="px-6 py-4 font-semibold border-b border-gray-200">Updated At</th>
              <th className="px-6 py-4 font-semibold border-b border-gray-200 text-center">Action</th>
            </tr>
          </thead>

          <tbody>
            {products.map((item) => (
              <tr key={item.id} className="hover:bg-blue-50 transition-colors border-b border-gray-100 duration-200">
                <td className="px-6 py-4 text-gray-600 font-medium">{item.category_id}</td>
                <td className="px-6 py-4 font-bold text-gray-800">{item.name}</td>
                <td className="px-6 py-4 text-green-600 font-semibold">${item.price}</td>
                <td className="px-6 py-4 text-gray-600">{item.qty} in stock</td>
                <td className="px-6 py-4">
                  {item.image_path ? (
                    <div className="flex justify-center items-center">
                      <img
                        src={`http://127.0.0.1:8000/storage/products/${item.image_path}?t=${new Date(item.updated_at).getTime()}`}
                        className="w-16 h-16 object-cover rounded-lg shadow-sm border border-gray-200"
                        alt={item.name}
                      />
                    </div>
                  ) : (
                    <div className="flex justify-center items-center text-gray-400 italic text-sm">No Image</div>
                  )}
                </td>
                <td className="px-6 py-4 text-gray-600 truncate max-w-xs">{item.description}</td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-sm font-semibold ${item.is_active ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                    {item.is_active ? "Active" : "Inactive"}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-gray-500 whitespace-nowrap">{new Date(item.updated_at).toLocaleDateString()}</td>
                <td className="px-6 py-4 text-center">
                  <div className="flex justify-center gap-2">
                    <button onClick={() => { setSelectedProduct(item); setShowModalUpdate(true); }} className="bg-blue-500 text-white px-4 py-2 rounded-lg shadow hover:bg-blue-600 transition duration-200">
                      Update
                    </button>
                    <button onClick={() => handleDelete(item.id)} className="bg-red-500 text-white px-4 py-2 rounded-lg shadow hover:bg-red-600 transition duration-200">
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

     {showModalUpdate && (
    <div className="fixed inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm z-50">
      <div className="bg-white w-[420px] rounded-xl shadow-xl p-6 space-y-4">
        <h2 className="text-2xl font-semibold text-gray-700 border-b pb-2">
          Update Product
        </h2>

        <div className="space-y-3">

          <label htmlFor="category_id">Category ID</label>
          <input type="number" id="category_id" defaultValue={selectedProduct?.category_id}
          onChange={(e)=>setSelectedProduct({...selectedProduct, category_id:Number(e.target.value)})}
          className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-400 outline-none"/>

          <label htmlFor="name">Product Name</label>
          <input type="text" id="name" defaultValue={selectedProduct?.name}
          onChange={(e)=>setSelectedProduct({...selectedProduct, name:e.target.value})}
          className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-400 outline-none"/>

          <label htmlFor="price">Price</label>
          <input type="number" id="price" defaultValue={selectedProduct?.price}
          onChange={(e)=>setSelectedProduct({...selectedProduct, price:Number(e.target.value)})}
          className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-400 outline-none"/>

          <label htmlFor="qty">Quantity</label>
          <input type="number" id="qty" defaultValue={selectedProduct?.qty}
          onChange={(e)=>setSelectedProduct({...selectedProduct, qty:Number(e.target.value)})}
          className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-400 outline-none"/>

          <label htmlFor="image">Image</label>
          <input type="file" id="image" onChange={(e)=>setSelectedProduct({...selectedProduct, image:e.target.files[0]})}
          className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-400 outline-none"/>

          <label htmlFor="description">Description</label>
          <textarea id="description" defaultValue={selectedProduct?.description}
          onChange={(e)=>setSelectedProduct({...selectedProduct, description:e.target.value})}
          className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-400 outline-none"/>

          <label htmlFor="is_active">Status</label>
          <select id="is_active" defaultValue={selectedProduct?.is_active}
          onChange={(e)=>setSelectedProduct({...selectedProduct, is_active:Number(e.target.value)})}
          className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-400 outline-none">
            <option value={1}>Active</option>
            <option value={0}>Inactive</option>
          </select>

        </div>

        <div className="flex justify-end gap-3 pt-3 border-t">

          <button onClick={() => setShowModalUpdate(false)}
          className="px-4 py-2 rounded-md bg-gray-400 text-white hover:bg-gray-500 transition">
            Cancel
          </button>

          <button
          onClick={async ()=>{
            try {
              await updateProduct(selectedProduct.id, selectedProduct);
              const data = await getProducts();
              setProducts(data);
              setShowModalUpdate(false);
            } catch (error) {
              if (error.errors) {
                const errorMessages = Object.values(error.errors).flat().join('\n');
                alert(`Validation Error:\n${errorMessages}`);
              } else if (error.message) {
                alert(`Error: ${error.message}`);
              } else {
                alert("An unexpected error occurred while updating the product.");
              }
            }
          }}
          className="px-4 py-2 rounded-md bg-green-600 text-white hover:bg-green-700 transition">
            Save
          </button>

        </div>
      </div>
    </div>
  )}

  {/* ADD PRODUCT MODAL */}
  <AddCoffee
    showAddModal={showAddModal}
    setShowAddModal={setShowAddModal}
    refreshProducts={async ()=>{
      const data = await getProducts()
      setProducts(data)
    }}
  />

    </div>
  )
}

export default CoffeeList