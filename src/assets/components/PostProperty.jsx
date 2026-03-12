import React, { useState } from "react";

export default function PostProperty({ triggerRefresh }){

const [title,setTitle] = useState("")
const [description,setDescription] = useState("")
const [location,setLocation] = useState("")
const [price,setPrice] = useState("")
const [bedrooms,setBedrooms] = useState("")
const [bathrooms,setBathrooms] = useState("")
const [status,setStatus] = useState("available")
const [image,setImage] = useState(null)

const handleSubmit = async (e)=>{

e.preventDefault()

const token = localStorage.getItem("token")

const formData = new FormData()

formData.append("title",title)
formData.append("description",description)
formData.append("location",location)
formData.append("price",price)
formData.append("bedrooms",bedrooms)
formData.append("bathrooms",bathrooms)
formData.append("status",status)
formData.append("image",image)

try{

const response = await fetch(
"http://127.0.0.1:8000/api/properties/create/",
{
method:"POST",
headers:{
Authorization:`Token ${token}`
},
body:formData
}
)

const data = await response.json()

console.log(data)

if(response.ok){

alert("Property posted successfully")

// clear form
setTitle("")
setDescription("")
setLocation("")
setPrice("")
setBedrooms("")
setBathrooms("")
setStatus("available")
setImage(null)

// refresh property list
if(triggerRefresh){
triggerRefresh()
}

}else{
alert("Error posting property")
}

}catch(error){
console.log(error)
alert("Server error")
}

}

return(

<div className="bg-white p-6 rounded shadow mb-10">

<h2 className="text-xl font-bold mb-6">
Post Property
</h2>

<form onSubmit={handleSubmit} className="space-y-4">

<input
type="text"
value={title}
placeholder="Title"
onChange={(e)=>setTitle(e.target.value)}
className="border p-2 w-full"
/>

<textarea
value={description}
placeholder="Description"
onChange={(e)=>setDescription(e.target.value)}
className="border p-2 w-full"
/>

<input
type="text"
value={location}
placeholder="Location"
onChange={(e)=>setLocation(e.target.value)}
className="border p-2 w-full"
/>

<input
type="number"
value={price}
placeholder="Price"
onChange={(e)=>setPrice(e.target.value)}
className="border p-2 w-full"
/>

<input
type="number"
value={bedrooms}
placeholder="Bedrooms"
onChange={(e)=>setBedrooms(e.target.value)}
className="border p-2 w-full"
/>

<input
type="number"
value={bathrooms}
placeholder="Bathrooms"
onChange={(e)=>setBathrooms(e.target.value)}
className="border p-2 w-full"
/>

<select
value={status}
onChange={(e)=>setStatus(e.target.value)}
className="border p-2 w-full"
>

<option value="available">Available</option>
<option value="sold">Sold</option>
<option value="rent">Rent</option>
<option value="rented">Rented</option>

</select>

<input
type="file"
onChange={(e)=>setImage(e.target.files[0])}
className="border p-2 w-full"
/>

<button className="bg-blue-600 text-white px-6 py-2 rounded">
Post Property
</button>

</form>

</div>

)

}