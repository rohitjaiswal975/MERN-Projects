import { IoMdClose } from "react-icons/io";
import CartContents from "../Cart/CartContents";

const CartDrawer = ({drawerOpen ,toggleCartDrawer}) => {
 
  return (
    <div
      className={`fixed top-0 right-0 w-3/4 sm:w-1/2 md:w-1/4 h-full bg-white shadow-lg transform transition-transform duration-300 flex flex-col z-50 ${drawerOpen ? "translate-x-0" : "translate-x-full"}`}
    >
        {/* Close Button */}
        <div className="flex justify-end p-4">
            <button onClick={toggleCartDrawer}>
                <IoMdClose className="h-6 w-6 text-gray-700"/>
            </button>
        </div>
        {/* Cart Content For scrollable*/}
        <div className="flex flex-grow p-4 overflow-y-auto">
            <h2 className="text-xl font-extrabold mb-4">Your Cart</h2>
            {/* Components For Cart Content */}
            <CartContents />
            
        </div>

        {/* CheckOut button fixed at bottom */}
        <div className="p-4n bg-white sticky bottom-0">
            <button className="w-full bg-black text-white py-3 rounded-lg font-bold hover:bg-gray-400 transition">CheckOut</button>
            <p>Shipping taxes , and discount codes calculated at checkout.</p>
        </div>

    </div>
  );
};

export default CartDrawer;
