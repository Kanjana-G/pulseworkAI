import Card from "./Card";
function Mobiles(){
    return(
        <>
        <h1>Mobiles</h1>
        <div className="cont">
        <Card name="Samsung" image="https://i.pinimg.com/236x/af/c7/24/afc72433007c03d08746b04bdd707ba9.jpg" price="₹50000/-"/>
        <Card name="Apple" image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0grXunIi2pkZpV4GisgdTqoWk0VZOrrephn3VIPcunbxIPGHXpzZvx-k&s=10" price="₹150000/-"/>
        <Card name="Oneplus" image="https://cdn.jiostore.online/v2/jmd-asp/jdprod/wrkr/products/pictures/item/free/original/one-plus/494833932/0/9GqSSB9l3k-mKoN9nxH0-OnePlus-N6x-MP-494833932-i-1.jpg" price="₹15000/-"/>
        </div>
        </>
        
    )
}
export default Mobiles;