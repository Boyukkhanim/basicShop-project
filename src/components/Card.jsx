const Card = ({ title, img }) => {
    return (
        <div className="col-12 col-sm-6 col-md-4">
            <div className="card d-flex flex-direction-column align-items-center h-100">
                <img src={img} width={150} />
                <div className="card-body">
                    <h5>{title}</h5>
                </div>
                <button>Buy Now</button>
            </div>
        </div>
    )
}

export default Card