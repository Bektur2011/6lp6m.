import axios from "axios";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Card from '../Card/Card';
import './category.scss';

const CategoryComponent = ({ category, limit = 0 }) => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setProducts([]);
        setLoading(true);
        axios(
            limit
                ? `https://fakestoreapi.com/products/category/${category}?limit=${limit}`
                : `https://fakestoreapi.com/products/category/${category}/`
        )
            .then(({ data }) => {
                setProducts(data);
                setLoading(false);
            })
    }, [category]);
    return (
        <div className="container">
            <h2><Link to={`/category/${category}`}>{category}</Link></h2>
            {loading ? (
                <div className="loading-container">
                    <div className="spinner"></div>
                </div>
            ) : (
                <div className="row">
                    {
                        products.map(item =>{
                            return <div className="col-3" key={item.id}>
                                <Card item={item}/>
                            </div>
                        })
                    }
                </div>
            )}
        </div>
    );
}

export default CategoryComponent;
