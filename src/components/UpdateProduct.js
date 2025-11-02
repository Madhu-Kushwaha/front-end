import React, { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom'

const UpdateProduct = () => {
  const [name, setName] = React.useState('');
  const [price, setPrice] = React.useState('');
  const [category, setCategory] = React.useState('');
  const [company, setCompany] = React.useState('');
  //   const [error, setError] = React.useState(false);
  const params = useParams();
  const navigate = useNavigate(); 

  useEffect(() => {
    console.warn(params)
    getProductDetails();
  }, [])

  const getProductDetails = async () => {
    console.warn(params)
    let result = await fetch(`http://localhost:4000/product/${params.id}`)
    result = await result.json();
    setName(result.name)
    setPrice(result.price)
    setCategory(result.category)
    setCompany(result.price)
  }

  const updateProduct = async () => {
    let result = await fetch(`http://localhost:4000/product/${params.id}`, {
      method: 'PUT',
      body: JSON.stringify({ name, price, category, company }),
      headers: {
        'Content-Type': "application/json"
      }
    });
    result = await result.json()
    console.warn(result)
    navigate("/")
  };

  return (
    <div className="product">
      <h1>Update Product</h1>

      <input
        type="text"
        className="inputBox"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter product name"
      />
      {/* {error && !name && <span className="invalid-input">Enter valid name</span>} */}

      <input
        type="text"
        className="inputBox"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        placeholder="Enter product price"
      />
      {/* {error && !price && <span className="invalid-input">Enter valid price</span>} */}

      <input
        type="text"
        className="inputBox"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        placeholder="Enter product category"
      />
      {/* {error && !category && <span className="invalid-input">Enter valid category</span>} */}

      <input
        type="text"
        className="inputBox"
        value={company}
        onChange={(e) => setCompany(e.target.value)}
        placeholder="Enter product company"
      />
      {/* {error && !company && <span className="invalid-input">Enter valid company</span>} */}

      <button className="appButton" onClick={updateProduct}>
        Update Product
      </button>
    </div>
  );
};

export default UpdateProduct;