import { categoryStore, cartStore } from "../../store/store";
import { Link } from "react-router-dom";
import './header.scss';

const Header = () => {
    const categories = categoryStore(s => s.categories);
    const cartList = cartStore(s => s.cartList);
    
    const totalItems = cartList.reduce((sum, item) => sum + item.count, 0);
    const displayCount = totalItems > 9 ? '9+' : totalItems;
    
    return (
        <header className="header">
            <div className="container header-container">
                <h2 className="header-logo">
                    <Link to={'/'}>Shop</Link>
                </h2>

                <nav className="header-nav">
                    <Link to={'/'} className="header-nav-link">home</Link>
                    {
                        categories.map(item => {
                            return <Link
                            key={item}
                                to={`/category/${item}`}
                                className="header-nav-link">{item}</Link>
                        })
                    }
                    <div className="header-cart-wrapper">
                        <Link to={'/cart'} className="header-nav-link">cart</Link>
                        {totalItems > 0 && (
                            <span className="header-cart-badge">{displayCount}</span>
                        )}
                    </div>
                </nav>
            </div>

        </header>
    );
}

export default Header;
