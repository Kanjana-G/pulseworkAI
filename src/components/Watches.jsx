import Card from "./Card"
function Watches(){
    return(
        <>
        <h1>Watches</h1>
        <div className="cont">
        <Card name="Casio" image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5z7NTg_Y4dNOGXFGvbxPtQrGcA5a6cUkIQ__uHu4heseLPk83pnswz4Q&s=10" price="₹5000/-"/>
        <Card name="Timex" image="https://shop.timexindia.com/cdn/shop/files/TW0TG7629_fc4eb80d-e374-477f-9670-41c23b8d416c.jpg?v=1721834303" price="₹2000/-"/>
        <Card name="Titan" image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQu2Icf1WEwlDCW0RU5uwi1M3UQTyCife44kMRUBiDyyFz6qxWE0oifVQw&s=10" price="₹3000/-"/>
        
        </div>
        </>
    )
}
export default Watches;