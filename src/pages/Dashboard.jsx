import React, { useState } from "react";
import PostProperty from "../assets/components/PostProperty";
import MyProperties from "../assets/components/MyProperties";

export default function Dashboard(){

const [refresh,setRefresh] = useState(false)

const triggerRefresh = ()=>{
setRefresh(!refresh)
}

return(

<div className="flex">

<div className="w-60 bg-blue-700 text-white min-h-screen p-6">

<h1 className="text-xl font-bold mb-10">
Owner Dashboard
</h1>

</div>

<div className="flex-1 p-10 bg-gray-100">

<PostProperty triggerRefresh={triggerRefresh} />

<MyProperties refresh={refresh} />

</div>

</div>

)

}