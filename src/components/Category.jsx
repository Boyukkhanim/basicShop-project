import '@fortawesome/fontawesome-free/css/all.min.css';

const Category = () => {
    return (
        <div className="cate">
            <b>OnShop</b>
            <ul>
                <li><i className="fa-solid fa-house" /> <span> Home</span></li>
                <li><i className="fa-solid fa-table" /> <span> Categories</span></li>
                <li><i className="fa-solid fa-wallet" /> <span> Wallet</span></li>
                <li><i className="fa-solid fa-cart-shopping" /> <span> Cart</span></li>
                <li><i className="fa-solid fa-user" /> <span> User Profile</span></li>
                <li><i className="fa-solid fa-gear" /> <span> Settings</span></li>
            </ul>
            <h1>Log Out</h1>
        </div>
    )
}

export default Category