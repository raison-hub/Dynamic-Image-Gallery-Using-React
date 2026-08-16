function ImageCard(props) {
    return (
        <div className="image-card">
            <img src={props.imageurl} alt={props.title} />

            <h2>{props.title}</h2>

            <p>{props.description}</p>
        </div>
    )
}

export default ImageCard