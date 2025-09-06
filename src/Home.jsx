import {Link, useNavigate} from 'react-router-dom';
import { useEffect, useState } from 'react';

export default function Home() {

    const navigate = useNavigate();
    const [data, setData] = useState([]);
    const [form, setForm] = useState({
        doDate: "",
        activity: ""
    })
    const [token, setToken] = useState("");

    useEffect(() => {
        const token = localStorage.getItem("token");
        if (!token) {
            navigate('/login');
        }

        const url = "http://api.haritanpacerita.fun/"

        const getData = async()=>{
            try{
                const reset = await fetch(url,{
                    method: "GET",
                    headers: {  
                        "Authorization": `Bearer ${token}`
                    }
                });

                if(reset.status === 401){
                    throw new Error("Unauthorized");
                }

                setToken(token);
                const jsonData = await reset.json();
                setData(jsonData.data);
                
            }catch(e){
                navigate("/login");

            }
        }

        getData();
    }, [navigate, data, token]);

    const handleLogout = async ()=>{
        const url = "http://api.haritanpacerita.fun/signout/"
        

        await fetch(url,{
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            }
        });
        localStorage.removeItem("token");
        navigate('/login');
    }

    const handleSubmit = async (e)=>{
        e.preventDefault();

        const url = "http://api.haritanpacerita.fun/add/"
        await fetch(url, {
            method:"POST",
            headers:{
            'Authorization': `Bearer ${token}`,
            "Content-Type": "application/json"
            },
            body: JSON.stringify(form)



        })

    }

    const handleChange = (e)=>{
        setForm({
            ...form,
            [e.target.name]: e.target.value
        })
    }

    const handleDelete = async (e)=>{
        const url = `http://api.haritanpacerita.fun/delete/${e.target.value}/`
       
        await fetch(url,{
            method: "DELETE",
            headers: {
                "Authorization": `Bearer ${token}`
            }
        })

    }

    const handleStatus = async (e)=>{
        const url = `http://api.haritanpacerita.fun/update/${e.target.value}/`
        
        await fetch(url,{
            method: "PUT",
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                "status": true
            })
        })

    }

  return (
    <>
        <div>
        <h1>Welcome to the Home Page</h1>
        {
            data.map((item)=>{
                return(
                    <div key={item.id}>
                        <p>Do Date: {item.doDate}</p>
                        <p>Activity: {item.activity}</p>
                        <p>Status: {item.status ? "Completed": "Pending"}</p>
                        <button onClick={handleStatus} value={item.id}>Done</button>
                        <button onClick={handleDelete} value={item.id}>Delete</button>
                        <hr />
                    </div>

                )

            })
        }

        <form onSubmit={handleSubmit} onChange={handleChange}>
            <div>
                <label htmlFor="doDate">Do Date:</label>
                <input type="date" id="doDate" name="doDate" />
            </div>
            <div>
                <label htmlFor="activity">Activity:</label>
                <input type="text" id="activity" name="activity" />
            </div>
            <div>
                <button type="submit">Add Activity</button>
            </div>
        </form>
        <button onClick={handleLogout}>Logout</button>
        </div>
    </>
  )
}
