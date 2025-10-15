const AllProducts = ({ filteredProducts }) => {
  return (
    <>
             <div style={styles.grid}>
               {filteredProducts.map((product)=>(
                <div key={product.key} style={styles.card} >
                    <img src={product.image} style={styles.image}/>
                    <h3>{product.title}</h3>
                    <p>${product.price}</p>
                </div>
          ))}
          </div>
    </>
  )
}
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
export default AllProducts
