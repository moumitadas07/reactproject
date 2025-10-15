import React, {useState,useEffect,useRef,useCallback} from 'react'

const fetchProducts = () => {
 //State to hold the list of products
  const [products,setProducts] = useState([]);
  //State to indicate if data is currently being loaded
  const [loading,setLoading] = useState(false);
  //State to track if there are more products to load
  const [hasMore,setHasMore] = useState(true);
  //State to keep track of the current page for API calls
  const [page,setPage] = useState(1)
  return (
    <div>
      
    </div>
  )
}

export default fetchProducts
