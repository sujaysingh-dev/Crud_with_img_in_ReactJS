import { useState } from "react"
import axios from 'axios';

export default function Add_product(){
    const [name, setName] = useState('');
    const [desc, setDesc] = useState('');
    const [file, setFile] = useState('');
    const [price, setPrice] = useState('');

    const handleSubmit = async (event) => {
        event.preventDefault();

        if (!name || !desc || !price || !file) {
            alert('All fields are required');
            return;
        }

        const formData = new FormData();
        formData.append('name', name);
        formData.append('desc', desc);
        formData.append('price', price);
        formData.append('file', file);

        console.log({name, price, desc, file})
        try{
            const result = await axios.post('http://localhost:8000/api/add_product', formData,{
                headers: {"Content-Type": "multipart/form-data"},
            })
            .then(response => console.log(response))
            .catch(error => console.error(error));
        }catch(error){
            console.log(error); 
        }
    };
    return(
        <div>
            <h1 className="text-2xl font-bold">ADD PRODUCT</h1>

            <form onSubmit={handleSubmit} className="flex flex-col mt-4">
                <label className="font-bold">Product name</label>
                <input type="text" onChange={e => setName(e.target.value)} className="border h-[2rem] rounded-md px-2 text-[.9rem] mb-2"/>
                <label className="font-bold">Product price</label>
                <input type="number" onChange={e => setPrice(e.target.value)} className="border h-[2rem] rounded-md px-2 text-[.9rem] mb-2"/>
                <label className="font-bold">Product description</label>
                <textarea type="text" onChange={e => setDesc(e.target.value)} className="border h-[5rem] rounded-md px-2 text-[.9rem] mb-2"></textarea>
                <label className="font-bold">Product photo</label>
                <div className="border h-[2rem] rounded-md px-2 text-[.9rem] flex items-center cursor-pointer mb-2"><input type="file" onChange={e => setFile(e.target.files[0])} className="w-full h-full pt-1 cursor-pointer outline-none"/></div>
                
                <button className="border h-[2rem] rounded-md mt-4 bg-slate-300 hover:bg-slate-400 duration-500 cursor-pointer">Submit</button>
            </form>
        </div>
    )
}