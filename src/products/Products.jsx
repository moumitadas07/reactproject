import banner from "../assets/products.jpg"
import {useState,useEffect,useRef,useCallback} from 'react';
import ProductSearch from "./ProductSearch";
import AllProducts from "./AllProducts";
const Products = () => {
const [products,setProducts] =useState([]);
const [searchTerm,setSearchTerm] = useState('');
const [categories,setCategories] = useState([]);
const [selectedCategories,setSelectedCategories]=useState([]);
const [loading,setLoading] = useState(false);
const [hasMore,setHasMore] = useState(true);
const observer = useRef();
const [page,setPage] = useState(1);
  useEffect(()=>{
        fetch('http://127.0.0.1:8000/api/products')
        .then((res)=>res.json())
        .then((data)=>setProducts(data)
      )
     },[]);
  const categoriess = [...new Set(products.map(product => product.category))];
  const handleCategoryChange = (e) => {
      const {value,checked} = e.target;
      if(checked){
        setSelectedCategories((prev)=>[...prev,value]);
      }
      else{
        setSelectedCategories((prev) => prev.filter((cat) => cat !== value));
      } 
    }
  const filteredData = products.filter((product)=>product.title.toLowerCase().includes(searchTerm.toLowerCase()));
  const filteredProducts = selectedCategories.length===0? products : products.filter((product) => selectedCategories.includes(product.category));
  return ( 
    <>
       <div>
            <img src={banner} style={{ width: "100%", height: "400px", objectFit:"cover"}}/>
        </div>
      <div className="products" style={{display:"flex"}}>
       <div className="product-sidebar"
       style={{
        width: '600px', 
        padding: '20px',
        borderRight: '1px solid #ccc',
    }}
       > 
          <h3>Search Product</h3>
          <input type="text" placeholder="Search by product name" value={searchTerm} onChange={(e)=>setSearchTerm(e.target.value)}/>
          <h3>Filter Product</h3>
          {categoriess.map((category)=>(
             <div key={category.id}>
                  <input type="checkbox" name={category} value={category} onChange={handleCategoryChange} checked={selectedCategories.includes(category)}/>
                  <label htmlFor={category}>{category}</label> 
              </div>
          ))}
        
       </div> 
         <div>
            {searchTerm ? (<ProductSearch filteredData={filteredData}/>):(
             <AllProducts filteredProducts={filteredProducts}/>
            )}   
          </div>
        </div>          
    </>
  );
};
const styles = {
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 2fr)', 
    gap: '20px',
    padding: '20px',
  },
  card: {
    padding: '15px',
    border: '1px solid #ccc',
    borderRadius: '10px',
    textAlign: 'center',
    backgroundColor: '#fff',
  },
  image: {
    width: '100%',
    height: '200px',
    objectFit: 'contain',
    marginBottom: '10px',
  },
};

export default Products