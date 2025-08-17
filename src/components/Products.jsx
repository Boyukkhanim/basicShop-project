import Card from "./Card"
import Category from "./Category"
import '../css/style.css'
import axios from 'axios'
import { useState, useEffect } from 'react';
import myPhoto from '../images/my-photo.png'
import { width } from "@fortawesome/free-solid-svg-icons/fa0";


const Products = () => {
    const [data, setData] = useState([]);
    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await axios.get(`https://fakestoreapi.com/products`);
                setData(response.data);
            } catch (error) {
                console.error('Error fetching character details:', error);
            }
        };

        fetchData();
    }, []);



return (
    <div className="container my-5">
        <div className="row">
            <div className="col-12 col-sm-3 col-md-3">
                <Category />
            </div>
            <div className="col-12 col-sm-9 col-md-9">
                <div className="user d-flex justify-content-between">
                    <input className="search" type="search" placeholder="Search product" style={{ width: '400px' }} />
                    <div className="icon">
                        <span style={{ width: '130px', height: '120px', borderRadius: '50%', padding: '10px', backgroundColor: 'blueviolet' }}><i className="fa-solid fa-message" style={{ color: 'white' }}></i></span>
                        &nbsp;&nbsp;
                        <span style={{ width: '130px', height: '120px', borderRadius: '50%', padding: '10px', backgroundColor: 'blueviolet' }}><i className="fa-solid fa-bell" style={{ color: 'white' }}></i></span>
                        &nbsp;&nbsp;
                        <img src={myPhoto} alt="my-profile" style={{ width: '80px', height: '80px', borderRadius: '50%' }} />
                    </div>
                    <p style={{ position: 'absolute', right: '73px', top: '130px', fontSize: '12px', color: 'blueviolet', fontWeight: 'bold' }}>Boyukkhanim Ibrahimova</p>
                </div>
                <div className="jean">
                    <h1>Jeans</h1>
                    <p>New</p>
                </div>
                <div className="row">
                    {data.map((item, index) => (
                        <Card key={index} title={item.title} img={item.image} />
                    ))}
                </div>

            </div>
        </div>
    </div>
)
}

export default Products