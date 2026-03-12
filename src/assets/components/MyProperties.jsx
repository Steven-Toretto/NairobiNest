import React, { useEffect, useState } from "react";

export default function MyProperties({ refresh }) {

const [properties, setProperties] = useState([])
const [editingProperty, setEditingProperty] = useState(null)
const [showModal, setShowModal] = useState(false)

useEffect(()=>{
fetchProperties()
},[refresh])

const fetchProperties = async()=>{

const token = localStorage.getItem("token")

const response = await fetch(
"http://127.0.0.1:8000/api/properties/my-properties/",
{
headers:{
Authorization:`Token ${token}`
}
}
)

const data = await response.json()

setProperties(data)

}

const deleteProperty = async(id)=>{

const token = localStorage.getItem("token")

const response = await fetch(
`http://127.0.0.1:8000/api/properties/delete/${id}/`,
{
method:"DELETE",
headers:{
Authorization:`Token ${token}`
}
}
)

if(response.ok){
fetchProperties()
}

}

const openEditModal = (property)=>{
setEditingProperty(property)
setShowModal(true)
}

const updateProperty = async()=>{

const token = localStorage.getItem("token")

const response = await fetch(
`http://127.0.0.1:8000/api/properties/update/${editingProperty.id}/`,
{
method:"PUT",
headers:{
"Content-Type":"application/json",
Authorization:`Token ${token}`
},
body:JSON.stringify(editingProperty)
}
)

if(response.ok){
setShowModal(false)
fetchProperties()
}

}

return(

<div>

<div className="grid grid-cols-3 gap-4">

{properties.map((property)=>(

<div key={property.id} className="border p-3 rounded">

<img
src={`http://127.0.0.1:8000${property.image}`}
className="h-40 w-full object-cover"
/>

<h3 className="font-bold">{property.title}</h3>

<p>KES {property.price}</p>

<p>{property.location}</p>

<p>{property.description}</p>

<p>Bedrooms: {property.bedrooms}</p>

<p>Bathrooms: {property.bathrooms}</p>
{/* <p>{property.image}</p> */}

<div className="flex gap-2 mt-3">

<button
onClick={()=>openEditModal(property)}
className="bg-yellow-500 text-white px-3 py-1 rounded"
>
Edit
</button>

<button
onClick={()=>deleteProperty(property.id)}
className="bg-red-600 text-white px-3 py-1 rounded"
>
Delete
</button>

</div>

</div>

))}

</div>


{showModal && editingProperty && (

<div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">

<div className="bg-white p-6 rounded w-96">

<h2 className="text-xl font-bold mb-4">
Edit Property
</h2>

<input
type="text"
value={editingProperty.title}
onChange={(e)=>setEditingProperty({
...editingProperty,
title:e.target.value
})}
className="border p-2 w-full mb-3"
/>
{console.log(editingProperty)}
<input
type="number"
value={editingProperty.price}
onChange={(e)=>setEditingProperty({
...editingProperty,
price:e.target.value
})}
className="border p-2 w-full mb-3"
/>

<input
type="text"
value={editingProperty.location}
onChange={(e)=>setEditingProperty({
...editingProperty,
location:e.target.value
})}
className="border p-2 w-full mb-3"
/>

<textarea
value={editingProperty.description}
onChange={(e)=>setEditingProperty({
...editingProperty,
description:e.target.value
})}
className="border p-2 w-full mb-3"
/>

<input
type="number"
value={editingProperty.bedrooms}
onChange={(e)=>setEditingProperty({
...editingProperty,
bedrooms:e.target.value
})}
className="border p-2 w-full mb-3"
/>

<input
type="number"
value={editingProperty.bathrooms}
onChange={(e)=>setEditingProperty({
...editingProperty,
bathrooms:e.target.value
})}
className="border p-2 w-full mb-3"
/>

<div className="flex gap-2">

<button
onClick={updateProperty}
className="bg-blue-600 text-white px-4 py-2 rounded"
>
Save
</button>

<button
onClick={()=>setShowModal(false)}
className="bg-gray-500 text-white px-4 py-2 rounded"
>
Cancel
</button>

</div>

</div>

</div>

)}

</div>

)

}