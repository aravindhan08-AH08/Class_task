import book1 from "../assets/book.png";
import book2 from "../assets/book2.png";
import book3 from "../assets/book3.png";

function Product() {
    const data = [
        { img: book1, title: "Product 1" },
        { img: book2, title: "Product 2" },
        { img: book3, title: "Product 3" },
    ];

    return (
        <div>
            {data.map((item, index) => (
                <div className="product" key={index}>
                    {index % 2 === 0 ? (
                        <>
                            <div className="product-text">
                                <h2>{item.title}</h2>
                                <p>Description</p>
                                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut et massa mi. Aliquam in hendrerit urna. Pellentesque sit amet sapien fringilla, mattis ligula consectetur,</p>
                            </div>
                            <img src={item.img} alt={item.title} />
                        </>
                    ) : (
                        <>
                            <div className="product-text">
                                <h2>{item.title}</h2>
                                <p>Description</p>
                                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut et massa mi. Aliquam in hendrerit urna. Pellentesque sit amet sapien fringilla, mattis ligula consectetur,</p>
                            </div>
                            <img src={item.img} alt={item.title} />
                        </>
                    )}
                </div>
            ))}
        </div>
    );
}

export default Product;