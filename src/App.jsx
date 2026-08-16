import ImageCard from "./components/ImageCard"
import "./App.css"

function App() {

    const images = [
        {
            imageurl: "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
            title: "Mountain",
            description: "Beautiful mountain landscape"
        },
        {
            imageurl: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e",
            title: "Nature",
            description: "Peaceful nature scenery"
        },
        {
            imageurl: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e",
            title: "Forest",
            description: "Green forest surrounded by trees"
        },
        {
            imageurl: "https://images.unsplash.com/photo-1500534623283-312aade485b7",
            title: "Lake",
            description: "Beautiful lake view"
        },
        {
        imageurl: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
        title: "Beach",
        description: "Beautiful beach view"
    },
    {
        imageurl: "https://images.unsplash.com/photo-1519681393784-d120267933ba",
        title: "Snow Mountain",
        description: "Beautiful snowy mountain view"
    }
    ]

    return (
        <>
            <h1>My Image Gallery</h1>

            <div className="gallery">
                {images.map(function(image) {
                    return (
                        <ImageCard
                            imageurl={image.imageurl}
                            title={image.title}
                            description={image.description}
                        />
                    )
                })}
            </div>
        </>
    )
}

export default App